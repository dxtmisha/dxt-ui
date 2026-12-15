import type {
  CallSettings,
  FinishReason,
  FlexibleSchema,
  generateText,
  JSONSchema7,
  LanguageModel,
  LanguageModelUsage,
  ModelMessage,
  OutputInterface,
  StopCondition,
  ToolChoice,
  ToolSet,
  TypedToolCall,
  TypedToolResult
} from 'ai'

/** AI file item representing a base64 encoded file or URL with MIME type / Элемент файла AI, представляющий base64-кодированный файл или URL с MIME-типом */
export type AiFileItem = {
  /** File MIME type / MIME-тип файла */
  mime: string

  /** Optional file name / Опциональное имя файла */
  filename?: string

  /** Base64 encoded file string / Строка файла в кодировке base64 */
  base64?: string

  /** File URL / URL файла */
  url?: string
}

/** List of AI file items / Список элементов файлов AI */
export type AiFileList = AiFileItem[]

/** AI image item representing a base64 encoded image or URL with MIME type / Элемент изображения AI, представляющий base64-кодированное изображение или URL с MIME-типом */
export type AiImageItem = {
  /** Image MIME type / MIME-тип изображения */
  mime: string

  /** Optional image file name / Опциональное имя файла изображения */
  filename?: string

  /** Base64 encoded image string / Строка изображения в кодировке base64 */
  base64?: string

  /** Image URL / URL изображения */
  url?: string
}

/** List of AI image items / Список элементов изображений AI */
export type AiImageList = AiImageItem[]

/** Options for compressing accumulated AI images / Опции сжатия накопленных изображений AI */
export type AiImageCompressOptions = {
  /** Maximum width or height in pixels (defaults to 1280) / Максимальная ширина или высота в пикселях (по умолчанию 1280) */
  maxSize?: number

  /** Target output MIME type (e.g. 'image/jpeg', 'image/webp') / Целевой MIME-тип (например, 'image/jpeg', 'image/webp') */
  mime?: string
}

/** Default maximum image dimension in pixels for compression / Максимальный размер стороны изображения по умолчанию в пикселях для сжатия */
export const AI_IMAGE_COMPRESS_MAX_SIZE = 1280

/** Default maximum tool-calling loop step count when tools are registered without explicit `stopWhen` / Максимальное количество шагов цикла вызова инструментов по умолчанию, если `stopWhen` не задан явно */
export const AI_DEFAULT_TOOL_MAX_STEPS = 5

/** Log level for `AiLogger` / Уровень логирования для `AiLogger` */
export type AiLogLevel = 'log' | 'error'

/** Custom logger handler function / Пользовательская функция-обработчик логирования */
export type AiLoggerHandler = (
  level: AiLogLevel,
  message: string,
  ...args: unknown[]
) => void

/**
 * Logger configuration: `true` (default console), `false` (disabled), or custom handler function /
 * Конфигурация логгера: `true` (консоль по умолчанию), `false` (отключено) или пользовательская функция-обработчик
 */
export type AiLoggerOption = boolean | AiLoggerHandler

/**
 * Stop condition for multi-step tool calling: step count integer, single `StopCondition`, or array of `StopCondition`s /
 * Условие остановки многошагового вызова инструментов: число шагов, одиночный `StopCondition` или массив `StopCondition`
 */
export type AiStopWhen = number | StopCondition<ToolSet> | ReadonlyArray<StopCondition<ToolSet>>

/**
 * Resolved Vercel AI SDK tool execution parameters produced by `AiTools.toCallParams()` /
 * Итоговые параметры вызова инструментов Vercel AI SDK, формируемые методом `AiTools.toCallParams()`
 */
export type AiToolCallParams = {
  /** Registered tools available to the language model / Зарегистрированные инструменты, доступные языковой модели */
  tools?: ToolSet

  /** Tool selection strategy (`'auto'`, `'none'`, `'required'`, or specific tool) / Стратегия выбора инструмента (`'auto'`, `'none'`, `'required'` или конкретный инструмент) */
  toolChoice?: ToolChoice<ToolSet>

  /** Stop condition(s) controlling multi-step tool execution loop / Условие(я) остановки многошагового цикла вызова инструментов */
  stopWhen?: StopCondition<ToolSet> | Array<StopCondition<ToolSet>>
}

