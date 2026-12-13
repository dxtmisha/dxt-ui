import { isFilled } from '@dxtmisha/functional-basic'
import type {
  AiCallOptions,
  AiConfigOptions,
  AiImageCompressOptions,
  AiLoggerOption
} from '../../types/aiTypes'

/**
 * Manages AI client configuration (`provider`, `key`, `model`, `baseURL`, `headers`, and generation settings),
 * call option sanitization, and logging details.
 *
 * Управляет конфигурацией AI-клиента (`provider`, `key`, `model`, `baseURL`, `headers` и параметрами генерации),
 * очисткой опций вызова и форматированием для логирования.
 */
export class AiConfig {
  /**
   * Constructor initializes configuration object and optional invalidation callback.
   *
   * Конструктор инициализирует объект конфигурации и опциональный колбэк сброса клиента.
   * @param config configuration options / опции конфигурации
   * @param onInvalidate optional callback invoked when config changes (`resetClient: true` resets client instance) / опциональный колбэк при изменении конфигурации
   */
  constructor(
    protected config: AiConfigOptions = {},
    protected readonly onInvalidate?: (resetClient?: boolean) => void
  ) {
  }

  /**
   * Checks whether image compression is enabled in configuration.
   *
   * Проверяет, включено ли сжатие изображений в конфигурации.
   * @returns true if image compression is enabled / true, если сжатие изображений включено
   */
  isCompress(): boolean {
    return this.config.compress !== undefined && this.config.compress !== false
  }

  /**
   * Checks whether logging is enabled in configuration.
   *
   * Проверяет, включено ли логирование в конфигурации.
   * @returns true if logging is enabled / true, если логирование включено
   */
  isLogger(): boolean {
    return this.config.logger !== false
  }

  /**
   * Returns shallow copy of the current configuration object.
   *
   * Возвращает поверхностную копию текущего объекта конфигурации.
   * @returns configuration options copy / копия опций конфигурации
   */
  get(): AiConfigOptions {
    return {
      ...this.config,
      options: this.getOptions()
    }
  }

  /**
   * Returns configured image compression options (shallow copy) or an empty object.
   *
   * Возвращает настроенные опции сжатия изображений (поверхностную копию) или пустой объект.
   * @returns compression options / опции сжатия
   */
  getCompress(): AiImageCompressOptions {
    return typeof this.config.compress === 'object'
      ? { ...this.config.compress }
      : {}
  }

  /**
   * Returns configured maximum retry attempts on generation failure.
   *
   * Возвращает настроенное максимальное количество повторных попыток при ошибке генерации.
   * @returns maximum retry attempts / максимальное количество повторных попыток
   */
  getMaxRetries(): number {
    return Math.max(0, Math.floor(this.config.maxRetries ?? 0))
  }

  /**
   * Returns configured logger toggle or custom handler function.
   *
   * Возвращает настроенный переключатель логгера или пользовательскую функцию-обработчик.
   * @returns logger toggle or custom handler / переключатель логгера или обработчик
   */
  getLogger(): AiLoggerOption {
    return this.config.logger ?? true
  }

  /**
   * Returns configured unique provider cache identifier, if set.
   *
   * Возвращает настроенный уникальный идентификатор кэширования провайдера, если он задан.
   * @returns identifier or undefined / идентификатор или undefined
   */
  getId(): string | undefined {
    return this.config.id
  }

  /**
   * Returns configured API key, if set.
   *
   * Возвращает настроенный API-ключ, если он задан.
   * @returns API key or undefined / API-ключ или undefined
   */
  getKey(): string | undefined {
    return this.config.key
  }

  /**
   * Returns configured model identifier, if set.
   *
   * Возвращает настроенный идентификатор модели, если он задан.
   * @returns model identifier or undefined / идентификатор модели или undefined
   */
  getModel(): string | undefined {
    return this.config.model
  }

  /**
   * Returns configured custom provider base URL, if set.
   *
   * Возвращает настроенный базовый URL провайдера, если он задан.
   * @returns base URL or undefined / базовый URL или undefined
   */
  getBaseURL(): string | undefined {
    return this.config.baseURL
  }

  /**
   * Returns shallow copy of configured custom HTTP headers, if set.
   *
   * Возвращает поверхностную копию настроенных HTTP-заголовков, если они заданы.
   * @returns headers record or undefined / объект заголовков или undefined
   */
  getHeaders(): Record<string, string> | undefined {
    return this.config.headers ? { ...this.config.headers } : undefined
  }

  /**
   * Returns configured provider name registered in `AiProviders`, if set.
   *
   * Возвращает настроенное имя провайдера из `AiProviders`, если оно задано.
   * @returns provider name or undefined / имя провайдера или undefined
   */
  getProvider(): string | undefined {
    return this.config.provider
  }

  /**
   * Returns shallow copy of additional provider and generation options.
   *
   * Возвращает поверхностную копию дополнительных опций провайдера и генерации.
   * @returns additional options record / объект дополнительных опций
   */
  getOptions(): AiCallOptions {
    return { ...(this.config.options ?? {}) }
  }

