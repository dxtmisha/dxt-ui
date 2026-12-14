import { isArray, isFilled, isObject, isObjectNotArray } from '@dxtmisha/functional-basic'
import type {
  AiCallOptions,
  AiConfigOptions,
  AiImageCompressOptions,
  AiLoggerOption,
  AiShouldRetry
} from '../../types/aiTypes'

/**
 * Manages AI client configuration (`provider`, `key`, `model`, `baseURL`, `headers`, and generation settings),
 * call option sanitization, and logging details.
 *
 * Управляет конфигурацией AI-клиента (`provider`, `key`, `model`, `baseURL`, `headers` и параметрами генерации),
 * очисткой опций вызова и форматированием для логирования.
 */
export class AiConfig {
  /** Active configuration options snapshot / Текущий снимок опций конфигурации */
  protected config: AiConfigOptions

  /**
   * Constructor initializes configuration object and optional invalidation callback.
   *
   * Конструктор инициализирует объект конфигурации и опциональный колбэк сброса клиента.
   * @param config configuration options / опции конфигурации
   * @param onInvalidate optional callback invoked when config changes (`resetClient: true` resets client instance) / опциональный колбэк при изменении конфигурации
   */
  constructor(
    config: AiConfigOptions = {},
    protected readonly onInvalidate?: (resetClient?: boolean) => void
  ) {
    this.config = this.cloneConfig(config)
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
      ...this.cloneConfig(this.config),
      options: this.getOptions()
    }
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
   * Returns configured image compression options (shallow copy) or an empty object.
   *
   * Возвращает настроенные опции сжатия изображений (поверхностную копию) или пустой объект.
   * @returns compression options / опции сжатия
   */
  getCompress(): AiImageCompressOptions {
    return isObjectNotArray(this.config.compress)
      ? { ...this.config.compress }
      : {}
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
      const entries = Object.entries(options)
        .filter(([, value]) => value !== undefined)

      if (entries.length === 0) {
        return ''
      }

      const details = entries
        .map(([key, value]) => `${key}: ${this.formatDetailValue(value)}`)
        .join(', ')

      return ` (${details})`
    }

    return ''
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
   * Returns configured logger toggle or custom handler function.
   *
   * Возвращает настроенный переключатель логгера или пользовательскую функцию-обработчик.
   * @returns logger toggle or custom handler / переключатель логгера или обработчик
   */
  getLogger(): AiLoggerOption {
    return this.config.logger ?? true
  }