/**
 * Deeply readonly-compatible variant of `JSONSchema7` allowing `as const` JSON Schema literals /
 * Глубоко readonly-совместимый вариант `JSONSchema7` для поддержки литералов JSON Schema с `as const`
 */
export type AiJsonSchema = JSONSchema7 | {
  readonly [K in keyof JSONSchema7]: JSONSchema7[K] extends Array<infer TItem> | undefined
    ? ReadonlyArray<TItem> | undefined
    : JSONSchema7[K] extends Record<string, unknown> | undefined
      ? Readonly<Record<string, unknown>> | undefined
      : JSONSchema7[K]
}

/**
 * Input schema accepted for structured object generation (Zod, Standard Schema, AI SDK `Schema`, or `JSONSchema7`) /
 * Входная схема для генерации структурированного объекта (Zod, Standard Schema, `Schema` AI SDK или `JSONSchema7`)
 */
export type AiSchemaInput<TOutput = unknown> = FlexibleSchema<TOutput> | AiJsonSchema

/**
 * Structured schema configuration with optional name and description metadata /
 * Конфигурация схемы структурированного вывода с опциональными именем и описанием
 */
export type AiSchemaOptions<TOutput = unknown> = {
  /** Target validation or JSON schema / Целевая схема валидации или JSON-схема */
  schema: AiSchemaInput<TOutput>

  /** Optional output schema name for provider guidance / Опциональное имя схемы для подсказки провайдеру */
  name?: string

  /** Optional output schema description for provider guidance / Опциональное описание схемы для подсказки провайдеру */
  description?: string
}

/**
 * Schema argument accepted by structured generation methods (`Ai.generateObject` and `Ai.generateObjectResult`) /
 * Аргумент схемы для методов структурированной генерации (`Ai.generateObject` и `Ai.generateObjectResult`)
 */
export type AiObjectSchema<TOutput = unknown> = AiSchemaInput<TOutput> | AiSchemaOptions<TOutput>

/**
 * Standard Vercel AI SDK generation options with `providerOptions` /
 * Стандартные опции генерации Vercel AI SDK с поддержкой `providerOptions`
 */
export type AiCallOptions = Omit<CallSettings, 'headers'>
  & Pick<Parameters<typeof generateText>[0], 'providerOptions'>

/**
 * Custom retry predicate determining whether a failed generation attempt should be retried /
 * Пользовательский предикат, определяющий, следует ли повторять запрос после ошибки
 */
export type AiShouldRetry = (error: unknown, attempt: number) => boolean

/**
 * Aggregated cumulative token usage across multiple generation requests /
 * Накопленная суммарная статистика расхода токенов за несколько запросов генерации
 */
export type AiTotalUsage = {
  /** Cumulative input tokens / Суммарное количество входных токенов */
  inputTokens: number

  /** Cumulative output tokens / Суммарное количество выходных токенов */
  outputTokens: number

  /** Cumulative total tokens / Общее суммарное количество токенов */
  totalTokens: number

  /** Number of requests that reported usage / Количество запросов, вернувших статистику токенов */
  requests: number
}

/**
 * Typed streaming event emitted by `AiRunner.generateFullStream()`, `Ai.generateFullStream()`, and `AiChat.sendFullStream()` /
 * Типизированное событие потока из `AiRunner.generateFullStream()`, `Ai.generateFullStream()` и `AiChat.sendFullStream()`
 */
