import { hasKey, isObjectNotArray, isString, transformation } from '@dxtmisha/functional-basic'
import { toAiUsage } from '../../../functions/toAiUsage'
import type {
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../types/aiCliTypes'
import { AiCliParser } from './AiCliParser'

/**
 * Shared token usage metrics emitted by Claude-compatible `stream-json` CLIs /
 * Общие метрики токенов, возвращаемые Claude-совместимыми `stream-json` CLI
 */
export type AiStreamJsonCliUsage = {
  /** Non-cached input token count / Количество входных токенов без кэша */
  input_tokens?: number

  /** Cached input tokens read / Количество входных токенов из кэша */
  cache_read_input_tokens?: number

  /** Input tokens written to cache / Количество входных токенов, записанных в кэш */
  cache_creation_input_tokens?: number

  /** Output token count / Количество выходных токенов */
  output_tokens?: number
}

/**
 * Shared result payload envelope emitted by Claude-compatible `stream-json` CLIs /
 * Общий конверт результата, возвращаемый Claude-совместимыми `stream-json` CLI
 */
export type AiStreamJsonCliResultPayload = {
  /** Event type (`'result'`) / Тип события (`'result'`) */
  type?: string

  /** Result subtype (e.g. `'success'`, `'error_max_turns'`) / Подтип результата */
  subtype?: string

  /** Whether CLI reported an error / Признак ошибки CLI */
  is_error?: boolean

  /** Final response text / Итоговый текст ответа */
  result?: string

  /** Session identifier / Идентификатор сессии */
  session_id?: string

  /** Token usage metrics / Метрики расхода токенов */
  usage?: AiStreamJsonCliUsage
}

/**
 * Shared NDJSON stream event emitted by Claude-compatible `stream-json` CLIs /
 * Общее событие потока NDJSON, возвращаемое Claude-совместимыми `stream-json` CLI
 */
export type AiStreamJsonCliStreamEvent = AiStreamJsonCliResultPayload & {
  /** Stream event discriminator / Дискриминатор типа события потока */
  type?: string

  /** Nested Anthropic-style stream delta event / Вложенное событие дельты потока в формате Anthropic */
  event?: {
    /** Nested SSE event type (e.g. `'content_block_delta'`) / Тип вложенного события SSE */
    type?: string
    /** Incremental delta payload / Данные инкрементального фрагмента */
    delta?: {
      /** Delta kind (e.g. `'text_delta'`) / Тип фрагмента */
      type?: string
      /** Incremental text chunk / Инкрементальный фрагмент текста */
      text?: string
    }
  }
}

/**
 * Abstract base parser for Claude-compatible `--output-format json` / `stream-json` CLIs
 * (`AiClaudeCliParser`, `AiQwenCliParser`, `AiCursorCliParser`).
 *
 * Абстрактный базовый парсер для Claude-совместимых CLI с форматами `--output-format json` / `stream-json`
 * (`AiClaudeCliParser`, `AiQwenCliParser`, `AiCursorCliParser`).
 */
export abstract class AiStreamJsonCliParser<
  TEvent extends AiStreamJsonCliStreamEvent = AiStreamJsonCliStreamEvent,
  TPayload extends AiStreamJsonCliResultPayload = AiStreamJsonCliResultPayload,
  TUsage extends AiStreamJsonCliUsage = AiStreamJsonCliUsage
> extends AiCliParser {
  /**
   * Parses a single NDJSON line from `--output-format stream-json`.
   * Returns `undefined` when the line is plain text or lacks a valid string `type` discriminator.
   *
   * Парсит одну строку NDJSON из `--output-format stream-json`.
   * Возвращает `undefined`, если строка является обычным текстом или не содержит строкового поля `type`.
   * @param rawLine raw NDJSON line / сырая строка NDJSON
   * @returns parsed stream event or undefined for plain text / распарсенное событие потока или undefined для обычного текста
   */
  parseStreamEvent(rawLine: string): TEvent | undefined {
    return this.parseJsonEvent<TEvent>(rawLine)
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

    if (parsed.type === 'system' && parsed.subtype === 'init' && isString(parsed.session_id) && parsed.session_id.length > 0) {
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

    const extraAction = this.parseExtraStreamEvent(parsed)

    if (extraAction) {
      return extraAction
    }

    if (parsed.type === 'result') {
      const finishStatus = isString(parsed.subtype) && parsed.subtype.length > 0
        ? parsed.subtype
        : undefined
      const response = isString(parsed.result) ? parsed.result : undefined
      const usage = isObjectNotArray(parsed.usage)
        ? this.toUsage(parsed.usage as TUsage)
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
   * Parses raw `stdout` from `--output-format json` into `LanguageModelV4GenerateResult`.
   * Falls back to plain text if `stdout` contains no recognized JSON result envelope.
   *
   * Парсит сырой `stdout` от `--output-format json` в `LanguageModelV4GenerateResult`.
   * При отсутствии распознанного JSON-конверта результата использует обычный текст.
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
    const envelope = this.resolveResultEnvelope(parsed)

    if (envelope) {
      return this.toJsonGenerateResult(envelope, displayModelId)
    }

    return this.toTextGenerateResult(trimmedOutput, displayModelId)
  }

  /**
   * Converts Claude-compatible CLI token usage into Vercel AI SDK v4 usage format.
   *
   * Преобразует статистику токенов Claude-совместимого CLI в формат usage Vercel AI SDK v4.
   * @param usage raw CLI usage metrics / сырые метрики токенов CLI
   * @returns normalized usage object / нормализованный объект статистики токенов
   */
  toUsage(usage?: Readonly<TUsage> | null): AiCliUsage {
    const noCache = this.toFiniteNumber(usage?.input_tokens)
    const cacheRead = this.toFiniteNumber(usage?.cache_read_input_tokens)
    const cacheWrite = this.toFiniteNumber(usage?.cache_creation_input_tokens)
    const hasInputMetrics = noCache !== undefined || cacheRead !== undefined || cacheWrite !== undefined
    const inputTotal = hasInputMetrics
      ? (noCache ?? 0) + (cacheRead ?? 0) + (cacheWrite ?? 0)
      : undefined
    const outputTotal = this.toFiniteNumber(usage?.output_tokens)

    return toAiUsage({
      inputTotal,
      inputNoCache: noCache,
      inputCacheRead: cacheRead,
      inputCacheWrite: cacheWrite,
      outputTotal,
      outputText: outputTotal
    })
  }

  /**
   * Checks whether a parsed JSON value matches the CLI result envelope shape.
   *
   * Проверяет, соответствует ли распарсенное JSON-значение структуре конверта результата CLI.
   * @param value parsed value / распарсенное значение
   * @returns true if CLI result envelope / true, если это конверт результата CLI
   */
  protected isResultEnvelope(value: unknown): value is TPayload {
    return isObjectNotArray(value)
      && hasKey(value, 'type')
      && value.type === 'result'
      && (
        hasKey(value, 'result')
        || hasKey(value, 'subtype')
        || hasKey(value, 'is_error')
        || hasKey(value, 'session_id')
        || hasKey(value, 'usage')
      )
  }

  /**
   * Optional hook for subclasses to handle provider-specific stream event types before fallback.
   *
   * Опциональный хук для подклассов для обработки специфичных событий потока до fallback.
   * @param _event parsed stream event / распарсенное событие потока
   * @returns stream action or undefined to continue default handling / действие потока или undefined
   */
  protected parseExtraStreamEvent(_event: TEvent): AiCliStreamAction | undefined {
    return undefined
  }

  /**
   * Resolves a result envelope from parsed `stdout` JSON (overridable when CLI wraps results in an array).
   *
   * Извлекает конверт результата из распарсенного JSON `stdout` (переопределяется для CLI с массивом событий).
   * @param value parsed JSON value / распарсенное значение JSON
   * @returns result envelope or undefined / конверт результата или undefined
   */
  protected resolveResultEnvelope(value: unknown): TPayload | undefined {
    return this.isResultEnvelope(value) ? value : undefined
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
    payload: TPayload,
    displayModelId: string
  ): AiCliGenerateResult {
    const subtype = isString(payload.subtype) && payload.subtype.length > 0
      ? payload.subtype
      : undefined
    const responseText = isString(payload.result) ? payload.result : ''
    const errorMessage = this.toResultErrorMessage(payload.is_error === true, subtype, responseText)

    if (errorMessage) {
      this.reportStatusError(errorMessage, payload)
    }

    return this.createGenerateResult(responseText, displayModelId, {
      id: isString(payload.session_id) ? payload.session_id : undefined,
      rawFinishReason: subtype,
      usage: isObjectNotArray(payload.usage) ? this.toUsage(payload.usage as TUsage) : undefined
    })
  }

  /**
   * Computes an error message when a CLI result indicates failure, or `undefined` on success.
   *
   * Формирует сообщение об ошибке, если результат CLI указывает на сбой, иначе `undefined`.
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
      const trimmedResponse = responseText?.trim()
      const detailPart = trimmedResponse && trimmedResponse.length > 0
        ? `: ${trimmedResponse}`
        : ''

      return `${this.descriptor.displayName} returned error${statusPart}${detailPart}`
    }

    if (subtype && subtype !== 'success' && (!responseText || responseText.length === 0)) {
      return `${this.descriptor.displayName} returned status "${subtype}"`
    }

    return undefined
  }
}
