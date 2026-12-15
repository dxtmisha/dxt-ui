import { isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import { toAiUsage } from '../../functions/toAiUsage'
import type { AiCliUsage } from '../../types/aiCliTypes'
import type {
  AiEndpointOptions,
  AiEndpointResponsePayload,
  AiEndpointStreamChunk
} from '../../types/aiTypes'

/** Allowed finishReason values defined by `AiEndpointResponsePayload` / Допустимые значения finishReason из `AiEndpointResponsePayload` */
const AI_ENDPOINT_FINISH_REASONS = /* #__PURE__ */ new Set<NonNullable<AiEndpointResponsePayload['finishReason']>>([
  'stop',
  'length',
  'content-filter',
  'tool-calls',
  'error',
  'other'
])

/**
 * Parses non-streaming JSON/text responses and SSE event frames returned by an `AiEndpoint` backend.
 *
 * Парсит непотоковые JSON/текстовые ответы и SSE-фреймы, возвращаемые бэкендом `AiEndpoint`.
 */
export class AiEndpointParser {
  /** Cloned custom response and SSE parser hooks / Клонированные пользовательские хуки парсинга ответов и SSE */
  protected readonly options: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'>

  /**
   * Constructor initializes parser with optional custom response and SSE parsing hooks.
   *
   * Конструктор инициализирует парсер с опциональными хуками парсинга ответов и SSE-событий.
   * @param options endpoint options containing optional `parseResponse` and `parseSseEvent` hooks / опции эндпоинта с хуками парсинга
   */
  constructor(
    options: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'> = {}
  ) {
    this.options = {
      ...(options.parseResponse ? { parseResponse: options.parseResponse } : {}),
      ...(options.parseSseEvent ? { parseSseEvent: options.parseSseEvent } : {})
    }
  }

  /**
   * Parses a non-streaming response body into `AiEndpointResponsePayload`.
   *
   * Парсит тело непотокового ответа в `AiEndpointResponsePayload`.
   * @param data parsed JSON or plain text response / распарсенный JSON или обычный текст ответа
   * @returns normalized response payload / нормализованный ответ
   */
  parseGeneratePayload(data: unknown): AiEndpointResponsePayload {
    if (this.options.parseResponse) {
      return this.options.parseResponse(data)
    }

    if (isString(data)) {
      return { text: data }
    }

    if (isObjectNotArray(data)) {
      const text = isString(data.text)
        ? data.text
        : isString(data.content)
          ? data.content
          : isString(data.message)
            ? data.message
            : ''
      const reasoning = isString(data.reasoning) ? data.reasoning : undefined
      const finishReason = this.toFinishReason(data.finishReason)
      const usage = isObjectNotArray(data.usage)
        ? data.usage as AiEndpointResponsePayload['usage']
        : undefined

      return {
        text,
        ...(reasoning !== undefined ? { reasoning } : {}),
        ...(finishReason !== undefined ? { finishReason } : {}),
        ...(usage !== undefined ? { usage } : {})
      }
    }

    return { text: '' }
  }

  /**
   * Parses a single SSE `data:` payload into a normalized `AiEndpointStreamChunk`.
   *
   * Парсит полезную нагрузку одного SSE-события `data:` в `AiEndpointStreamChunk`.
   * @param data raw SSE data string / сырая строка данных SSE
   * @param event optional SSE event name / опциональное имя SSE-события
   * @returns normalized stream chunk or undefined / нормализованный фрагмент потока или undefined
   */
  parseSseChunk(data: string, event?: string): AiEndpointStreamChunk | undefined {
    if (this.options.parseSseEvent) {
      return this.options.parseSseEvent(data, event)
    }

    const trimmed = data.trim()

    if (trimmed.length === 0) {
      return undefined
    }

    if (trimmed === '[DONE]') {
      return { type: 'finish' }
    }

    try {
      const parsed: unknown = JSON.parse(trimmed)

      if (isString(parsed)) {
        return parsed.length > 0 ? { type: 'text', text: parsed } : undefined
      }

      if (isObjectNotArray(parsed)) {
        const type = isString(parsed.type) ? parsed.type : event

        if (type === 'error') {
          return {
            type: 'error',
            error: parsed.error ?? parsed.message ?? 'Endpoint stream error'
          }
        }

        if (type === 'finish' || type === 'done') {
          const finishReason = this.toFinishReason(parsed.finishReason)

          return {
            type: 'finish',
            ...(finishReason !== undefined ? { finishReason } : {}),
            ...(isObjectNotArray(parsed.usage)
              ? { usage: parsed.usage as AiEndpointResponsePayload['usage'] }
              : {})
          }
        }

        if (type === 'reasoning' || type === 'reasoning-delta') {
          const reasoning = isString(parsed.text)
            ? parsed.text
            : isString(parsed.delta)
              ? parsed.delta
              : ''
          return reasoning.length > 0 ? { type: 'reasoning', text: reasoning } : undefined
        }

        const text = isString(parsed.delta)
          ? parsed.delta
          : isString(parsed.text)
            ? parsed.text
            : isString(parsed.content)
              ? parsed.content
              : ''

        return text.length > 0 ? { type: 'text', text } : undefined
      }
    } catch {
      return { type: 'text', text: data }
    }

    return undefined
  }

  /**
   * Parses a raw SSE frame (`event:` and `data:` lines) into an `AiEndpointStreamChunk`.
   * Strips at most one optional leading space after `data:` per the WHATWG SSE specification.
   *
   * Парсит сырой SSE-фрейм (строки `event:` и `data:`) в `AiEndpointStreamChunk`.
   * Удаляет не более одного опционального пробела после `data:` согласно спецификации WHATWG SSE.
   * @param frame raw SSE frame / сырой SSE-фрейм
   * @returns normalized stream chunk or undefined / нормализованный фрагмент потока или undefined
   */
  parseSseFrame(frame: string): AiEndpointStreamChunk | undefined {
    if (frame.length === 0) {
      return undefined
    }

    const lines = frame.split(/\r?\n/)
    let eventName: string | undefined
    const dataLines: string[] = []

    for (const line of lines) {
      if (line.startsWith('event:')) {
        eventName = line.slice(6).trim()
      } else if (line.startsWith('data:')) {
        dataLines.push(line.startsWith('data: ') ? line.slice(6) : line.slice(5))
      }
    }

    if (dataLines.length === 0) {
      return undefined
    }

    return this.parseSseChunk(dataLines.join('\n'), eventName)
  }

  /**
   * Converts optional simplified endpoint usage counts into Vercel AI SDK v4 `LanguageModelV4Usage` (`AiCliUsage`).
   *
   * Преобразует упрощённые счётчики токенов эндпоинта в формат `LanguageModelV4Usage` (`AiCliUsage`) Vercel AI SDK v4.
   * @param usage optional endpoint token counts / опциональные счётчики токенов эндпоинта
   * @returns normalized v4 usage metrics / нормализованные метрики токенов v4
   */
  toSdkUsage(usage?: AiEndpointResponsePayload['usage']): AiCliUsage {
    return toAiUsage({
      inputTotal: usage?.inputTokens,
      inputNoCache: usage?.inputTokens,
      outputTotal: usage?.outputTokens,
      outputText: usage?.outputTokens
    })
  }

  /**
   * Validates a candidate `finishReason` string against the allowed `AiEndpointResponsePayload['finishReason']` union.
   *
   * Проверяет строковое значение `finishReason` на принадлежность допустимому union-типу `AiEndpointResponsePayload['finishReason']`.
   * @param value candidate finish reason value / проверяемое значение finishReason
   * @returns validated finish reason or undefined / валидированная причина завершения или undefined
   */
  protected toFinishReason(
    value: unknown
  ): AiEndpointResponsePayload['finishReason'] | undefined {
    if (
      isString(value)
      && AI_ENDPOINT_FINISH_REASONS.has(value as NonNullable<AiEndpointResponsePayload['finishReason']>)
    ) {
      return value as NonNullable<AiEndpointResponsePayload['finishReason']>
    }

    return undefined
  }
}