export type AiStreamEvent =
  | {
    /** Text delta event / Событие текстового фрагмента */
    type: 'text'

    /** Text chunk / Текстовый фрагмент */
    text: string
  }
  | {
    /** Reasoning / thinking delta event / Событие фрагмента рассуждений (thinking) */
    type: 'reasoning'

    /** Reasoning text chunk / Фрагмент текста рассуждений */
    text: string
  }
  | {
    /** Tool call event / Событие вызова инструмента */
    type: 'tool-call'

    /** Executed tool call metadata / Метаданные вызова инструмента */
    toolCall: TypedToolCall<ToolSet>
  }
  | {
    /** Tool result event / Событие результата инструмента */
    type: 'tool-result'

    /** Tool execution result metadata / Метаданные результата выполнения инструмента */
    toolResult: TypedToolResult<ToolSet>
  }
  | {
    /** Stream completion event with final generation result / Событие завершения потока с итоговым результатом */
    type: 'finish'

    /** Final generation result / Итоговый результат генерации */
    result: AiGenerateResult<undefined>
  }
  | {
    /** Stream error event / Событие ошибки потока */
    type: 'error'

    /** Captured error value / Перехваченная ошибка */
    error: unknown
  }

/**
 * Metadata attached to a stored conversation message entry /
 * Метаданные, прикреплённые к записи сообщения в истории диалога
 */
export type AiMessageMeta = {
  /** Optional unique message identifier (auto-generated if omitted) / Опциональный уникальный идентификатор сообщения (генерируется автоматически, если не указан) */
  id?: string

  /** Optional creation timestamp in milliseconds (defaults to `Date.now()`) / Опциональная метка времени создания в мс (по умолчанию `Date.now()`) */
  createdAt?: number

  /** Optional token usage recorded for this message / Опциональный расход токенов для этого сообщения */
  usage?: LanguageModelUsage

  /** Optional model identifier that produced this message / Опциональный идентификатор модели, создавшей сообщение */
  model?: string
}

/**
 * Stored conversation message entry combining `ModelMessage` with serializable metadata /
 * Запись сообщения диалога, объединяющая `ModelMessage` с сериализуемыми метаданными
 */
export type AiMessageEntry = {
  /** Unique message identifier / Уникальный идентификатор сообщения */
  id: string

  /** Creation timestamp in milliseconds / Метка времени создания в миллисекундах */
  createdAt: number

  /** Vercel AI SDK model message payload / Сообщение модели Vercel AI SDK */
  message: ModelMessage

  /** Optional token usage recorded for this message / Опциональный расход токенов для этого сообщения */
  usage?: LanguageModelUsage

  /** Optional model identifier that produced this message / Опциональный идентификатор модели, создавшей сообщение */
  model?: string
}

/**
 * Serializable snapshot of `AiMessages` history /
 * Сериализуемый снимок истории сообщений `AiMessages`
 */
export type AiMessagesSnapshot = {
  /** Stored message entries with metadata / Сохранённые записи сообщений с метаданными */
  messages: AiMessageEntry[]

  /** Optional sliding-window message limit / Опциональный лимит количества сообщений */
  maxMessages?: number

  /** Whether trimming drops leading non-user messages / Удалять ли начальные сообщения не от пользователя при обрезке */
  trimToUserStart?: boolean
}

/**
 * Serializable snapshot of an `AiChat` session for persistence (`localStorage`, Redis, database) /
 * Сериализуемый снимок сессии `AiChat` для сохранения (`localStorage`, Redis, БД)
 */
export type AiChatSnapshot = {
  /** Snapshot format version / Версия формата снимка */
  version: 1

  /** Optional system prompt text / Опциональный текст системного prompt */
  system?: string

  /** Stored message entries with metadata / Сохранённые записи сообщений с метаданными */
  messages: AiMessageEntry[]

  /** Optional sliding-window message limit / Опциональный лимит количества сообщений */
  maxMessages?: number

  /** Whether trimming drops leading non-user messages / Удалять ли начальные сообщения не от пользователя при обрезке */
  trimToUserStart?: boolean

  /** Optional cumulative token usage for the session / Опциональная суммарная статистика токенов за сессию */
  totalUsage?: AiTotalUsage
}

