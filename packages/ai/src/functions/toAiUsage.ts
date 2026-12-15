import type { AiCliUsage } from '../types/aiCliTypes'

/**
 * Partial token usage counts accepted by `toAiUsage()` /
 * Частичные счётчики токенов, принимаемые `toAiUsage()`
 */
export type AiUsageInput = {
  /** Total input tokens / Общее число входных токенов */
  inputTotal?: number

  /** Non-cached input tokens / Входные токены без кэша */
  inputNoCache?: number

  /** Cached input tokens read / Входные токены, прочитанные из кэша */
  inputCacheRead?: number

  /** Input tokens written to cache / Входные токены, записанные в кэш */
  inputCacheWrite?: number

  /** Total output tokens / Общее число выходных токенов */
  outputTotal?: number

  /** Text output tokens / Текстовые выходные токены */
  outputText?: number

  /** Reasoning output tokens / Выходные токены рассуждений */
  outputReasoning?: number
}

/**
 * Returns the numeric value when it is a finite number, otherwise `undefined`.
 *
 * Возвращает числовое значение, если оно является конечным числом, иначе `undefined`.
 * @param value arbitrary value / произвольное значение
 * @returns finite number or undefined / конечное число или undefined
 */
export function toFiniteNumber(value?: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : undefined
}

/**
 * Builds a normalized Vercel AI SDK v4 `LanguageModelV4Usage` (`AiCliUsage`) object from optional token metrics.
 *
 * Формирует нормализованный объект `LanguageModelV4Usage` (`AiCliUsage`) Vercel AI SDK v4 из опциональных метрик токенов.
 * @param metrics optional token usage counts / опциональные счётчики токенов
 * @returns normalized v4 usage object / нормализованный объект статистики токенов v4
 */
export function toAiUsage(metrics?: Readonly<AiUsageInput> | null): AiCliUsage {
  return {
    inputTokens: {
      total: toFiniteNumber(metrics?.inputTotal),
      noCache: toFiniteNumber(metrics?.inputNoCache),
      cacheRead: toFiniteNumber(metrics?.inputCacheRead),
      cacheWrite: toFiniteNumber(metrics?.inputCacheWrite)
    },
    outputTokens: {
      total: toFiniteNumber(metrics?.outputTotal),
      text: toFiniteNumber(metrics?.outputText),
      reasoning: toFiniteNumber(metrics?.outputReasoning)
    }
  }
}
