import { hasKey, isObjectNotArray, isString, transformation } from '@dxtmisha/functional-basic'
import { toAiUsage } from '../../../functions/toAiUsage'
import type {
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../types/aiCliTypes'
import {
  AI_GEMINI_CLI_DESCRIPTOR,
  type AiGeminiCliError,
  type AiGeminiCliJsonPayload,
  type AiGeminiCliStats,
  type AiGeminiCliStreamEvent,
  type AiGeminiCliTokenStats
} from '../../../types/aiGeminiCliTypes'
import { AiCliParser } from '../AiCli/AiCliParser'

/**
 * Parses JSON and NDJSON outputs emitted by Google Gemini CLI (`gemini`) into Vercel AI SDK v4 structures.
 *
 * Парсит JSON и NDJSON вывод Google Gemini CLI (`gemini`) в структуры Vercel AI SDK v4.
 */
export class AiGeminiCliParser extends AiCliParser {
  /**
   * Constructor initializes parser with the Google Gemini CLI descriptor.
   *
   * Конструктор инициализирует парсер с дескриптором Google Gemini CLI.
   */
  constructor() {
    super(AI_GEMINI_CLI_DESCRIPTOR)
  }

  /**
   * Parses a single NDJSON line from `gemini --output-format stream-json`.
   * Returns `undefined` when the line is plain text or lacks a valid string `type` discriminator.
   *
   * Парсит одну строку NDJSON из `gemini --output-format stream-json`.
   * Возвращает `undefined`, если строка является обычным текстом или не содержит строкового поля `type`.
   * @param rawLine raw NDJSON line / сырая строка NDJSON
   * @returns parsed stream event or undefined for plain text / распарсенное событие потока или undefined для обычного текста
   */
  parseStreamEvent(rawLine: string): AiGeminiCliStreamEvent | undefined {
    return this.parseJsonEvent<AiGeminiCliStreamEvent>(rawLine)
  }

  /**
   * Parses a single NDJSON line into a normalized `AiCliStreamAction`.
   * Returns `undefined` for plain text fallback.
   *
   * Парсит одну строку NDJSON в нормализованное действие `AiCliStreamAction`.
   * Возвращает `undefined` для обычного текста.
   * @param rawLine trimmed NDJSON line / очищенная строка NDJSON
   * @returns normalized stream action or undefined for plain text / нормализованное потоковое действие или undefined для обычного текста
   */
  parseStreamLine(rawLine: string): AiCliStreamAction | undefined {
    const parsed = this.parseStreamEvent(rawLine)

    if (!parsed) {
      return undefined
    }

    if (parsed.type === 'init') {
      const sessionId = this.toSessionId(parsed)

      if (sessionId) {
        return {
          type: 'metadata',
          id: sessionId
        }
      }

      return { type: 'ignore' }
    }

    if (
      parsed.type === 'message'
      && parsed.role === 'assistant'
      && isString(parsed.content)
    ) {
      return {
        type: 'text-delta',
        delta: parsed.content
      }
    }

    if (parsed.type === 'error') {
      if (parsed.severity === 'warning') {
        return { type: 'ignore' }
      }

      return {
        type: 'result',
        finishStatus: 'error',
        errorMessage: this.toErrorMessage('error', parsed.error, parsed.message),
        errorDetails: parsed
      }
    }

    if (parsed.type === 'result') {
      const finishStatus = isString(parsed.status) ? parsed.status : undefined
      const response = isString(parsed.response) ? parsed.response : undefined
      const usage = isObjectNotArray(parsed.stats)
        ? this.toUsage(parsed.stats)
        : undefined
      const hasError = finishStatus === 'error' || isObjectNotArray(parsed.error)
      const errorMessage = hasError
        ? this.toErrorMessage(finishStatus, parsed.error, response)
        : undefined

      return {
        type: 'result',
        response: errorMessage ? undefined : response,
        finishStatus,
        usage,
        ...(errorMessage
          ? {
              errorMessage,
              errorDetails: parsed
            }
          : {})
      }
    }

    return { type: 'ignore' }
  }

  /**
   * Parses raw `stdout` from `gemini --output-format json` into `LanguageModelV4GenerateResult`.
   * Falls back to plain text if `stdout` is not a Gemini CLI JSON result envelope.
   *
   * Парсит сырой `stdout` от `gemini --output-format json` в `LanguageModelV4GenerateResult`.
   * При отсутствии JSON-конверта результата CLI использует обычный текст как ответ.
   * @param stdoutText captured stdout text / собранный текст stdout
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @returns generation result / результат генерации
   */
  toGenerateResult(
    stdoutText: string,
    displayModelId: string
  ): AiCliGenerateResult {
    const trimmedOutput = stdoutText.trim()

    if (trimmedOutput.length === 0) {
      return this.toTextGenerateResult('', displayModelId)
    }

    const parsed = transformation<unknown>(trimmedOutput)

    if (this.isJsonEnvelope(parsed)) {
      return this.toJsonGenerateResult(parsed, displayModelId)
    }

    return this.toTextGenerateResult(trimmedOutput, displayModelId)
  }

  /**
   * Converts Gemini CLI statistics into Vercel AI SDK v4 usage format.
   * Supports flat `stats` fields (`input_tokens`, `output_tokens`, `cached`),
   * `stats.tokens` (`prompt`, `candidates`, `cached`, `thoughts`), and `stats.models`.
   *
   * Преобразует статистику Gemini CLI в формат usage Vercel AI SDK v4.
   * Поддерживает плоские поля `stats` (`input_tokens`, `output_tokens`, `cached`),
   * `stats.tokens` (`prompt`, `candidates`, `cached`, `thoughts`) и `stats.models`.
   * @param stats raw CLI statistics payload / сырые данные статистики CLI
   * @returns normalized usage object / нормализованный объект статистики токенов
   */
  toUsage(stats?: Readonly<AiGeminiCliStats> | null): AiCliUsage {
    const tokenStats = this.resolveTokenStats(stats)
    const inputTotal = this.toFiniteNumber(stats?.input_tokens) ?? this.toFiniteNumber(tokenStats?.prompt)
    const cacheRead = this.toFiniteNumber(stats?.cached) ?? this.toFiniteNumber(tokenStats?.cached)
    const noCache = inputTotal !== undefined && cacheRead !== undefined
      ? Math.max(0, inputTotal - cacheRead)
      : undefined
    const outputText = this.toFiniteNumber(stats?.output_tokens) ?? this.toFiniteNumber(tokenStats?.candidates)
    const reasoning = this.toFiniteNumber(tokenStats?.thoughts)
    const outputTotal = outputText !== undefined || reasoning !== undefined
      ? (outputText ?? 0) + (reasoning ?? 0)
      : undefined

    return toAiUsage({
      inputTotal,
      inputNoCache: noCache,
      inputCacheRead: cacheRead,
      outputTotal,
      outputText,
      outputReasoning: reasoning
    })
  }

  /**
   * Checks whether a parsed JSON value matches the Gemini CLI JSON result envelope shape.
   *
   * Проверяет, соответствует ли распарсенное JSON-значение структуре конверта результата Gemini CLI.
   * @param value parsed value / распарсенное значение
   * @returns true if Gemini CLI JSON envelope / true, если это JSON-конверт результата Gemini CLI
   */
  protected isJsonEnvelope(value: unknown): value is AiGeminiCliJsonPayload {
    return isObjectNotArray(value)
      && (
        (hasKey(value, 'response') && isString(value.response))
        || (hasKey(value, 'error') && isObjectNotArray(value.error))
        || (hasKey(value, 'stats') && isObjectNotArray(value.stats))
      )
  }

  /**
   * Sums token statistics across `stats.models` when top-level `stats.tokens` is omitted.
   *
   * Суммирует статистику токенов по `stats.models`, если верхнеуровневое поле `stats.tokens` отсутствует.
   * @param stats raw CLI statistics payload / сырые данные статистики CLI
   * @returns aggregated token stats or undefined / агрегированная статистика токенов или undefined
   */
  protected resolveTokenStats(stats?: Readonly<AiGeminiCliStats> | null): AiGeminiCliTokenStats | undefined {
    if (isObjectNotArray(stats?.tokens)) {
      return stats.tokens
    }

    if (!isObjectNotArray(stats?.models)) {
      return undefined
    }

    let prompt = 0
    let candidates = 0
    let cached = 0
    let thoughts = 0
    let hasPrompt = false
    let hasCandidates = false
    let hasCached = false
    let hasThoughts = false

    for (const modelStats of Object.values(stats.models)) {
      const tokens = isObjectNotArray(modelStats) && isObjectNotArray(modelStats.tokens)
        ? modelStats.tokens
        : undefined

      if (!tokens) {
        continue
      }

      const modelPrompt = this.toFiniteNumber(tokens.prompt)
      const modelCandidates = this.toFiniteNumber(tokens.candidates)
      const modelCached = this.toFiniteNumber(tokens.cached)
      const modelThoughts = this.toFiniteNumber(tokens.thoughts)

      if (modelPrompt !== undefined) {
        prompt += modelPrompt
        hasPrompt = true
      }

      if (modelCandidates !== undefined) {
        candidates += modelCandidates
        hasCandidates = true
      }

      if (modelCached !== undefined) {
        cached += modelCached
        hasCached = true
      }

      if (modelThoughts !== undefined) {
        thoughts += modelThoughts
        hasThoughts = true
      }
    }

    if (!hasPrompt && !hasCandidates && !hasCached && !hasThoughts) {
      return undefined
    }

    return {
      prompt: hasPrompt ? prompt : undefined,
      candidates: hasCandidates ? candidates : undefined,
      cached: hasCached ? cached : undefined,
      thoughts: hasThoughts ? thoughts : undefined
    }
  }

  /**
   * Builds a human-readable error message from a Gemini CLI error status or payload.
   *
   * Формирует человекочитаемое сообщение об ошибке из статуса или объекта ошибки Gemini CLI.
   * @param status optional status string / опциональная строка статуса
   * @param error optional error payload / опциональный объект ошибки
   * @param fallbackMessage optional fallback message / опциональное запасное сообщение
   * @returns formatted error message / отформатированное сообщение об ошибке
   */
  protected toErrorMessage(
    status?: string,
    error?: Readonly<AiGeminiCliError> | null,
    fallbackMessage?: string
  ): string {
    const detail = isObjectNotArray(error) && isString(error.message) && error.message.trim().length > 0
      ? error.message.trim()
      : isString(fallbackMessage) && fallbackMessage.trim().length > 0
        ? fallbackMessage.trim()
        : ''
    const detailPart = detail ? `: ${detail}` : ''

    if (status && status !== 'error') {
      return `${this.descriptor.displayName} returned status "${status}"${detailPart}`
    }

    return `${this.descriptor.displayName} returned error${detailPart}`
  }

  /**
   * Converts a parsed JSON result payload into `LanguageModelV4GenerateResult`.
   *
   * Преобразует распарсенный JSON-конверт результата в `LanguageModelV4GenerateResult`.
   * @param payload parsed Gemini CLI JSON payload / распарсенный JSON-конверт Gemini CLI
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @returns generation result / результат генерации
   */
  protected toJsonGenerateResult(
    payload: AiGeminiCliJsonPayload,
    displayModelId: string
  ): AiCliGenerateResult {
    const responseText = isString(payload.response) ? payload.response : ''
    const hasError = isObjectNotArray(payload.error)

    if (hasError) {
      this.reportStatusError(this.toErrorMessage('error', payload.error, responseText), payload)
    }

    return this.createGenerateResult(responseText, displayModelId, {
      id: isString(payload.session_id) ? payload.session_id : undefined,
      rawFinishReason: 'stop',
      usage: isObjectNotArray(payload.stats) ? this.toUsage(payload.stats) : undefined
    })
  }

  /**
   * Extracts session identifier from a Gemini CLI stream event.
   *
   * Извлекает идентификатор сессии из потокового события Gemini CLI.
   * @param event parsed stream event / распарсенное событие потока
   * @returns session identifier or undefined / идентификатор сессии или undefined
   */
  protected toSessionId(event: AiGeminiCliStreamEvent): string | undefined {
    if (isString(event.session_id) && event.session_id.length > 0) {
      return event.session_id
    }

    if (isString(event.sessionId) && event.sessionId.length > 0) {
      return event.sessionId
    }

    return undefined
  }
}
