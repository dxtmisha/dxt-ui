import type { AiCliDescriptor } from './aiCliTypes'

/**
 * Metadata descriptor for Cursor Agent CLI (`agent`) /
 * Дескриптор метаданных для Cursor Agent CLI (`agent`)
 */
export const AI_CURSOR_CLI_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'cursor-cli',
  displayName: 'Cursor Agent CLI',
  optionsKey: 'cursorCli',
  defaultCommand: 'agent'
}

/** Raw token usage metrics returned by Cursor Agent CLI / Сырые метрики использования токенов, возвращаемые Cursor Agent CLI */
export type AiCursorCliUsage = {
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
 * JSON result envelope returned by `agent --output-format json` or `result` stream events /
 * JSON-конверт результата от `agent --output-format json` или события `result` в потоке
 */
export type AiCursorCliResultPayload = {
  /** Event type (`'result'`) / Тип события (`'result'`) */
  type?: string

  /** Result subtype (e.g. `'success'`, `'error'`) / Подтип результата (например, `'success'`, `'error'`) */
  subtype?: string

  /** Whether the execution ended with an error / Завершилось ли выполнение с ошибкой */
  is_error?: boolean

  /** Generated response text or error message / Сгенерированный текст ответа или сообщение об ошибке */
  result?: string

  /** Session identifier / Идентификатор сессии */
  session_id?: string

  /** Token usage metrics / Метрики использования токенов */
  usage?: AiCursorCliUsage
}

/**
 * Content block inside Cursor `assistant` stream messages /
 * Блок содержимого внутри потокового сообщения `assistant` Cursor
 */
export type AiCursorCliMessageContentPart = {
  /** Content part type (e.g. `'text'`) / Тип части содержимого (например, `'text'`) */
  type?: string

  /** Text content / Текстовое содержимое */
  text?: string
}

/**
 * Assistant message payload inside Cursor `assistant` stream events /
 * Полезная нагрузка сообщения ассистента в потоковых событиях `assistant` Cursor
 */
export type AiCursorCliAssistantMessage = {
  /** Message role (`'assistant'`) / Роль сообщения (`'assistant'`) */
  role?: string

  /** Content parts or string / Части содержимого или строка */
  content?: AiCursorCliMessageContentPart[] | string
}

/**
 * Incremental content delta payload nested inside Cursor `stream_event` /
 * Полезная нагрузка инкрементального фрагмента внутри события `stream_event` Cursor
 */
export type AiCursorCliStreamDelta = {
  /** Delta kind (e.g. `'text_delta'`) / Тип фрагмента (например, `'text_delta'`) */
  type?: string

  /** Incremental text chunk / Инкрементальный фрагмент текста */
  text?: string
}

/**
 * Nested stream event payload inside Cursor `stream_event` /
 * Вложенное потоковое событие внутри `stream_event` Cursor
 */
export type AiCursorCliStreamInnerEvent = {
  /** Inner event type (e.g. `'content_block_delta'`) / Тип внутреннего события (например, `'content_block_delta'`) */
  type?: string

  /** Incremental delta payload / Данные инкрементального фрагмента */
  delta?: AiCursorCliStreamDelta
}

/**
 * Single NDJSON event emitted by `agent --output-format stream-json --stream-partial-output` /
 * Отдельное событие NDJSON, передаваемое `agent --output-format stream-json --stream-partial-output`
 */
export type AiCursorCliStreamEvent = {
  /** Event type (`'system'`, `'user'`, `'thinking'`, `'assistant'`, `'tool_call'`, `'stream_event'`, `'result'`) / Тип события (`'system'`, `'user'`, `'thinking'`, `'assistant'`, `'tool_call'`, `'stream_event'`, `'result'`) */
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
  usage?: AiCursorCliUsage

  /** Assistant message payload for `type === 'assistant'` / Данные сообщения ассистента при `type === 'assistant'` */
  message?: AiCursorCliAssistantMessage

  /** Nested stream event for `type === 'stream_event'` / Вложенное событие потока при `type === 'stream_event'` */
  event?: AiCursorCliStreamInnerEvent
}
