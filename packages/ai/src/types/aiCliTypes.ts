import type { ChildProcess } from 'node:child_process'
import type { LanguageModel } from 'ai'

/** Vercel AI SDK v4 `LanguageModel` contract / Контракт `LanguageModel` версии v4 из Vercel AI SDK */
export type AiCliLanguageModel = Extract<LanguageModel, { specificationVersion: 'v4' }>

/** Supported HTTP(S) URL patterns forwarded directly without SDK pre-download / Шаблоны HTTP(S) URL, передаваемые напрямую без предварительного скачивания SDK */
export const AI_SUPPORTED_HTTP_URLS: AiCliLanguageModel['supportedUrls'] = {
  '*/*': [/^https?:\/\//i]
}

/** Call options passed to `doGenerate` and `doStream` / Параметры вызова, передаваемые в `doGenerate` и `doStream` */
export type AiCliCallOptions = Parameters<AiCliLanguageModel['doGenerate']>[0]

/** Standardized Vercel AI SDK v4 prompt message array / Стандартизированный массив сообщений prompt Vercel AI SDK v4 */
export type AiCliPromptMessages = AiCliCallOptions['prompt']

/** Single message item from `AiCliPromptMessages` / Отдельный элемент сообщения из `AiCliPromptMessages` */
export type AiCliPromptMessage = AiCliPromptMessages[number]

/** Non-system message item from `AiCliPrompt` / Несистемный элемент сообщения из `AiCliPrompt` */
export type AiCliNonSystemMessage = Exclude<AiCliPromptMessage, { role: 'system' }>

/** Single content part inside a non-system prompt message / Отдельная часть содержимого внутри несистемного сообщения prompt */
export type AiCliContentPart = AiCliNonSystemMessage['content'][number]

/** Serialized prompt section with role label and formatted text / Сериализованная секция prompt с меткой роли и отформатированным текстом */
export type AiCliPromptSection = {
  /** Display role label / Отображаемая метка роли */
  role: string

  /** Formatted section text / Отформатированный текст секции */
  text: string
}

/** Result returned by `doGenerate` / Результат, возвращаемый методом `doGenerate` */
export type AiCliGenerateResult = Awaited<ReturnType<AiCliLanguageModel['doGenerate']>>

/** Result returned by `doStream` / Результат, возвращаемый методом `doStream` */
export type AiCliStreamResult = Awaited<ReturnType<AiCliLanguageModel['doStream']>>

/** Single stream part emitted by `doStream` / Отдельный элемент потока, возвращаемый методом `doStream` */
export type AiCliStreamPart = AiCliStreamResult['stream'] extends ReadableStream<infer TPart>
  ? TPart
  : never

/** Normalized Vercel AI SDK v4 token usage metrics / Нормализованная статистика использования токенов Vercel AI SDK v4 */
export type AiCliUsage = AiCliGenerateResult['usage']

/** Output format supported by CLI providers / Формат вывода, поддерживаемый CLI-провайдерами */
export type AiCliOutputFormat = 'json' | 'stream-json'

/**
 * Metadata descriptor identifying a specific CLI provider /
 * Дескриптор метаданных, идентифицирующий конкретный CLI-провайдер
 */
export type AiCliDescriptor = {
  /** Provider identifier reported in Vercel AI SDK v4 metadata and ErrorCenter group / Идентификатор провайдера в метаданных Vercel AI SDK v4 и группе ErrorCenter */
  providerId: string

  /** Human-readable CLI display name used in error messages / Человекочитаемое имя CLI для сообщений об ошибках */
  displayName: string

  /** Key under `providerOptions` containing CLI-specific settings / Ключ в `providerOptions` с настройками конкретного CLI */
  optionsKey: string

  /** Default CLI executable command / Команда запуска CLI по умолчанию */
  defaultCommand: string
}

/**
 * Spawned CLI child process handle with cleanup callback /
 * Дескриптор запущенного дочернего процесса CLI с функцией очистки
 */
export type AiCliSpawnedProcess = {
  /** Node.js child process instance / Экземпляр дочернего процесса Node.js */
  childProcess: ChildProcess

  /** Removes abort listeners and timeout timers / Удаляет обработчики отмены и таймеры таймаута */
  cleanup: () => void
}

/**
 * Normalized streaming action produced by a CLI parser for a single NDJSON line /
 * Нормализованное потоковое действие, формируемое парсером CLI для одной строки NDJSON
 */
export type AiCliStreamAction =
  | {
    /** Discriminator for recognized events that emit no stream output / Дискриминатор для распознанных событий без вывода в поток */
    type: 'ignore'
  }
  | {
    /** Discriminator for response metadata events / Дискриминатор для событий метаданных ответа */
    type: 'metadata'

    /** Session or conversation identifier / Идентификатор сессии или диалога */
    id: string
  }
  | {
    /** Discriminator for incremental text delta events / Дискриминатор для инкрементальных текстовых фрагментов */
    type: 'text-delta'

    /** Incremental text chunk / Инкрементальный фрагмент текста */
    delta: string
  }
  | {
    /** Discriminator for terminal result events / Дискриминатор для итоговых событий результата */
    type: 'result'

    /** Optional fallback response text when no deltas were emitted / Опциональный итоговый текст ответа при отсутствии фрагментов */
    response?: string

    /** Raw finish status string / Сырой статус завершения */
    finishStatus?: string

    /** Normalized Vercel AI SDK v4 token usage metrics / Нормализованная статистика использования токенов Vercel AI SDK v4 */
    usage?: AiCliUsage

    /** Error message when CLI reports a failed terminal status / Сообщение об ошибке при ошибочном итоговом статусе CLI */
    errorMessage?: string

    /** Raw payload details attached to ErrorCenter error reports / Сырые детали полезной нагрузки для отчётов ErrorCenter */
    errorDetails?: unknown
  }

/**
 * Mutable state object tracked across a single streaming CLI execution /
 * Изменяемое состояние, отслеживаемое в рамках одного потокового выполнения CLI
 */
export type AiCliStreamState = {
  /** Web stream controller / Контроллер веб-потока */
  controller: ReadableStreamDefaultController<AiCliStreamPart>

  /** Model identifier reported in metadata / Идентификатор модели для метаданных */
  displayModelId: string

  /** Unique text block identifier / Уникальный идентификатор текстового блока */
  textBlockId: string

  /** Buffered incomplete NDJSON line / Буфер незавершённой строки NDJSON */
  lineBuffer: string

  /** Captured stderr output / Собранный вывод stderr */
  stderrText: string

  /** Whether `text-start` has been emitted / Был ли отправлен `text-start` */
  textStarted: boolean

  /** Whether any text delta has been emitted / Был ли отправлен хотя бы один фрагмент текста */
  hasEmittedText: boolean

  /** Whether the stream is closed or errored / Закрыт ли поток или завершён с ошибкой */
  closed: boolean

  /** Streaming UTF-8 decoder for stdout chunks / Потоковый UTF-8 декодер фрагментов stdout */
  stdoutDecoder?: TextDecoder

  /** Streaming UTF-8 decoder for stderr chunks / Потоковый UTF-8 декодер фрагментов stderr */
  stderrDecoder?: TextDecoder

  /** Final status string from `result` event / Итоговый статус из события `result` */
  finishStatus?: string

  /** Normalized token usage metrics from `result` event / Нормализованные метрики токенов из события `result` */
  usage?: AiCliUsage

  /** Active spawned child process / Активный дочерний процесс */
  activeProcess?: ChildProcess

  /** Cleanup callback for abort and timeout listeners / Функция очистки обработчиков отмены и таймаута */
  activeCleanup?: () => void
}

/**
 * Mutable state object tracked across a non-streaming CLI generation call /
 * Изменяемое состояние, отслеживаемое в рамках одного непотокового вызова генерации CLI
 */
export type AiCliGenerateState = {
  /** Model identifier reported in metadata / Идентификатор модели для метаданных */
  displayModelId: string

  /** Captured stdout output / Собранный вывод stdout */
  stdoutText: string

  /** Captured stderr output / Собранный вывод stderr */
  stderrText: string

  /** Whether the promise has already settled / Завершён ли уже промис */
  settled: boolean

  /** Promise resolve callback / Колбэк успешного завершения промиса */
  resolve: (value: AiCliGenerateResult) => void

  /** Promise reject callback / Колбэк отклонения промиса */
  reject: (reason: Error) => void

  /** Streaming UTF-8 decoder for stdout chunks / Потоковый UTF-8 декодер фрагментов stdout */
  stdoutDecoder?: TextDecoder

  /** Streaming UTF-8 decoder for stderr chunks / Потоковый UTF-8 декодер фрагментов stderr */
  stderrDecoder?: TextDecoder

  /** Cleanup callback for abort and timeout listeners / Функция очистки обработчиков отмены и таймаута */
  cleanup?: () => void
}
