import { ErrorCenter, hasKey, isObjectNotArray, isString, transformation } from '@dxtmisha/functional-basic'
import { toAiUsage, toFiniteNumber } from '../../../functions/toAiUsage'
import type {
  AiCliDescriptor,
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../types/aiCliTypes'

/**
 * Abstract base parser converting CLI JSON and NDJSON outputs into Vercel AI SDK v4 structures.
 *
 * Абстрактный базовый парсер, преобразующий JSON и NDJSON вывод CLI в структуры Vercel AI SDK v4.
 */
export abstract class AiCliParser {
  /**
   * Constructor binds the parser to a CLI provider metadata descriptor.
   *
   * Конструктор связывает парсер с дескриптором метаданных CLI-провайдера.
   * @param descriptor CLI provider metadata descriptor / дескриптор метаданных CLI-провайдера
   */
  constructor(protected readonly descriptor: AiCliDescriptor) {
  }

  /**
   * Builds a normalized `LanguageModelV4GenerateResult` object.
   *
   * Формирует нормализованный объект `LanguageModelV4GenerateResult`.
   * @param text response text / текст ответа
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @param metadata optional conversation ID, finish status, and normalized usage metrics / опциональные ID диалога, статус и нормализованные метрики токенов
   * @returns generation result / результат генерации
   */
  createGenerateResult(
    text: string,
    displayModelId: string,
    metadata?: {
      id?: string
      rawFinishReason?: string
      usage?: AiCliUsage
    }
  ): AiCliGenerateResult {
    return {
      content: text.length > 0 ? [{ type: 'text', text }] : [],
      finishReason: { unified: 'stop', raw: metadata?.rawFinishReason },
      usage: metadata?.usage ?? this.toEmptyUsage(),
      response: {
        ...(metadata?.id ? { id: metadata.id } : {}),
        modelId: displayModelId,
        timestamp: new Date()
      },
      warnings: []
    }
  }

  /**
   * Parses a single trimmed NDJSON line into a normalized stream action.
   * Returns `undefined` when the line should be treated as plain text fallback.
   *
   * Парсит одну очищенную строку NDJSON в нормализованное потоковое действие.
   * Возвращает `undefined`, если строку следует обработать как обычный текст.
   * @param rawLine trimmed NDJSON line / очищенная строка NDJSON
   * @returns normalized stream action or undefined for plain text / нормализованное потоковое действие или undefined для обычного текста
   */
  abstract parseStreamLine(rawLine: string): AiCliStreamAction | undefined

  /**
   * Returns an empty normalized Vercel AI SDK v4 token usage object.
   *
   * Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4.
   * @returns empty usage metrics / пустые метрики токенов
   */
  toEmptyUsage(): AiCliUsage {
    return toAiUsage()
  }

  /**
   * Parses raw `stdout` from non-streaming JSON execution into `LanguageModelV4GenerateResult`.
   *
   * Парсит сырой `stdout` непотокового выполнения JSON в `LanguageModelV4GenerateResult`.
   * @param stdoutText captured stdout text / собранный текст stdout
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @returns generation result / результат генерации
   */
  abstract toGenerateResult(
    stdoutText: string,
    displayModelId: string
  ): AiCliGenerateResult

  /**
   * Parses a single NDJSON line into a typed JSON object carrying a string discriminator field (default `'type'`).
   * Returns `undefined` when the line is plain text or lacks a valid string discriminator.
   *
   * Парсит одну строку NDJSON в типизированный JSON-объект со строковым полем-дискриминатором (по умолчанию `'type'`).
   * Возвращает `undefined`, если строка является обычным текстом или не содержит строкового дискриминатора.
   * @param rawLine raw NDJSON line / сырая строка NDJSON
   * @param discriminatorKey discriminator property name (defaults to `'type'`) / имя поля-дискриминатора (по умолчанию `'type'`)
   * @returns parsed event object or undefined / распарсенный объект события или undefined
   */
  protected parseJsonEvent<TEvent>(
    rawLine: string,
    discriminatorKey: string = 'type'
  ): TEvent | undefined {
    const parsed = transformation<unknown>(rawLine)

    if (
      isObjectNotArray(parsed)
      && hasKey(parsed, discriminatorKey)
      && isString(parsed[discriminatorKey])
    ) {
      return parsed as TEvent
    }

    return undefined
  }

  /**
   * Reports a CLI status error via `ErrorCenter` and throws an `Error`.
   *
   * Регистрирует ошибку статуса CLI через `ErrorCenter` и выбрасывает `Error`.
   * @param message error message / сообщение об ошибке
   * @param details optional raw payload details / опциональные сырые детали полезной нагрузки
   */
  protected reportStatusError(message: string, details?: unknown): never {
    ErrorCenter.on({
      group: this.descriptor.providerId,
      code: 'status',
      message,
      details
    })

    throw new Error(message)
  }

  /**
   * Returns the numeric value if it is a finite number, otherwise `undefined`.
   *
   * Возвращает числовое значение, если это конечное число, иначе `undefined`.
   * @param value arbitrary value / произвольное значение
   * @returns finite number or undefined / конечное число или undefined
   */
  protected toFiniteNumber(value?: unknown): number | undefined {
    return toFiniteNumber(value)
  }

  /**
   * Aggregates an NDJSON `stdout` stream into a `LanguageModelV4GenerateResult` using `parseStreamLine()`.
   * Uses `result.response` as fallback when no text deltas are emitted, and falls back to plain text when no recognized JSON events are present.
   *
   * Агрегирует NDJSON-поток `stdout` в `LanguageModelV4GenerateResult` с помощью `parseStreamLine()`.
   * Использует `result.response` как запасной текст при отсутствии дельт и возвращает обычный текст при отсутствии распознанных JSON-событий.
   * @param stdoutText captured stdout text / собранный текст stdout
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @returns generation result / результат генерации
   */
  protected toNdjsonGenerateResult(
    stdoutText: string,
    displayModelId: string
  ): AiCliGenerateResult {
    const trimmedOutput = stdoutText.trim()

    if (trimmedOutput.length === 0) {
      return this.toTextGenerateResult('', displayModelId)
    }

    const lines = trimmedOutput.split('\n')
    const messages: string[] = []
    let hasEvents = false
    let sessionId: string | undefined
    let finishStatus: string | undefined
    let usage: AiCliUsage | undefined
    let fallbackResponse: string | undefined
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

      hasEvents = true

      if (action.type === 'metadata') {
        if (action.id.length > 0) {
          sessionId = action.id
        }
      } else if (action.type === 'text-delta') {
        if (action.delta.length > 0) {
          messages.push(action.delta)
        }
      } else if (action.type === 'result') {
        if (action.finishStatus !== undefined) {
          finishStatus = action.finishStatus
        }

        if (action.usage !== undefined) {
          usage = action.usage
        }

        if (isString(action.response) && action.response.length > 0) {
          fallbackResponse = action.response
        }

        if (action.errorMessage) {
          errorMessage = action.errorMessage
          errorDetails = action.errorDetails
        }
      }
    }

    if (!hasEvents) {
      return this.toTextGenerateResult(trimmedOutput, displayModelId)
    }

    const responseText = messages.length > 0
      ? messages.join('\n\n')
      : (fallbackResponse ?? '')

    if (errorMessage && responseText.length === 0) {
      this.reportStatusError(errorMessage, errorDetails)
    }

    return this.createGenerateResult(responseText, displayModelId, {
      id: sessionId,
      rawFinishReason: finishStatus,
      usage
    })
  }

  /**
   * Converts plain text CLI output into `LanguageModelV4GenerateResult`.
   *
   * Преобразует обычный текстовый вывод CLI в `LanguageModelV4GenerateResult`.
   * @param text plain response text / обычный текст ответа
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @returns generation result / результат генерации
   */
  protected toTextGenerateResult(
    text: string,
    displayModelId: string
  ): AiCliGenerateResult {
    return this.createGenerateResult(text, displayModelId)
  }
}
