import type { AiCliDescriptor } from './aiCliTypes'

/**
 * Metadata descriptor for OpenCode CLI (`opencode`) /
 * Дескриптор метаданных для OpenCode CLI (`opencode`)
 */
export const AI_OPENCODE_CLI_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'opencode-cli',
  displayName: 'OpenCode CLI',
  optionsKey: 'openCodeCli',
  defaultCommand: 'opencode'
}

/** Cache token counters inside OpenCode CLI `step_finish` token usage / Счётчики кэш-токенов внутри статистики токенов `step_finish` OpenCode CLI */
export type AiOpenCodeCliCacheUsage = {
  /** Cached input tokens read / Прочитанные кэшированные входные токены */
  read?: number

  /** Cached input tokens written / Записанные кэшированные входные токены */
  write?: number
}

/** Token usage metrics inside OpenCode CLI `step_finish` events / Метрики использования токенов в событиях `step_finish` OpenCode CLI */
export type AiOpenCodeCliTokens = {
  /** Total tokens count / Общее количество токенов */
  total?: number

  /** Non-cached input tokens count / Количество некэшированных входных токенов */
  input?: number

  /** Output text tokens count / Количество выходных текстовых токенов */
  output?: number

  /** Reasoning tokens count / Количество токенов рассуждений */
  reasoning?: number

  /** Cache read/write token counts / Счётчики чтения и записи кэша */
  cache?: AiOpenCodeCliCacheUsage
}

/** Error payload inside OpenCode CLI `error` events / Объект ошибки внутри событий `error` OpenCode CLI */
export type AiOpenCodeCliError = {
  /** Error class or name / Имя или класс ошибки */
  name?: string

  /** Error message / Сообщение об ошибке */
  message?: string

  /** Nested error data payload / Вложенные данные ошибки */
  data?: {
    /** Detailed error message / Детальное сообщение об ошибке */
    message?: string
  }
}

/** Part payload inside OpenCode CLI `text` or `step_finish` events / Полезная нагрузка части внутри событий `text` или `step_finish` OpenCode CLI */
export type AiOpenCodeCliPart = {
  /** Unique part identifier / Уникальный идентификатор части */
  id?: string

  /** Session identifier / Идентификатор сессии */
  sessionID?: string

  /** Message identifier / Идентификатор сообщения */
  messageID?: string

  /** Part kind (`'text'`, `'step-start'`, `'step-finish'`, `'tool'`) / Тип части (`'text'`, `'step-start'`, `'step-finish'`, `'tool'`) */
  type?: string

  /** Generated text content in `text` parts / Сгенерированный текст в частях `text` */
  text?: string

  /** Step completion reason (`'stop'`, `'tool-calls'`, etc.) / Причина завершения шага (`'stop'`, `'tool-calls'` и др.) */
  reason?: string

  /** Token usage breakdown in `step-finish` parts / Разбивка токенов в частях `step-finish` */
  tokens?: AiOpenCodeCliTokens
}

/**
 * Single NDJSON event emitted by `opencode run --format json` /
 * Отдельное событие NDJSON, передаваемое `opencode run --format json`
 */
export type AiOpenCodeCliStreamEvent = {
  /** Event type (`'step_start'`, `'text'`, `'tool_use'`, `'step_finish'`, `'error'`) / Тип события (`'step_start'`, `'text'`, `'tool_use'`, `'step_finish'`, `'error'`) */
  type?: string

  /** Unix timestamp in milliseconds / Временная метка Unix в миллисекундах */
  timestamp?: number

  /** Session identifier / Идентификатор сессии */
  sessionID?: string

  /** Event part payload / Данные части события */
  part?: AiOpenCodeCliPart

  /** Error payload or message in `error` events / Объект или строка ошибки в событиях `error` */
  error?: AiOpenCodeCliError | string

  /** Top-level error message / Сообщение об ошибке верхнего уровня */
  message?: string
}
