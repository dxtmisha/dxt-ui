import type { AiClaudeCliUsage } from './aiClaudeCliTypes'

/**
 * Configuration options for `@anthropic-ai/claude-agent-sdk` (`AiClaudeAgent` / `aiProviderClaudeAgent`) /
 * Параметры конфигурации для `@anthropic-ai/claude-agent-sdk` (`AiClaudeAgent` / `aiProviderClaudeAgent`)
 */
export type AiClaudeAgentOptions = {
  /** Anthropic API key forwarded to `env.ANTHROPIC_API_KEY` / API-ключ Anthropic, передаваемый в `env.ANTHROPIC_API_KEY` */
  apiKey?: string

  /** Working directory for agent execution / Рабочая директория для выполнения агента */
  cwd?: string

  /** Additional environment variables merged with `process.env` / Дополнительные переменные окружения, объединяемые с `process.env` */
  env?: Record<string, string | undefined>

  /** Permission mode (e.g. `'default'`, `'acceptEdits'`, `'bypassPermissions'`) / Режим разрешений (например, `'default'`, `'acceptEdits'`, `'bypassPermissions'`) */
  permissionMode?: string

  /** Whether to allow bypassing permission prompts / Разрешить ли пропуск запросов подтверждения */
  allowDangerouslySkipPermissions?: boolean

  /** Whether to include partial streaming message events / Включать ли частичные потоковые события сообщений */
  includePartialMessages?: boolean

  /** Maximum number of agentic turns / Максимальное количество агентных шагов */
  maxTurns?: number

  /** Allowed tool names / Разрешённые имена инструментов */
  allowedTools?: string[]

  /** Disallowed tool names / Запрещённые имена инструментов */
  disallowedTools?: string[]

  /** Additional SDK query options / Дополнительные опции запроса SDK */
  [key: string]: unknown
}

/**
 * Minimal structural shape of a message yielded by `@anthropic-ai/claude-agent-sdk` `query()` /
 * Минимальная структура сообщения, возвращаемого `query()` из `@anthropic-ai/claude-agent-sdk`
 */
export type AiClaudeAgentMessage = {
  /** Message type (`'system'`, `'stream_event'`, `'assistant'`, `'user'`, `'result'`) / Тип сообщения (`'system'`, `'stream_event'`, `'assistant'`, `'user'`, `'result'`) */
  type?: string

  /** Message subtype (e.g. `'init'`, `'success'`, `'error_during_execution'`) / Подтип сообщения (например, `'init'`, `'success'`, `'error_during_execution'`) */
  subtype?: string

  /** Session identifier / Идентификатор сессии */
  session_id?: string

  /** Whether a `result` message indicates an error / Указывает ли сообщение `result` на ошибку */
  is_error?: boolean

  /** Final text result in `result` messages / Итоговый текстовый результат в сообщениях `result` */
  result?: string

  /** Error messages list in `result` error messages / Список сообщений об ошибках в ошибочном `result` */
  errors?: string[]

  /** Token usage metrics in `result` messages / Метрики использования токенов в сообщениях `result` */
  usage?: AiClaudeCliUsage

  /** Nested Anthropic SSE event for `type === 'stream_event'` / Вложенное событие Anthropic SSE при `type === 'stream_event'` */
  event?: {
    /** Inner event type / Тип внутреннего события */
    type?: string

    /** Incremental delta payload / Данные инкрементального фрагмента */
    delta?: {
      /** Delta type / Тип фрагмента */
      type?: string

      /** Text delta chunk / Фрагмент текста */
      text?: string
    }
  }
}

/**
 * Function signature for `query()` imported from `@anthropic-ai/claude-agent-sdk` /
 * Сигнатура функции `query()`, импортируемой из `@anthropic-ai/claude-agent-sdk`
 */
export type AiClaudeAgentQueryFn = (params: {
  /** Prompt text / Текст prompt */
  prompt: string

  /** SDK query options / Опции запроса SDK */
  options?: Record<string, unknown>
}) => AsyncIterable<AiClaudeAgentMessage>
