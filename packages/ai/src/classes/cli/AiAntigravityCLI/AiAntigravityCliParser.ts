import { hasKey, isObjectNotArray, isString, transformation } from '@dxtmisha/functional-basic'
import { toAiUsage } from '../../../functions/toAiUsage'
import {
  AI_ANTIGRAVITY_CLI_DESCRIPTOR,
  type AiAntigravityCliResultPayload,
  type AiAntigravityCliStreamEvent,
  type AiAntigravityCliUsage
} from '../../../types/aiAntigravityCliTypes'
import type {
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../types/aiCliTypes'
import { AiCliParser } from '../AiCli/AiCliParser'

/**
 * Parses JSON and NDJSON outputs emitted by Google Antigravity CLI (`agy`) into Vercel AI SDK v4 structures.
 *
 * Парсит JSON и NDJSON вывод Google Antigravity CLI (`agy`) в структуры Vercel AI SDK v4.
 */
export class AiAntigravityCliParser extends AiCliParser {
  /**
   * Constructor initializes parser with the Antigravity CLI descriptor.
   *
   * Конструктор инициализирует парсер с дескриптором Antigravity CLI.
   */
  constructor() {
    super(AI_ANTIGRAVITY_CLI_DESCRIPTOR)
  }

  /**
   * Parses a single NDJSON line from `agy --output-format stream-json`.
   * Returns `undefined` when the line is plain text or lacks a valid string `event` discriminator.
   *
   * Парсит одну строку NDJSON из `agy --output-format stream-json`.
   * Возвращает `undefined`, если строка является обычным текстом или не содержит строкового поля `event`.
   * @param rawLine raw NDJSON line / сырая строка NDJSON
   * @returns parsed stream event or undefined for plain text / распарсенное событие потока или undefined для обычного текста
   */
  parseStreamEvent(rawLine: string): AiAntigravityCliStreamEvent | undefined {
    return this.parseJsonEvent<AiAntigravityCliStreamEvent>(rawLine, 'event')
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

    if (parsed.event === 'init' && isString(parsed.conversation_id) && parsed.conversation_id.length > 0) {
      return {
        type: 'metadata',
        id: parsed.conversation_id
      }
    }

    if (
      parsed.event === 'step_update'
      && isObjectNotArray(parsed.step_update)
      && parsed.step_update.step_type === 'agent_response'
      && isString(parsed.step_update.text_delta)
    ) {
      return {
        type: 'text-delta',
        delta: parsed.step_update.text_delta
      }
    }

    if (parsed.event === 'result' && isObjectNotArray(parsed.result)) {
      const resultPayload = parsed.result
      const finishStatus = isString(resultPayload.status) ? resultPayload.status : undefined
      const response = isString(resultPayload.response) ? resultPayload.response : undefined
      const usage = isObjectNotArray(resultPayload.usage)
        ? this.toUsage(resultPayload.usage)
        : undefined
      const hasStatusError = Boolean(
        finishStatus
        && finishStatus !== 'SUCCESS'
        && !response
      )

      return {
        type: 'result',
        response,
        finishStatus,
        usage,
        ...(hasStatusError
          ? {
              errorMessage: `${this.descriptor.displayName} returned status "${finishStatus}"`,
              errorDetails: resultPayload
            }
          : {})
      }
    }

    return { type: 'ignore' }
  }

  /**
   * Parses raw `stdout` from `agy --output-format json` into `LanguageModelV4GenerateResult`.
   * Falls back to plain text if `stdout` is not an Antigravity CLI JSON result envelope.
   *
   * Парсит сырой `stdout` от `agy --output-format json` в `LanguageModelV4GenerateResult`.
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

    if (this.isResultEnvelope(parsed)) {
      return this.toJsonGenerateResult(parsed, displayModelId)
    }

    return this.toTextGenerateResult(trimmedOutput, displayModelId)
  }

  /**
   * Converts Antigravity CLI token usage into Vercel AI SDK v4 usage format.
   *
   * Преобразует статистику токенов Antigravity CLI в формат usage Vercel AI SDK v4.
   * @param usage raw CLI usage metrics / сырые метрики токенов CLI
   * @returns normalized usage object / нормализованный объект статистики токенов
   */
  toUsage(usage?: Readonly<AiAntigravityCliUsage> | null): AiCliUsage {
    const inputTotal = this.toFiniteNumber(usage?.input_tokens)
    const cacheRead = this.toFiniteNumber(usage?.cache_read_tokens)
    const outputTotal = this.toFiniteNumber(usage?.output_tokens)
    const reasoning = this.toFiniteNumber(usage?.thinking_tokens)
    const textTokens = outputTotal !== undefined
      ? (reasoning !== undefined ? Math.max(0, outputTotal - reasoning) : outputTotal)
      : undefined

    return toAiUsage({
      inputTotal,
      inputCacheRead: cacheRead,
      outputTotal,
      outputText: textTokens,
      outputReasoning: reasoning
    })
  }

  /**
   * Checks whether a parsed JSON value matches the Antigravity CLI result envelope shape.
   *
   * Проверяет, соответствует ли распарсенное JSON-значение структуре конверта результата Antigravity CLI.
   * @param value parsed value / распарсенное значение
   * @returns true if CLI result envelope / true, если это конверт результата CLI
   */
  protected isResultEnvelope(value: unknown): value is AiAntigravityCliResultPayload {
    return isObjectNotArray(value)
      && (
        (hasKey(value, 'response') && isString(value.response))
        || (hasKey(value, 'status') && isString(value.status))
        || (hasKey(value, 'conversation_id') && isString(value.conversation_id))
        || (hasKey(value, 'usage') && isObjectNotArray(value.usage))
      )
  }

  /**
   * Converts a parsed JSON result payload into `LanguageModelV4GenerateResult`.
   *
   * Преобразует распарсенный JSON-конверт результата в `LanguageModelV4GenerateResult`.
   * @param payload parsed CLI result payload / распарсенный конверт результата CLI
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @returns generation result / результат генерации
   */
  protected toJsonGenerateResult(
    payload: AiAntigravityCliResultPayload,
    displayModelId: string
  ): AiCliGenerateResult {
    const status = isString(payload.status) ? payload.status : undefined
    const responseText = isString(payload.response) ? payload.response : ''

    if (status && status !== 'SUCCESS' && responseText.length === 0) {
      this.reportStatusError(`${this.descriptor.displayName} returned status "${status}"`, payload)
    }

    return this.createGenerateResult(responseText, displayModelId, {
      id: isString(payload.conversation_id) ? payload.conversation_id : undefined,
      rawFinishReason: status,
      usage: isObjectNotArray(payload.usage) ? this.toUsage(payload.usage) : undefined
    })
  }
}
