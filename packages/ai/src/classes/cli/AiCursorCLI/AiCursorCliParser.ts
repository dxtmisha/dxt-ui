import { isArray, isObjectNotArray, isString, transformation } from '@dxtmisha/functional-basic'
import type {
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../types/aiCliTypes'
import {
  AI_CURSOR_CLI_DESCRIPTOR,
  type AiCursorCliAssistantMessage,
  type AiCursorCliResultPayload,
  type AiCursorCliStreamEvent,
  type AiCursorCliUsage
} from '../../../types/aiCursorCliTypes'
import { AiCliParser } from '../AiCli/AiCliParser'

/**
 * Parses JSON and NDJSON outputs emitted by Cursor Agent CLI (`agent`) into Vercel AI SDK v4 structures.
 *
 * Парсит JSON и NDJSON вывод Cursor Agent CLI (`agent`) в структуры Vercel AI SDK v4.
 */
export class AiCursorCliParser extends AiCliParser {
  /**
   * Constructor initializes parser with the Cursor Agent CLI descriptor.
   *
   * Конструктор инициализирует парсер с дескриптором Cursor Agent CLI.
   */
  constructor() {
    super(AI_CURSOR_CLI_DESCRIPTOR)
  }

  /**
   * Parses a single NDJSON line from `agent --output-format stream-json`.
   * Returns `undefined` when the line is plain text or lacks a valid string `type` discriminator.
   *
   * Парсит одну строку NDJSON из `agent --output-format stream-json`.
   * Возвращает `undefined`, если строка является обычным текстом или не содержит строкового поля `type`.
   * @param rawLine raw NDJSON line / сырая строка NDJSON
   * @returns parsed stream event or undefined for plain text / распарсенное событие потока или undefined для обычного текста
   */
  parseStreamEvent(rawLine: string): AiCursorCliStreamEvent | undefined {
    const parsed = transformation<unknown>(rawLine)

    if (isObjectNotArray(parsed) && isString(parsed.type)) {
      return parsed as AiCursorCliStreamEvent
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

    if (parsed.type === 'system' && parsed.subtype === 'init' && isString(parsed.session_id)) {
      return {
        type: 'metadata',
        id: parsed.session_id
      }
    }

    if (
      parsed.type === 'stream_event'
      && parsed.event?.type === 'content_block_delta'
      && parsed.event.delta?.type === 'text_delta'
      && isString(parsed.event.delta.text)
    ) {
      return {
        type: 'text-delta',
        delta: parsed.event.delta.text
      }
    }

    if (parsed.type === 'assistant' && isObjectNotArray(parsed.message)) {
      const assistantText = this.toAssistantText(parsed.message)

      if (assistantText.length > 0) {
        return {
          type: 'text-delta',
          delta: assistantText
        }
      }
    }

    if (parsed.type === 'result') {
      const finishStatus = isString(parsed.subtype) ? parsed.subtype : undefined
      const response = isString(parsed.result) ? parsed.result : undefined
      const usage = isObjectNotArray(parsed.usage)
        ? this.toUsage(parsed.usage)
        : undefined
      const errorMessage = this.toResultErrorMessage(parsed.is_error === true, finishStatus, response)

      return {
        type: 'result',
        response: errorMessage ? undefined : response,
        finishStatus: finishStatus ?? (parsed.is_error === true ? 'error' : undefined),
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
   * Parses raw `stdout` from `agent --output-format json` into `LanguageModelV4GenerateResult`.
   * Falls back to plain text if `stdout` is not a Cursor Agent CLI JSON result envelope.
   *
   * Парсит сырой `stdout` от `agent --output-format json` в `LanguageModelV4GenerateResult`.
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
    const parsed = transformation<unknown>(trimmedOutput)

    if (this.isResultEnvelope(parsed)) {
      return this.toJsonGenerateResult(parsed, displayModelId)
    }

    return this.toTextGenerateResult(trimmedOutput, displayModelId)
  }

  /**
   * Converts Cursor Agent CLI token usage into Vercel AI SDK v4 usage format.
   *
   * Преобразует статистику токенов Cursor Agent CLI в формат usage Vercel AI SDK v4.
   * @param usage raw CLI usage metrics / сырые метрики токенов CLI
   * @returns normalized usage object / нормализованный объект статистики токенов
   */
  toUsage(usage?: AiCursorCliUsage): AiCliUsage {
    const noCache = this.toFiniteNumber(usage?.input_tokens)
    const cacheRead = this.toFiniteNumber(usage?.cache_read_input_tokens)
    const cacheWrite = this.toFiniteNumber(usage?.cache_creation_input_tokens)
    const hasInputMetrics = noCache !== undefined || cacheRead !== undefined || cacheWrite !== undefined
    const inputTotal = hasInputMetrics
      ? (noCache ?? 0) + (cacheRead ?? 0) + (cacheWrite ?? 0)
      : undefined
    const outputTotal = this.toFiniteNumber(usage?.output_tokens)

    return {
      inputTokens: {
        total: inputTotal,
        noCache,
        cacheRead,
        cacheWrite
      },
      outputTokens: {
        total: outputTotal,
        text: outputTotal,
        reasoning: undefined
      }
    }
  }

  /**
   * Checks whether a parsed JSON value matches the Cursor Agent CLI result envelope shape.
   *
   * Проверяет, соответствует ли распарсенное JSON-значение структуре конверта результата Cursor Agent CLI.
   * @param value parsed value / распарсенное значение
   * @returns true if CLI result envelope / true, если это конверт результата CLI
   */
  protected isResultEnvelope(value: unknown): value is AiCursorCliResultPayload {
    return isObjectNotArray(value)
      && value.type === 'result'
      && (
        'result' in value
        || 'subtype' in value
        || 'is_error' in value
        || 'session_id' in value
        || 'usage' in value
      )
  }

  /**
   * Extracts concatenated text from a Cursor `assistant` message payload.
   *
   * Извлекает объединённый текст из полезной нагрузки сообщения `assistant` Cursor.
   * @param message assistant message object / объект сообщения ассистента
   * @returns extracted text string / извлечённая строка текста
   */
  protected toAssistantText(message: AiCursorCliAssistantMessage): string {
    if (isString(message.content)) {
      return message.content
    }

    if (!isArray(message.content)) {
      return ''
    }

    const parts: string[] = []

    for (const item of message.content) {
      if (isObjectNotArray(item) && item.type === 'text' && isString(item.text)) {
        parts.push(item.text)
      }
    }

    return parts.join('')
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
    payload: AiCursorCliResultPayload,
    displayModelId: string
  ): AiCliGenerateResult {
    const subtype = isString(payload.subtype) ? payload.subtype : undefined
    const responseText = isString(payload.result) ? payload.result : ''
    const errorMessage = this.toResultErrorMessage(payload.is_error === true, subtype, responseText)

    if (errorMessage) {
      this.reportStatusError(errorMessage, payload)
    }

    return this.createGenerateResult(responseText, displayModelId, {
      id: isString(payload.session_id) ? payload.session_id : undefined,
      rawFinishReason: subtype,
      usage: isObjectNotArray(payload.usage) ? this.toUsage(payload.usage) : undefined
    })
  }

  /**
   * Computes an error message when a Cursor Agent CLI result indicates failure, or `undefined` on success.
   *
   * Формирует сообщение об ошибке, если результат Cursor Agent CLI указывает на сбой, иначе `undefined`.
   * @param isError whether `is_error` flag is set / установлен ли флаг `is_error`
   * @param subtype optional result subtype / опциональный подтип результата
   * @param responseText optional result text / опциональный текст результата
   * @returns error message or undefined / сообщение об ошибке или undefined
   */
  protected toResultErrorMessage(
    isError: boolean,
    subtype?: string,
    responseText?: string
  ): string | undefined {
    if (isError) {
      const statusPart = subtype ? ` "${subtype}"` : ''
      const detailPart = responseText && responseText.trim().length > 0
        ? `: ${responseText.trim()}`
        : ''

      return `${this.descriptor.displayName} returned error${statusPart}${detailPart}`
    }

    if (subtype && subtype !== 'success' && (!responseText || responseText.length === 0)) {
      return `${this.descriptor.displayName} returned status "${subtype}"`
    }

    return undefined
  }
}
