import type { AiCliDescriptor } from './aiCliTypes'

/**
 * Metadata descriptor for Google Antigravity CLI (`agy`) /
 * Дескриптор метаданных для Google Antigravity CLI (`agy`)
 */
export const AI_ANTIGRAVITY_CLI_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'antigravity-cli',
  displayName: 'Antigravity CLI',
  optionsKey: 'antigravity',
  defaultCommand: 'agy'
}

/** Raw token usage metrics returned by Antigravity CLI / Сырые метрики использования токенов, возвращаемые Antigravity CLI */
export type AiAntigravityCliUsage = {
  /** Input tokens count / Количество входных токенов */
  input_tokens?: number

  /** Output tokens count / Количество выходных токенов */
  output_tokens?: number

  /** Reasoning/thinking tokens count / Количество токенов рассуждения */
  thinking_tokens?: number

  /** Cache read tokens count / Количество токенов, прочитанных из кэша */
  cache_read_tokens?: number

  /** Total tokens count / Общее количество токенов */
  total_tokens?: number
}

/**
 * JSON result envelope returned by `agy --output-format json` or `result` stream events /
 * JSON-конверт результата от `agy --output-format json` или события `result` в потоке
 */
export type AiAntigravityCliResultPayload = {
  /** Session conversation identifier / Идентификатор диалога сессии */
  conversation_id?: string

  /** Execution status string (e.g. `'SUCCESS'`) / Строка статуса выполнения (например, `'SUCCESS'`) */
  status?: string

  /** Generated response text / Сгенерированный текст ответа */
  response?: string

  /** Token usage metrics / Метрики использования токенов */
  usage?: AiAntigravityCliUsage
}

/**
 * Single NDJSON event emitted by `agy --output-format stream-json` /
 * Отдельное событие NDJSON, передаваемое `agy --output-format stream-json`
 */
export type AiAntigravityCliStreamEvent = {
  /** Event kind (`'init'`, `'step_update'`, `'result'`) / Тип события (`'init'`, `'step_update'`, `'result'`) */
  event?: string

  /** Session conversation identifier / Идентификатор диалога сессии */
  conversation_id?: string

  /** Incremental step update payload / Данные пошагового обновления */
  step_update?: {
    /** Step category (e.g. `'agent_response'`) / Категория шага (например, `'agent_response'`) */
    step_type?: string

    /** Incremental text chunk / Инкрементальный фрагмент текста */
    text_delta?: string
  }

  /** Terminal result payload / Итоговые данные результата */
  result?: AiAntigravityCliResultPayload
}