/** Lifecycle status of an `AiChat` session / Статус жизненного цикла чат-сессии `AiChat` */
export type AiChatStatus = 'idle' | 'loading' | 'streaming' | 'error'

/**
 * Concurrency policy controlling overlapping `send*()`, `regenerate*()`, and `editMessage*()` calls in `AiChat` /
 * Политика конкурентности для одновременных вызовов `send*()`, `regenerate*()` и `editMessage*()` в `AiChat`
 */
export type AiChatConcurrency = 'reject' | 'abort-previous' | 'queue' | 'allow'

/**
 * Lifecycle callback hooks for headless `AiChat` state observation without UI framework coupling /
 * Хуки жизненного цикла для наблюдения за состоянием `AiChat` без привязки к UI-фреймворку
 */
export type AiChatCallbacks = {
  /** Invoked whenever conversation messages change (including optimistic user messages, commits, edits, and resets) / Вызывается при любом изменении сообщений диалога */
  onMessagesChange?: (messages: ModelMessage[], entries: AiMessageEntry[]) => void

  /** Invoked whenever chat lifecycle status changes (`'idle'`, `'loading'`, `'streaming'`, `'error'`) / Вызывается при изменении статуса чата */
  onStatusChange?: (status: AiChatStatus) => void

  /** Invoked when a tool call is emitted / Вызывается при вызове инструмента */
  onToolCall?: (toolCall: TypedToolCall<ToolSet>) => void

  /** Invoked when a tool result is received / Вызывается при получении результата инструмента */
  onToolResult?: (toolResult: TypedToolResult<ToolSet>) => void

  /** Invoked when a generation or stream completes / Вызывается при завершении генерации или потока */
  onFinish?: (result: AiGenerateResult<unknown>) => void

  /** Invoked when a generation or stream encounters an error / Вызывается при ошибке генерации или потока */
  onError?: (error: unknown) => void
}

/**
 * Payload sent to a custom HTTP/SSE backend proxy endpoint by `AiEndpoint` /
 * Полезная нагрузка, отправляемая на собственный HTTP/SSE endpoint через `AiEndpoint`
 */
export type AiEndpointRequestPayload = {
  /** Requested model identifier / Идентификатор запрашиваемой модели */
  model: string

  /** Whether streaming SSE response is requested / Запрошен ли потоковый SSE-ответ */
  stream: boolean

  /** Serialized prompt messages in Vercel AI SDK v4 format / Сериализованные сообщения prompt в формате Vercel AI SDK v4 */
  prompt: unknown[]

  /** Optional generation settings forwarded from call options / Опциональные настройки генерации */
  options?: Record<string, unknown>
}

/**
 * Normalized JSON response payload parsed from a custom HTTP backend endpoint /
 * Нормализованный JSON-ответ от собственного HTTP-бэкенда
 */
export type AiEndpointResponsePayload = {
  /** Assistant response text / Текст ответа ассистента */
  text: string

  /** Optional reasoning text / Опциональный текст рассуждений */
  reasoning?: string

  /** Optional finish reason / Опциональная причина завершения */
  finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other'

  /** Optional token usage counts / Опциональные счётчики токенов */
  usage?: {
    /** Input token count / Входные токены */
    inputTokens?: number

    /** Output token count / Выходные токены */
    outputTokens?: number

    /** Total token count / Всего токенов */
    totalTokens?: number
  }
}

/**
 * Normalized streaming chunk parsed from a custom SSE backend endpoint /
 * Нормализованный потоковый фрагмент от собственного SSE-бэкенда
 */
export type AiEndpointStreamChunk =
  | {
    /** Text delta chunk / Текстовый фрагмент */
    type: 'text'

    /** Text delta / Фрагмент текста */
    text: string
  }
  | {
    /** Reasoning delta chunk / Фрагмент рассуждений */
    type: 'reasoning'

    /** Reasoning delta / Фрагмент текста рассуждений */
    text: string
  }
  | {
    /** Stream finish chunk / Фрагмент завершения потока */
    type: 'finish'

    /** Optional finish reason / Опциональная причина завершения */
    finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other'

    /** Optional token usage / Опциональный расход токенов */
    usage?: AiEndpointResponsePayload['usage']
  }
  | {
    /** Stream error chunk / Фрагмент ошибки потока */
    type: 'error'

    /** Error object or message / Объект или сообщение об ошибке */
    error: unknown
  }

