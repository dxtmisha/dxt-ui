import type { AiCliDescriptor } from './aiCliTypes'

/**
 * Metadata descriptor for GitHub Copilot CLI (`copilot`) /
 * Дескриптор метаданных для GitHub Copilot CLI (`copilot`)
 */
export const AI_COPILOT_CLI_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'copilot-cli',
  displayName: 'GitHub Copilot CLI',
  optionsKey: 'copilotCli',
  defaultCommand: 'copilot'
}

/** Raw token usage metrics returned by GitHub Copilot CLI / Сырые метрики использования токенов, возвращаемые GitHub Copilot CLI */
export type AiCopilotCliUsage = {
  /** Input tokens count (`inputTokens` variant) / Количество входных токенов (вариант `inputTokens`) */
  inputTokens?: number

  /** Output tokens count (`outputTokens` variant) / Количество выходных токенов (вариант `outputTokens`) */
  outputTokens?: number

  /** Cached read tokens count (`cacheReadTokens` variant) / Количество кэшированных прочитанных токенов (вариант `cacheReadTokens`) */
  cacheReadTokens?: number

  /** Cached write tokens count (`cacheWriteTokens` variant) / Количество кэшированных записанных токенов (вариант `cacheWriteTokens`) */
  cacheWriteTokens?: number

  /** Input tokens count (`input_tokens` variant) / Количество входных токенов (вариант `input_tokens`) */
  input_tokens?: number

  /** Output tokens count (`output_tokens` variant) / Количество выходных токенов (вариант `output_tokens`) */
  output_tokens?: number
}

/** Event data payload nested inside GitHub Copilot CLI NDJSON events / Полезная нагрузка `data` внутри событий NDJSON GitHub Copilot CLI */
export type AiCopilotCliEventData = {
  /** Session identifier in `session.start` events / Идентификатор сессии в событиях `session.start` */
  sessionId?: string

  /** Selected model identifier / Идентификатор выбранной модели */
  selectedModel?: string

  /** Complete assistant message text in `assistant.message` events / Полный текст ответа в событиях `assistant.message` */
  content?: string

  /** Incremental delta text in `assistant.message_delta` events / Инкрементальный фрагмент текста в событиях `assistant.message_delta` */
  deltaContent?: string

  /** Error message in `session.error` events / Сообщение об ошибке в событиях `session.error` */
  message?: string

  /** Summary text in `session.task_complete` events / Итоговый текст в событиях `session.task_complete` */
  summary?: string
}

/**
 * Single NDJSON event emitted by `copilot -p ... --output-format json` /
 * Отдельное событие NDJSON, передаваемое `copilot -p ... --output-format json`
 */
export type AiCopilotCliStreamEvent = {
  /** Unique event identifier / Уникальный идентификатор события */
  id?: string

  /** Event type (`'session.start'`, `'assistant.message'`, `'assistant.message_delta'`, `'session.task_complete'`, `'session.shutdown'`, `'session.error'`, `'result'`) / Тип события (`'session.start'`, `'assistant.message'`, `'assistant.message_delta'`, `'session.task_complete'`, `'session.shutdown'`, `'session.error'`, `'result'`) */
  type?: string

  /** ISO-8601 timestamp / Временная метка ISO-8601 */
  timestamp?: string

  /** Event-specific payload / Полезная нагрузка конкретного события */
  data?: AiCopilotCliEventData

  /** Process exit code in `result` events / Код завершения процесса в событиях `result` */
  exitCode?: number

  /** Token usage metrics in `result` or `session.shutdown` events / Метрики токенов в событиях `result` или `session.shutdown` */
  usage?: AiCopilotCliUsage
}
