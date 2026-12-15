import type { AiCliDescriptor } from './aiCliTypes'

/**
 * Metadata descriptor for OpenAI Codex CLI (`codex`) /
 * Дескриптор метаданных для OpenAI Codex CLI (`codex`)
 */
export const AI_CODEX_CLI_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'codex-cli',
  displayName: 'OpenAI Codex CLI',
  optionsKey: 'codexCli',
  defaultCommand: 'codex'
}

/** Raw token usage metrics returned by OpenAI Codex CLI / Сырые метрики использования токенов, возвращаемые OpenAI Codex CLI */
export type AiCodexCliUsage = {
  /** Total input tokens count / Общее количество входных токенов */
  input_tokens?: number

  /** Cached input tokens count / Количество кэшированных входных токенов */
  cached_input_tokens?: number

  /** Output tokens count / Количество выходных токенов */
  output_tokens?: number
}

/**
 * Item payload inside Codex `item.started`, `item.updated`, or `item.completed` events /
 * Полезная нагрузка элемента внутри событий Codex `item.started`, `item.updated` или `item.completed`
 */
export type AiCodexCliItem = {
  /** Unique item identifier / Уникальный идентификатор элемента */
  id?: string

  /** Item kind (e.g. `'agent_message'`, `'reasoning'`, `'command_execution'`) / Тип элемента (например, `'agent_message'`, `'reasoning'`, `'command_execution'`) */
  type?: string

  /** Text content for message or reasoning items / Текстовое содержимое для сообщений или рассуждений */
  text?: string
}

/**
 * Error object nested inside Codex `turn.failed` events /
 * Объект ошибки внутри событий Codex `turn.failed`
 */
export type AiCodexCliTurnError = {
  /** Human-readable error message / Человекочитаемое сообщение об ошибке */
  message?: string
}

/**
 * Single NDJSON event emitted by `codex exec --json` /
 * Отдельное событие NDJSON, передаваемое `codex exec --json`
 */
export type AiCodexCliStreamEvent = {
  /** Event type (`'thread.started'`, `'turn.started'`, `'item.completed'`, `'turn.completed'`, `'turn.failed'`, `'error'`) / Тип события (`'thread.started'`, `'turn.started'`, `'item.completed'`, `'turn.completed'`, `'turn.failed'`, `'error'`) */
  type?: string

  /** Thread identifier in `thread.started` events / Идентификатор треда в событиях `thread.started` */
  thread_id?: string

  /** Item payload in `item.*` events / Данные элемента в событиях `item.*` */
  item?: AiCodexCliItem

  /** Token usage metrics in `turn.completed` events / Метрики токенов в событиях `turn.completed` */
  usage?: AiCodexCliUsage

  /** Error payload in `turn.failed` events / Данные ошибки в событиях `turn.failed` */
  error?: AiCodexCliTurnError

  /** Error message in top-level `error` events / Сообщение об ошибке в событиях `error` */
  message?: string
}
