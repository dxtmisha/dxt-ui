import type { AiCliDescriptor } from './aiCliTypes'

/**
 * Metadata descriptor for Qwen Code CLI (`qwen`) /
 * Дескриптор метаданных для Qwen Code CLI (`qwen`)
 */
export const AI_QWEN_CLI_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'qwen-cli',
  displayName: 'Qwen Code CLI',
  optionsKey: 'qwenCli',
  defaultCommand: 'qwen'
}

/** Raw token usage metrics returned by Qwen Code CLI / Сырые метрики использования токенов, возвращаемые Qwen Code CLI */
export type AiQwenCliUsage = {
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
 * JSON result envelope returned by `qwen --output-format json` or `result` stream events /
 * JSON-конверт результата от `qwen --output-format json` или события `result` в потоке
 */
export type AiQwenCliResultPayload = {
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
  usage?: AiQwenCliUsage
}

/**
 * Incremental content delta payload nested inside Qwen `stream_event` /
 * Полезная нагрузка инкрементального фрагмента внутри события `stream_event` Qwen
 */
export type AiQwenCliStreamDelta = {
  /** Delta kind (e.g. `'text_delta'`) / Тип фрагмента (например, `'text_delta'`) */
  type?: string

  /** Incremental text chunk / Инкрементальный фрагмент текста */
  text?: string
}

/**
 * Nested stream event payload inside Qwen `stream_event` /
 * Вложенное потоковое событие внутри `stream_event` Qwen
 */
export type AiQwenCliStreamInnerEvent = {
  /** Inner event type (e.g. `'content_block_delta'`) / Тип внутреннего события (например, `'content_block_delta'`) */
  type?: string

  /** Incremental delta payload / Данные инкрементального фрагмента */
  delta?: AiQwenCliStreamDelta
}

/**
 * Single NDJSON event emitted by `qwen --output-format stream-json --include-partial-messages` /
 * Отдельное событие NDJSON, передаваемое `qwen --output-format stream-json --include-partial-messages`
 */
export type AiQwenCliStreamEvent = {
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
  usage?: AiQwenCliUsage

  /** Nested stream event for `type === 'stream_event'` / Вложенное событие потока при `type === 'stream_event'` */
  event?: AiQwenCliStreamInnerEvent
}