/**
 * Configuration options for the browser-safe HTTP/SSE backend proxy provider (`aiProviderEndpoint` / `AiEndpoint`) /
 * Параметры конфигурации для безопасного HTTP/SSE-прокси провайдера (`aiProviderEndpoint` / `AiEndpoint`)
 */
export type AiEndpointOptions = {
  /** Backend endpoint URL (falls back to `AiConfigOptions.baseURL`) / URL бэкенд-эндпоинта (по умолчанию берётся из `AiConfigOptions.baseURL`) */
  endpoint?: string

  /** HTTP method (defaults to `'POST'`) / HTTP-метод (по умолчанию `'POST'`) */
  method?: string

  /** Fetch credentials mode (e.g. `'include'` for session cookies) / Режим передачи credentials в fetch (например, `'include'` для cookie) */
  credentials?: RequestCredentials

  /** Additional HTTP headers merged with `AiConfigOptions.headers` / Дополнительные HTTP-заголовки */
  headers?: Record<string, string>

  /** Custom fetch implementation (useful for SSR or unit tests) / Пользовательская реализация `fetch` */
  fetch?: typeof fetch

  /** Custom request body builder / Пользовательский построитель тела запроса */
  buildBody?: (payload: AiEndpointRequestPayload) => unknown

  /** Custom non-streaming JSON response parser / Пользовательский парсер JSON-ответа */
  parseResponse?: (data: unknown) => AiEndpointResponsePayload

  /** Custom SSE event data parser / Пользовательский парсер SSE-событий */
  parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined
}

/**
 * Configuration options for `AiConfig` and provider initialization /
 * Параметры конфигурации для `AiConfig` и инициализации провайдера
 */
export type AiConfigOptions = {
  /** Optional unique identifier for provider instance caching / Опциональный уникальный идентификатор для кэширования экземпляра провайдера */
  id?: string

  /** Provider name registered in `AiProviders` / Имя провайдера, зарегистрированного в `AiProviders` */
  provider?: string

  /** Provider API key / API-ключ провайдера */
  key?: string

  /** Model identifier / Идентификатор модели */
  model?: string

  /** Custom provider API base URL / Пользовательский базовый URL API провайдера */
  baseURL?: string

  /** Custom HTTP headers for provider requests / Пользовательские HTTP-заголовки для запросов к провайдеру */
  headers?: Record<string, string>

  /** Image compression options or toggle (`true` for defaults, `false` to disable) / Опции или переключатель сжатия изображений (`true` для настроек по умолчанию, `false` для отключения) */
  compress?: AiImageCompressOptions | boolean

  /** Maximum number of retry attempts on generation failure (defaults to 0) / Максимальное количество повторных попыток при ошибке генерации (по умолчанию 0) */
  maxRetries?: number

  /** Optional request timeout in milliseconds / Опциональный таймаут запроса в миллисекундах */
  timeoutMs?: number

  /** Optional custom predicate determining whether a failed attempt should be retried / Опциональный предикат, определяющий необходимость повторной попытки */
  shouldRetry?: AiShouldRetry

  /** Logger toggle or custom handler (`true` by default, `false` to disable) / Переключатель логгера или пользовательский обработчик (`true` по умолчанию, `false` для отключения) */
  logger?: AiLoggerOption

  /** Additional provider and generation options / Дополнительные опции провайдера и генерации */
  options?: AiCallOptions
}

/**
 * Configuration options for `AiBase` and `Ai` clients including optional initial tool settings /
 * Параметры конфигурации для клиентов `AiBase` и `Ai`, включая опциональные настройки инструментов
 */
