import { ErrorCenter } from '@dxtmisha/functional-basic'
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
    return {
      inputTokens: {
        total: undefined,
        noCache: undefined,
        cacheRead: undefined,
        cacheWrite: undefined
      },
      outputTokens: {
        total: undefined,
        text: undefined,
        reasoning: undefined
      }
    }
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
   * Reports a CLI status error via `ErrorCenter` and throws an `Error`.
   *
   * Регистрирует ошибку статуса CLI через `ErrorCenter` и выбрасывает `Error`.
   * @param message error message / сообщение об ошибке
   * @param details raw payload details / сырые детали полезной нагрузки
   */
  protected reportStatusError(message: string, details: unknown): never {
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
  protected toFiniteNumber(value: unknown): number | undefined {
    return typeof value === 'number' && Number.isFinite(value)
      ? value
      : undefined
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
