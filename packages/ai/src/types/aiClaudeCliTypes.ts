import type { AiCliDescriptor } from './aiCliTypes'

/**
 * Metadata descriptor for Claude Code CLI (`claude`) /
 * Дескриптор метаданных для Claude Code CLI (`claude`)
 */
export const AI_CLAUDE_CLI_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'claude-cli',
  displayName: 'Claude Code CLI',
  optionsKey: 'claudeCli',
  defaultCommand: 'claude'
}

/** Raw token usage metrics returned by Claude Code CLI / Сырые метрики использования токенов, возвращаемые Claude Code CLI */
export type AiClaudeCliUsage = {
  /** Non-cached input tokens count / Количество некэшированных входных токенов */
  input_tokens?: number

  /** Output tokens count / Количество выходных токенов */
  output_tokens?: number

  /** Cache read input tokens count / Количество входных токенов, прочитанных из кэша */
  cache_read_input_tokens?: number

  /** Cache creation input tokens count / Количество входных токенов, записанных в кэш */
  cache_creation_input_tokens?: number
}

/**
 * JSON result envelope returned by `claude --output-format json` or `result` stream events /
 * JSON-конверт результата от `claude --output-format json` или события `result` в потоке
 */
export type AiClaudeCliResultPayload = {
  /** Event type (`'result'`) / Тип события (`'result'`) */
  type?: string

  /** Result subtype (e.g. `'success'`, `'error_during_execution'`, `'error_max_turns'`) / Подтип результата (например, `'success'`, `'error_during_execution'`, `'error_max_turns'`) */
  subtype?: string

  /** Whether the execution ended with an error / Завершилось ли выполнение с ошибкой */
  is_error?: boolean

  /** Generated response text or error message / Сгенерированный текст ответа или сообщение об ошибке */
  result?: string

  /** Session identifier / Идентификатор сессии */
  session_id?: string

  /** Token usage metrics / Метрики использования токенов */
  usage?: AiClaudeCliUsage
}

/**
 * Incremental content delta payload nested inside Claude `stream_event` /
 * Полезная нагрузка инкрементального фрагмента внутри события `stream_event` Claude
 */
export type AiClaudeCliStreamDelta = {
  /** Delta kind (e.g. `'text_delta'`) / Тип фрагмента (например, `'text_delta'`) */
  type?: string

  /** Incremental text chunk / Инкрементальный фрагмент текста */
  text?: string
}

/**
 * Nested Anthropic SSE event payload inside Claude `stream_event` /
 * Вложенное событие Anthropic SSE внутри `stream_event` Claude
 */
export type AiClaudeCliStreamInnerEvent = {
  /** Inner SSE event type (e.g. `'content_block_delta'`) / Тип внутреннего события SSE (например, `'content_block_delta'`) */
  type?: string

  /** Incremental delta payload / Данные инкрементального фрагмента */
  delta?: AiClaudeCliStreamDelta
}

/**
 * Single NDJSON event emitted by `claude --output-format stream-json --verbose --include-partial-messages` /
 * Отдельное событие NDJSON, передаваемое `claude --output-format stream-json --verbose --include-partial-messages`
 */
export type AiClaudeCliStreamEvent = {
  /** Event type (`'system'`, `'stream_event'`, `'assistant'`, `'user'`, `'result'`) / Тип события (`'system'`, `'stream_event'`, `'assistant'`, `'user'`, `'result'`) */
  type?: string

  /** Event subtype (e.g. `'init'`, `'success'`) / Подтип события (например, `'init'`, `'success'`) */
  subtype?: string

  /** Session identifier / Идентификатор сессии */
  session_id?: string

  /** Whether a terminal `result` event indicates an error / Указывает ли итоговое событие `result` на ошибку */
  is_error?: boolean

  /** Final result text in terminal `result` events / Итоговый текст результата в событии `result` */
  result?: string

  /** Token usage metrics in terminal `result` events / Метрики токенов в итоговом событии `result` */
  usage?: AiClaudeCliUsage

  /** Nested Anthropic SSE event for `type === 'stream_event'` / Вложенное событие Anthropic SSE при `type === 'stream_event'` */
  event?: AiClaudeCliStreamInnerEvent
}