  /**
   * Returns configured maximum retry attempts on generation failure.
   *
   * Возвращает настроенное максимальное количество повторных попыток при ошибке генерации.
   * @returns maximum retry attempts / максимальное количество повторных попыток
   */
  getMaxRetries(): number {
    const maxRetries = this.config.maxRetries

    if (typeof maxRetries !== 'number' || !Number.isFinite(maxRetries)) {
      return 0
    }

    return Math.max(0, Math.floor(maxRetries))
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
   * Returns shallow copy of additional provider and generation options.
   *
   * Возвращает поверхностную копию дополнительных опций провайдера и генерации.
   * @returns additional options record / объект дополнительных опций
   */
  getOptions(): AiCallOptions {
    return this.cloneOptions(this.config.options) ?? {}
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
   * Returns configured custom retry predicate, if set.
   *
   * Возвращает настроенный пользовательский предикат повторных попыток, если он задан.
   * @returns retry predicate or undefined / предикат повторных попыток или undefined
   */
  getShouldRetry(): AiShouldRetry | undefined {
    return this.config.shouldRetry
  }

  /**
   * Returns configured request timeout in milliseconds (positive finite integer), if set.
   *
   * Возвращает настроенный таймаут запроса в миллисекундах (положительное целое число), если он задан.
   * @returns timeout in milliseconds or undefined / таймаут в миллисекундах или undefined
   */
  getTimeoutMs(): number | undefined {
    const timeoutMs = this.config.timeoutMs

    if (typeof timeoutMs !== 'number' || !Number.isFinite(timeoutMs)) {
      return undefined
    }

    const normalized = Math.floor(timeoutMs)

    return normalized > 0 ? normalized : undefined
  }

  /**
   * Replaces configuration object and resets initialized client.
   *
   * Заменяет объект конфигурации и сбрасывает инициализированный клиент.
   * @param config configuration options / опции конфигурации
   * @returns current instance / текущий экземпляр
   */
  set(config: AiConfigOptions = {}): this {
    this.config = this.cloneConfig(config)
    this.onInvalidate?.(true)
    return this
  }

  /**
   * Sets custom provider base URL and resets initialized client.
   *
   * Устанавливает пользовательский базовый URL провайдера и сбрасывает клиент.
   * @param baseURL custom base URL / пользовательский базовый URL
   * @returns current instance / текущий экземпляр
   */
  setBaseURL(baseURL?: string): this {
    return this.update({ baseURL })
  }

  /**
   * Sets or disables automatic image compression in configuration without resetting the client.
   *
   * Устанавливает или отключает автоматическое сжатие изображений в конфигурации без сброса клиента.
   * @param compress compression options, `true` for defaults, or `false` to disable / опции сжатия, `true` для настроек по умолчанию или `false` для отключения
   * @returns current instance / текущий экземпляр
   */
  setCompress(compress: AiImageCompressOptions | boolean = true): this {
    const value = isObjectNotArray(compress)
      ? { ...compress }
      : compress

    return this.update({ compress: value }, false)
  }

  /**
   * Sets custom HTTP headers for provider requests and resets initialized client.
   *
   * Устанавливает пользовательские HTTP-заголовки для запросов к провайдеру и сбрасывает клиент.
   * @param headers HTTP headers record / объект HTTP-заголовков
   * @returns current instance / текущий экземпляр
   */
  setHeaders(headers?: Record<string, string>): this {
    return this.update({ headers: headers ? { ...headers } : undefined })
  }

  /**
   * Sets unique provider cache identifier and resets initialized client.
   *
   * Устанавливает уникальный идентификатор кэширования провайдера и сбрасывает клиент.
   * @param id unique identifier / уникальный идентификатор
   * @returns current instance / текущий экземпляр
   */
  setId(id?: string): this {
    return this.update({ id })
  }

  /**
   * Sets / switches API key for authentication and resets initialized client.
   *
   * Устанавливает / переключает API-ключ для аутентификации и сбрасывает клиент.
   * @param key new API key / новый API-ключ
   * @returns current instance / текущий экземпляр
   */
  setKey(key?: string): this {
    return this.update({ key })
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
   * Sets maximum retry attempts on generation failure without resetting the client.
   *
   * Устанавливает максимальное количество повторных попыток при ошибке генерации без сброса клиента.
   * @param maxRetries maximum retry attempts (defaults to 0) / максимальное количество повторных попыток (по умолчанию 0)
   * @returns current instance / текущий экземпляр
   */
  setMaxRetries(maxRetries: number = 0): this {
    return this.update({ maxRetries }, false)
  }

  /**
   * Sets / switches current model identifier for generation.
   *
   * Устанавливает / переключает идентификатор текущей модели для генерации.
   * @param model model identifier / идентификатор модели
   * @returns current instance / текущий экземпляр
   */
  setModel(model?: string): this {
    return this.update({ model }, false)
  }

  /**
   * Replaces additional provider and generation options and resets initialized client.
   *
   * Заменяет дополнительные опции провайдера и генерации и сбрасывает клиент.
   * @param options additional options record / объект дополнительных опций
   * @returns current instance / текущий экземпляр
   */
  setOptions(options: AiCallOptions = {}): this {
    return this.update({ options: this.cloneOptions(options) ?? {} })
  }

  /**
   * Sets / switches active provider name from `AiProviders` and resets initialized client.
   *
   * Устанавливает / переключает имя активного провайдера из `AiProviders` и сбрасывает клиент.
   * @param provider provider name registered in `AiProviders` / имя провайдера, зарегистрированного в `AiProviders`
   * @returns current instance / текущий экземпляр
   */
  setProvider(provider?: string): this {
    return this.update({ provider })
  }

  /**
   * Sets or clears a custom retry predicate without resetting the initialized client.
   *
   * Устанавливает или сбрасывает пользовательский предикат повторных попыток без сброса клиента.
   * @param shouldRetry retry predicate function or undefined to use defaults / предикат повтора или undefined для поведения по умолчанию
   * @returns current instance / текущий экземпляр
   */
  setShouldRetry(shouldRetry?: AiShouldRetry): this {
    return this.update({ shouldRetry }, false)
  }

  /**
   * Sets or clears request timeout in milliseconds without resetting the initialized client.
   *
   * Устанавливает или сбрасывает таймаут запроса в миллисекундах без сброса клиента.
   * @param timeoutMs timeout in milliseconds or undefined to disable / таймаут в миллисекундах или undefined для отключения
   * @returns current instance / текущий экземпляр
   */
  setTimeoutMs(timeoutMs?: number): this {
    return this.update({ timeoutMs }, false)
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

  /**
   * Creates an isolated shallow clone of `AiConfigOptions` including nested `headers`, `compress`, and `options`.
   *
   * Создаёт изолированную поверхностную копию `AiConfigOptions`, включая вложенные `headers`, `compress` и `options`.
   * @param config source configuration options / исходные опции конфигурации
   * @returns cloned configuration options / копия опций конфигурации
   */
  protected cloneConfig(config: AiConfigOptions): AiConfigOptions {
    return {
      ...config,
      ...(config.headers ? { headers: { ...config.headers } } : {}),
      ...(isObjectNotArray(config.compress) ? { compress: { ...config.compress } } : {}),
      ...(config.options ? { options: this.cloneOptions(config.options) } : {})
    }
  }

  /**
   * Creates an isolated clone of `AiCallOptions` including `stopSequences` and top-level `providerOptions` entries.
   *
   * Создаёт изолированную копию `AiCallOptions`, включая `stopSequences` и верхнеуровневые записи `providerOptions`.
   * @param options call options to clone / опции вызова для копирования
   * @returns cloned call options or undefined / копия опций вызова или undefined
   */
  protected cloneOptions(options?: AiCallOptions): AiCallOptions | undefined {
    if (!options) {
      return undefined
    }

    return {
      ...options,
      ...(isArray(options.stopSequences) ? { stopSequences: [...options.stopSequences] } : {}),
      ...(isObjectNotArray(options.providerOptions)
        ? { providerOptions: { ...options.providerOptions } }
        : {})
    }
  }

  /**
   * Safely formats a single option value for diagnostic logging.
   *
   * Безопасно форматирует значение отдельной опции для диагностического логирования.
   * @param value option value / значение опции
   * @returns formatted string representation / отформатированное строковое представление
   */
  protected formatDetailValue(value: unknown): string {
    if (isObject(value)) {
      try {
        return JSON.stringify(value)
      } catch {
        return String(value)
      }
    }

    return String(value)
  }
}
