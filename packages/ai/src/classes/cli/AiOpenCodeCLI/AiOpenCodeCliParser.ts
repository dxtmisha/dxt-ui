import { isObjectNotArray, isString, transformation } from '@dxtmisha/functional-basic'
import type {
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../types/aiCliTypes'
import {
  AI_OPENCODE_CLI_DESCRIPTOR,
  type AiOpenCodeCliStreamEvent,
  type AiOpenCodeCliTokens
} from '../../../types/aiOpenCodeCliTypes'
import { AiCliParser } from '../AiCli/AiCliParser'

/**
 * Parses NDJSON outputs emitted by OpenCode CLI (`opencode run --format json`) into Vercel AI SDK v4 structures.
 *
 * Парсит NDJSON вывод OpenCode CLI (`opencode run --format json`) в структуры Vercel AI SDK v4.
 */
export class AiOpenCodeCliParser extends AiCliParser {
  /**
   * Constructor initializes parser with the OpenCode CLI descriptor.
   *
   * Конструктор инициализирует парсер с дескриптором OpenCode CLI.
   */
  constructor() {
    super(AI_OPENCODE_CLI_DESCRIPTOR)
  }

  /**
   * Parses a single NDJSON line from `opencode run --format json`.
   * Returns `undefined` when the line is plain text or lacks a valid string `type` discriminator.
   *
   * Парсит одну строку NDJSON из `opencode run --format json`.
   * Возвращает `undefined`, если строка является обычным текстом или не содержит строкового поля `type`.
   * @param rawLine raw NDJSON line / сырая строка NDJSON
   * @returns parsed stream event or undefined for plain text / распарсенное событие потока или undefined для обычного текста
   */
  parseStreamEvent(rawLine: string): AiOpenCodeCliStreamEvent | undefined {
    const parsed = transformation<unknown>(rawLine)

    if (isObjectNotArray(parsed) && isString(parsed.type)) {
      return parsed as AiOpenCodeCliStreamEvent
    }

    return undefined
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

    if (parsed.type === 'step_start') {
      if (isString(parsed.sessionID) && parsed.sessionID.length > 0) {
        return {
          type: 'metadata',
          id: parsed.sessionID
        }
      }

      return { type: 'ignore' }
    }

    if (parsed.type === 'text' && isString(parsed.part?.text)) {
      return {
        type: 'text-delta',
        delta: parsed.part.text
      }
    }

    if (parsed.type === 'step_finish') {
      const finishStatus = isString(parsed.part?.reason) ? parsed.part.reason : undefined

      if (finishStatus === 'tool-calls') {
        return { type: 'ignore' }
      }

      return {
        type: 'result',
        finishStatus,
        usage: isObjectNotArray(parsed.part?.tokens)
          ? this.toUsage(parsed.part.tokens)
          : undefined
      }
    }

    if (parsed.type === 'error') {
      const detail = this.toErrorDetail(parsed)
      const detailPart = detail ? `: ${detail}` : ''

      return {
        type: 'result',
        finishStatus: 'error',
        errorMessage: `${this.descriptor.displayName} returned error${detailPart}`,
        errorDetails: parsed
      }
    }

    return { type: 'ignore' }
  }

  /**
   * Parses raw `stdout` from `opencode run --format json` (NDJSON event stream) into `LanguageModelV4GenerateResult`.
   * Falls back to plain text if `stdout` contains no recognized OpenCode JSON events.
   *
   * Парсит сырой `stdout` от `opencode run --format json` (поток событий NDJSON) в `LanguageModelV4GenerateResult`.
   * При отсутствии распознанных JSON-событий OpenCode использует обычный текст как ответ.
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

    const lines = trimmedOutput.split('\n')
    const messages: string[] = []
    let hasOpenCodeEvents = false
    let sessionId: string | undefined
    let finishStatus: string | undefined
    let usage: AiCliUsage | undefined
    let errorMessage: string | undefined
    let errorDetails: unknown

    for (const line of lines) {
      const trimmedLine = line.trim()

      if (trimmedLine.length === 0) {
        continue
      }

      const action = this.parseStreamLine(trimmedLine)

      if (!action) {
        continue
      }

      hasOpenCodeEvents = true

      if (action.type === 'metadata') {
        sessionId = action.id
      } else if (action.type === 'text-delta') {
        messages.push(action.delta)
      } else if (action.type === 'result') {
        if (action.finishStatus !== undefined) {
          finishStatus = action.finishStatus
        }

        if (action.usage !== undefined) {
          usage = action.usage
        }

        if (action.errorMessage) {
          errorMessage = action.errorMessage
          errorDetails = action.errorDetails
        }
      }
    }

    if (!hasOpenCodeEvents) {
      return this.toTextGenerateResult(trimmedOutput, displayModelId)
    }

    if (errorMessage && messages.length === 0) {
      this.reportStatusError(errorMessage, errorDetails)
    }

    return this.createGenerateResult(messages.join('\n\n'), displayModelId, {
      id: sessionId,
      rawFinishReason: finishStatus,
      usage
    })
  }

  /**
   * Converts OpenCode CLI token usage into Vercel AI SDK v4 usage format.
   *
   * Преобразует статистику токенов OpenCode CLI в формат usage Vercel AI SDK v4.
   * @param tokens raw CLI token metrics / сырые метрики токенов CLI
   * @returns normalized usage object / нормализованный объект статистики токенов
   */
  toUsage(tokens?: AiOpenCodeCliTokens): AiCliUsage {
    const noCache = this.toFiniteNumber(tokens?.input)
    const cacheRead = this.toFiniteNumber(tokens?.cache?.read)
    const cacheWrite = this.toFiniteNumber(tokens?.cache?.write)
    const hasInputMetrics = noCache !== undefined || cacheRead !== undefined || cacheWrite !== undefined
    const inputTotal = hasInputMetrics
      ? (noCache ?? 0) + (cacheRead ?? 0) + (cacheWrite ?? 0)
      : undefined
    const outputText = this.toFiniteNumber(tokens?.output)
    const reasoning = this.toFiniteNumber(tokens?.reasoning)
    const outputTotal = outputText !== undefined || reasoning !== undefined
      ? (outputText ?? 0) + (reasoning ?? 0)
      : undefined

    return {
      inputTokens: {
        total: inputTotal,
        noCache,
        cacheRead,
        cacheWrite
      },
      outputTokens: {
        total: outputTotal,
        text: outputText,
        reasoning
      }
    }
  }

  /**
   * Extracts a human-readable error detail string from an OpenCode CLI `error` event.
   *
   * Извлекает человекочитаемую строку ошибки из события `error` OpenCode CLI.
   * @param event parsed OpenCode stream event / распарсенное событие потока OpenCode
   * @returns error detail string or undefined / строка деталей ошибки или undefined
   */
  protected toErrorDetail(event: AiOpenCodeCliStreamEvent): string | undefined {
    if (isString(event.error) && event.error.trim().length > 0) {
      return event.error.trim()
    }

    if (isObjectNotArray(event.error)) {
      if (isString(event.error.data?.message) && event.error.data.message.trim().length > 0) {
        return event.error.data.message.trim()
      }

      if (isString(event.error.message) && event.error.message.trim().length > 0) {
        return event.error.message.trim()
      }
    }

    if (isString(event.message) && event.message.trim().length > 0) {
      return event.message.trim()
    }

    return undefined
  }
}