export type AiBaseConfigOptions = AiConfigOptions & {
  /** Initial registered tools available to the model / Начальный набор инструментов, доступных модели */
  tools?: ToolSet

  /** Initial tool selection strategy / Начальная стратегия выбора инструмента */
  toolChoice?: ToolChoice<ToolSet>

  /** Initial multi-step tool loop stop condition or step count / Начальное условие остановки или лимит шагов цикла инструментов */
  stopWhen?: AiStopWhen
}

/** Standard provider SDK initialization settings extracted from `AiConfigOptions` / Стандартные настройки инициализации SDK провайдера из `AiConfigOptions` */
export type AiProviderSettings = {
  /** Provider API key / API-ключ провайдера */
  apiKey?: string

  /** Custom provider API base URL / Пользовательский базовый URL API провайдера */
  baseURL?: string

  /** Custom HTTP headers for provider requests / Пользовательские HTTP-заголовки для запросов к провайдеру */
  headers?: Record<string, string>
}

/**
 * Callable Vercel AI SDK provider factory returning a `LanguageModel` for a model identifier /
 * Вызываемая фабрика провайдера Vercel AI SDK, возвращающая `LanguageModel` по идентификатору модели
 */
export type AiProviderFactory = (modelId: string) => LanguageModel

/**
 * Resolved provider client: either a provider factory or a concrete `LanguageModel` /
 * Инициализированный клиент провайдера: либо фабрика провайдера, либо готовая модель `LanguageModel`
 */
export type AiProviderClient = AiProviderFactory | LanguageModel

/**
 * Lazy wrapper function that dynamically imports and creates a Vercel AI SDK provider factory or `LanguageModel` /
 * Ленивая функция-обёртка, динамически импортирующая и создающая фабрику провайдера Vercel AI SDK или `LanguageModel`
 */
export type AiProviderWrapper<
  TResult = AiProviderClient,
  TOptions extends AiConfigOptions = AiConfigOptions
> = (options?: TOptions) => Promise<TResult> | TResult

/**
 * Record of registered provider wrapper functions keyed by provider name /
 * Словарь зарегистрированных функций-обёрток провайдеров по имени провайдера
 */
export type AiProviderMap = Record<string, AiProviderWrapper>

/** Generation execution outcome status / Статус результата выполнения генерации */
export type AiGenerateStatus = 'success' | 'error' | 'aborted' | 'no-model'

/**
 * Execution options for `AiRunner.generate()` /
 * Параметры выполнения для `AiRunner.generate()`
 */
export type AiRunnerGenerateOptions<TOutput = undefined> = {
  /** Optional system prompt / Опциональный системный prompt */
  system?: string

  /** Optional tool execution parameters (`tools`, `toolChoice`, `stopWhen`) / Опциональные параметры инструментов (`tools`, `toolChoice`, `stopWhen`) */
  tools?: AiToolCallParams

  /** Optional structured output specification (e.g. `Output.object`) / Опциональная спецификация структурированного вывода (например, `Output.object`) */
  output?: OutputInterface<TOutput>

  /** Optional abort signal cancelling generation and retries / Опциональный сигнал отмены генерации и повторов */
  abortSignal?: AbortSignal

  /** Whether to terminate the process on unrecoverable failure / Завершать ли процесс при неустранимой ошибке */
  exitOnError?: boolean

  /** Optional async hook executed once before the first request attempt (e.g. image compression) / Опциональный асинхронный хук, выполняемый один раз перед первой попыткой запроса (например, сжатие изображений) */
  onBeforeRequest?: () => Promise<void>
}

/**
 * Structured result returned by `AiRunner.generate()`, `Ai.generateResult()`, `Ai.generateObjectResult()`,
 * `AiChat.sendResult()`, `AiChat.regenerateResult()`, and `AiBase.getLastResult()` /
 * Структурированный результат методов `AiRunner.generate()`, `Ai.generateResult()`, `Ai.generateObjectResult()`,
 * `AiChat.sendResult()`, `AiChat.regenerateResult()` и `AiBase.getLastResult()`
 */
