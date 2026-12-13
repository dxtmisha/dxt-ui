import type {
  CallSettings,
  generateText,
  LanguageModel
} from 'ai'

/**
 * AI file item representing a base64 encoded file or URL with MIME type.
 *
 * Элемент файла AI, представляющий base64-кодированный файл или URL с MIME-типом.
 */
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

/**
 * List of AI file items.
 *
 * Список элементов файлов AI.
 */
export type AiFileList = AiFileItem[]

/**
 * AI image item representing a base64 encoded image or URL with MIME type.
 *
 * Элемент изображения AI, представляющий base64-кодированное изображение или URL с MIME-типом.
 */
export type AiImageItem = {
  /** Image MIME type / MIME-тип изображения */
  mime: string

  /** Base64 encoded image string / Строка изображения в кодировке base64 */
  base64?: string

  /** Image URL / URL изображения */
  url?: string
}

/**
 * List of AI image items.
 *
 * Список элементов изображений AI.
 */
export type AiImageList = AiImageItem[]

/**
 * Options for compressing accumulated AI images.
 *
 * Опции сжатия накопленных изображений AI.
 */
export type AiImageCompressOptions = {
  /** Maximum width or height in pixels (defaults to 1280) / Максимальная ширина или высота в пикселях (по умолчанию 1280) */
  maxSize?: number

  /** Target output MIME type (e.g. 'image/jpeg', 'image/webp') / Целевой MIME-тип (например, 'image/jpeg', 'image/webp') */
  mime?: string
}

/**
 * Default maximum image dimension in pixels for compression.
 *
 * Максимальный размер стороны изображения по умолчанию в пикселях для сжатия.
 */
export const AI_IMAGE_COMPRESS_MAX_SIZE = 1280

/**
 * Log level for `AiLogger`.
 *
 * Уровень логирования для `AiLogger`.
 */
export type AiLogLevel = 'log' | 'error'

/**
 * Custom logger handler function.
 *
 * Пользовательская функция-обработчик логирования.
 */
export type AiLoggerHandler = (
  level: AiLogLevel,
  message: string,
  ...args: unknown[]
) => void

/**
 * Logger configuration: `true` (default console), `false` (disabled), or custom handler function.
 *
 * Конфигурация логгера: `true` (консоль по умолчанию), `false` (отключено) или пользовательская функция-обработчик.
 */
export type AiLoggerOption = boolean | AiLoggerHandler

/**
 * Standard Vercel AI SDK generation options with `providerOptions`.
 *
 * Стандартные опции генерации Vercel AI SDK с поддержкой `providerOptions`.
 */
export type AiCallOptions = Omit<CallSettings, 'headers'>
  & Pick<Parameters<typeof generateText>[0], 'providerOptions'>

/**
 * Configuration options for `Ai` client and `ai` generation calls.
 *
 * Параметры конфигурации для клиента `Ai` и вызовов генерации `ai`.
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

  /** Logger toggle or custom handler (`true` by default, `false` to disable) / Переключатель логгера или пользовательский обработчик (`true` по умолчанию, `false` для отключения) */
  logger?: AiLoggerOption

  /** Additional provider and generation options / Дополнительные опции провайдера и генерации */
  options?: AiCallOptions
}

/**
 * Callable Vercel AI SDK provider factory returning a `LanguageModel` for a model identifier.
 *
 * Вызываемая фабрика провайдера Vercel AI SDK, возвращающая `LanguageModel` по идентификатору модели.
 */
export type AiProviderFactory = (modelId: string) => LanguageModel

/**
 * Resolved provider client: either a provider factory or a concrete `LanguageModel`.
 *
 * Инициализированный клиент провайдера: либо фабрика провайдера, либо готовая модель `LanguageModel`.
 */
export type AiProviderClient = AiProviderFactory | LanguageModel

/**
 * Lazy wrapper function that dynamically imports and creates a Vercel AI SDK provider factory or `LanguageModel`.
 *
 * Ленивая функция-обёртка, динамически импортирующая и создающая фабрику провайдера Vercel AI SDK или `LanguageModel`.
 */
export type AiProviderWrapper<
  TResult = AiProviderClient,
  TOptions extends AiConfigOptions = AiConfigOptions
> = (options?: TOptions) => Promise<TResult> | TResult

/**
 * Record of registered provider wrapper functions keyed by provider name.
 *
 * Словарь зарегистрированных функций-обёрток провайдеров по имени провайдера.
 */
export type AiProviderMap = Record<string, AiProviderWrapper>