  /**
   * Returns formatted configuration details for diagnostic logging.
   *
   * Возвращает отформатированные детали конфигурации для диагностического логирования.
   * @returns formatted configuration string or empty string / отформатированная строка конфигурации или пустая строка
   */
  getDetails(): string {
    const options = this.config.options

    if (
      options
      && isFilled(options)
    ) {
      const details = Object.entries(options)
        .map(([key, value]) => `${key}: ${typeof value === 'object' ? JSON.stringify(value) : value}`)
        .join(', ')

      return ` (${details})`
    }

    return ''
  }

  /**
   * Replaces configuration object and resets initialized client.
   *
   * Заменяет объект конфигурации и сбрасывает инициализированный клиент.
   * @param config configuration options / опции конфигурации
   * @returns current instance / текущий экземпляр
   */
  set(config: AiConfigOptions): this {
    this.config = config
    this.onInvalidate?.(true)
    return this
  }

  /**
   * Replaces additional provider and generation options and resets initialized client.
   *
   * Заменяет дополнительные опции провайдера и генерации и сбрасывает клиент.
   * @param options additional options record / объект дополнительных опций
   * @returns current instance / текущий экземпляр
   */
  setOptions(options: AiCallOptions): this {
    return this.update({ options: { ...options } })
  }

  /**
   * Sets unique provider cache identifier and resets initialized client.
   *
   * Устанавливает уникальный идентификатор кэширования провайдера и сбрасывает клиент.
   * @param id unique identifier / уникальный идентификатор
   * @returns current instance / текущий экземпляр
   */
  setId(id: string): this {
    return this.update({ id })
  }

  /**
   * Sets / switches API key for authentication and resets initialized client.
   *
   * Устанавливает / переключает API-ключ для аутентификации и сбрасывает клиент.
   * @param key new API key / новый API-ключ
   * @returns current instance / текущий экземпляр
   */
  setKey(key: string): this {
    return this.update({ key })
  }

  /**
   * Sets / switches current model identifier for generation.
   *
   * Устанавливает / переключает идентификатор текущей модели для генерации.
   * @param model model identifier / идентификатор модели
   * @returns current instance / текущий экземпляр
   */
  setModel(model: string): this {
    return this.update({ model }, false)
  }

  /**
   * Sets custom provider base URL and resets initialized client.
   *
   * Устанавливает пользовательский базовый URL провайдера и сбрасывает клиент.
   * @param baseURL custom base URL / пользовательский базовый URL
   * @returns current instance / текущий экземпляр
   */
  setBaseURL(baseURL: string): this {
    return this.update({ baseURL })
  }

  /**
   * Sets custom HTTP headers for provider requests and resets initialized client.
   *
   * Устанавливает пользовательские HTTP-заголовки для запросов к провайдеру и сбрасывает клиент.
   * @param headers HTTP headers record / объект HTTP-заголовков
   * @returns current instance / текущий экземпляр
   */
  setHeaders(headers: Record<string, string>): this {
    return this.update({ headers: { ...headers } })
  }

  /**
   * Sets / switches active provider name from `AiProviders` and resets initialized client.
   *
   * Устанавливает / переключает имя активного провайдера из `AiProviders` и сбрасывает клиент.
   * @param provider provider name registered in `AiProviders` / имя провайдера, зарегистрированного в `AiProviders`
   * @returns current instance / текущий экземпляр
   */
  setProvider(provider: string): this {
    return this.update({ provider })
  }

  /**
   * Sets or disables automatic image compression in configuration without resetting the client.
   *
   * Устанавливает или отключает автоматическое сжатие изображений в конфигурации без сброса клиента.
   * @param compress compression options, `true` for defaults, or `false` to disable / опции сжатия, `true` для настроек по умолчанию или `false` для отключения
   * @returns current instance / текущий экземпляр
   */
  setCompress(compress: AiImageCompressOptions | boolean = true): this {
    const value = typeof compress === 'object'
      ? { ...compress }
      : compress

    return this.update({ compress: value }, false)
  }

  /**
   * Sets maximum retry attempts on generation failure without resetting the client.
   *
   * Устанавливает максимальное количество повторных попыток при ошибке генерации без сброса клиента.
   * @param maxRetries maximum retry attempts / максимальное количество повторных попыток
   * @returns current instance / текущий экземпляр
   */
  setMaxRetries(maxRetries: number): this {
    return this.update({ maxRetries }, false)
  }

  /**
   * Enables, disables, or replaces the logger handler without resetting the client.
   *
   * Включает, отключает или заменяет обработчик логирования без сброса клиента.
   * @param logger `true` for console, `false` to disable, or custom handler function / `true` для консоли, `false` для отключения или пользовательский обработчик
   * @returns current instance / текущий экземпляр
   */
  setLogger(logger: AiLoggerOption = true): this {
    return this.update({ logger }, false)
  }

  /**
   * Merges a partial configuration patch into `config` and triggers client invalidation.
   *
   * Объединяет частичное обновление с `config` и вызывает сброс клиента.
   * @param patch partial configuration fields / частичные поля конфигурации
   * @param resetClient whether to reset initialized client instance / сбрасывать ли инициализированный клиент
   * @returns current instance / текущий экземпляр
   */
  protected update(
    patch: Partial<AiConfigOptions>,
    resetClient: boolean = true
  ): this {
    this.config = {
      ...this.config,
      ...patch
    }
    this.onInvalidate?.(resetClient)
    return this
  }
}
