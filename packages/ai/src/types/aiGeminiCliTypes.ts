import type { AiCliDescriptor } from './aiCliTypes'

/**
 * Metadata descriptor for Google Gemini CLI (`gemini`) /
 * Дескриптор метаданных для Google Gemini CLI (`gemini`)
 */
export const AI_GEMINI_CLI_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'gemini-cli',
  displayName: 'Gemini CLI',
  optionsKey: 'geminiCli',
  defaultCommand: 'gemini'
}

/** Token usage breakdown inside Gemini CLI `stats.tokens` or `stats.models[model].tokens` / Разбивка токенов внутри `stats.tokens` или `stats.models[model].tokens` Gemini CLI */
export type AiGeminiCliTokenStats = {
  /** Prompt / input tokens count / Количество входных токенов */
  prompt?: number

  /** Generated candidate / output tokens count / Количество сгенерированных выходных токенов */
  candidates?: number

  /** Total tokens count / Общее количество токенов */
  total?: number

  /** Cached input tokens count / Количество кэшированных входных токенов */
  cached?: number

  /** Reasoning / thoughts tokens count / Количество токенов рассуждений */
  thoughts?: number
}

/** Per-model statistics entry inside Gemini CLI `stats.models` / Статистика по отдельной модели внутри `stats.models` Gemini CLI */
export type AiGeminiCliModelStats = {
  /** Token usage metrics for this model / Метрики токенов для данной модели */
  tokens?: AiGeminiCliTokenStats
}

/** Telemetry and token usage statistics returned by Gemini CLI / Телеметрия и статистика токенов, возвращаемая Gemini CLI */
export type AiGeminiCliStats = {
  /** Total input tokens in stream-json `result` events / Общее количество входных токенов в событиях `result` stream-json */
  input_tokens?: number

  /** Total output tokens in stream-json `result` events / Общее количество выходных токенов в событиях `result` stream-json */
  output_tokens?: number

  /** Total tokens in stream-json `result` events / Общее количество токенов в событиях `result` stream-json */
  total_tokens?: number

  /** Cached input tokens in stream-json `result` events / Кэшированные входные токены в событиях `result` stream-json */
  cached?: number

  /** Aggregated token counts in JSON output / Агрегированные счётчики токенов в JSON-выводе */
  tokens?: AiGeminiCliTokenStats

  /** Per-model token statistics in JSON output / Статистика токенов по моделям в JSON-выводе */
  models?: Record<string, AiGeminiCliModelStats>

  /** Execution duration in milliseconds / Длительность выполнения в миллисекундах */
  duration_ms?: number

  /** API latency in milliseconds / Задержка API в миллисекундах */
  latencyMs?: number
}

/** Error payload returned by Gemini CLI in JSON or stream events / Объект ошибки, возвращаемый Gemini CLI в JSON или событиях потока */
export type AiGeminiCliError = {
  /** Error type / Тип ошибки */
  type?: string

  /** Human-readable error message / Человекочитаемое сообщение об ошибке */
  message?: string

  /** Error code / Код ошибки */
  code?: string | number
}

/**
 * JSON result envelope returned by `gemini --output-format json` /
 * JSON-конверт результата, возвращаемый `gemini --output-format json`
 */
export type AiGeminiCliJsonPayload = {
  /** Session identifier / Идентификатор сессии */
  session_id?: string

  /** Generated response text / Сгенерированный текст ответа */
  response?: string

  /** Token usage and latency statistics / Статистика токенов и задержки */
  stats?: AiGeminiCliStats

  /** Error details when execution fails / Детали ошибки при сбое выполнения */
  error?: AiGeminiCliError
}

/**
 * Single NDJSON event emitted by `gemini --output-format stream-json` /
 * Отдельное событие NDJSON, передаваемое `gemini --output-format stream-json`
 */
export type AiGeminiCliStreamEvent = {
  /** Event type (`'init'`, `'message'`, `'tool_use'`, `'tool_result'`, `'error'`, `'result'`) / Тип события (`'init'`, `'message'`, `'tool_use'`, `'tool_result'`, `'error'`, `'result'`) */
  type?: string

  /** Session identifier (`session_id` variant) / Идентификатор сессии (вариант `session_id`) */
  session_id?: string

  /** Session identifier (`sessionId` variant) / Идентификатор сессии (вариант `sessionId`) */
  sessionId?: string

  /** Active model identifier / Идентификатор активной модели */
  model?: string

  /** Message author role (`'assistant'` or `'user'`) / Роль автора сообщения (`'assistant'` или `'user'`) */
  role?: string

  /** Message text content or delta / Текст сообщения или инкрементальный фрагмент */
  content?: string

  /** Whether `content` is an incremental delta / Является ли `content` инкрементальным фрагментом */
  delta?: boolean

  /** Terminal execution status (`'success'` or `'error'`) / Итоговый статус выполнения (`'success'` или `'error'`) */
  status?: string

  /** Optional final response text in `result` events / Опциональный итоговый текст ответа в событиях `result` */
  response?: string

  /** Token usage and latency statistics in `result` events / Статистика токенов и задержки в событиях `result` */
  stats?: AiGeminiCliStats

  /** Error payload in `result` or `error` events / Данные ошибки в событиях `result` или `error` */
  error?: AiGeminiCliError

  /** Error or warning message in `error` events / Сообщение об ошибке или предупреждении в событиях `error` */
  message?: string

  /** Severity level in `error` events (`'warning'` or `'error'`) / Уровень важности в событиях `error` (`'warning'` или `'error'`) */
  severity?: string
}