export type AiGenerateResult<TOutput = undefined> = {
  /** Execution outcome status / Статус результата выполнения */
  status: AiGenerateStatus

  /** Whether generation completed successfully (`status === 'success'`) / Завершилась ли генерация успешно (`status === 'success'`) */
  completed: boolean

  /** Generated response text (empty string if aborted or failed) / Сгенерированный текст ответа (пустая строка при отмене или ошибке) */
  text: string

  /** Parsed structured output when schema generation succeeds / Сгенерированный структурированный объект при успешной генерации по схеме */
  output?: TOutput

  /** Unified reason why model generation finished / Причина завершения генерации модели */
  finishReason?: FinishReason

  /** Aggregated token usage statistics across all steps / Суммарная статистика расхода токенов по всем шагам */
  usage?: LanguageModelUsage

  /** Tool calls executed across all steps, when present / Вызовы инструментов по всем шагам, если выполнялись */
  toolCalls?: Array<TypedToolCall<ToolSet>>

  /** Tool execution results across all steps, when present / Результаты выполнения инструментов по всем шагам, если выполнялись */
  toolResults?: Array<TypedToolResult<ToolSet>>

  /** Response messages generated across all steps (including tool call and tool result steps), when present / Сообщения ответа по всем шагам (включая шаги инструментов), если присутствуют */
  responseMessages?: ModelMessage[]

  /** Captured error or abort reason when generation did not succeed / Перехваченная ошибка или причина отмены при неуспешной генерации */
  error?: unknown
}

/**
 * Execution options for `AiRunner.generateStream()` /
 * Параметры выполнения для `AiRunner.generateStream()`
 */
export type AiRunnerStreamOptions = {
  /** Optional system prompt / Опциональный системный prompt */
  system?: string

  /** Optional tool execution parameters (`tools`, `toolChoice`, `stopWhen`) / Опциональные параметры инструментов (`tools`, `toolChoice`, `stopWhen`) */
  tools?: AiToolCallParams

  /** Optional abort signal cancelling streaming / Опциональный сигнал отмены потоковой генерации */
  abortSignal?: AbortSignal

  /** Optional async hook executed before starting the stream (e.g. image compression) / Опциональный асинхронный хук, выполняемый перед запуском потока (например, сжатие изображений) */
  onBeforeRequest?: () => Promise<void>

  /** Optional callback invoked once the stream begins / Опциональный колбэк, вызываемый при старте потока */
  onStart?: () => void

  /** Optional callback invoked when the stream emits an error / Опциональный колбэк, вызываемый при ошибке потока */
  onError?: (error: unknown) => void
}

/**
 * Configuration options for `AiChat` multi-turn client /
 * Параметры конфигурации для многоходового чат-клиента `AiChat`
 */
export type AiChatConfigOptions = AiBaseConfigOptions & {
  /** Initial conversation message history / Начальная история сообщений диалога */
  messages?: ModelMessage[]

  /** Optional maximum number of stored messages in sliding history window / Опциональное максимальное количество хранимых сообщений в скользящем окне истории */
  maxMessages?: number

  /** Whether history trimming drops leading non-user messages so history starts with a `'user'` turn / Удалять ли начальные сообщения не от пользователя при обрезке истории */
  trimToUserStart?: boolean

  /** Concurrency policy for overlapping requests (`'reject'`, `'abort-previous'`, `'queue'`, or `'allow'`; defaults to `'reject'`) / Политика конкурентности для одновременных запросов (по умолчанию `'reject'`) */
  concurrency?: AiChatConcurrency

  /** Whether partial streamed text should be committed to history when aborted (defaults to `false`) / Сохранять ли частичный текст потока в историю при отмене (по умолчанию `false`) */
  commitPartialOnAbort?: boolean

  /** Optional lifecycle event callbacks / Опциональные колбэки жизненного цикла чата */
  callbacks?: AiChatCallbacks
}
