import { isArray, isObjectNotArray } from '@dxtmisha/functional-basic'
import type {
  AiConfigOptions,
  AiProviderClient,
  AiProviderMap,
  AiProviderWrapper
} from '../../types/aiTypes'

/** Maximum number of cached provider client instances (LRU bound) / Максимальное количество кэшируемых клиентов провайдеров (лимит LRU) */
const AI_PROVIDERS_CACHE_MAX_SIZE = 128

/**
 * Static registry class storing lazy provider wrapper functions (such as dynamic SDK imports)
 * for use with the `ai` (Vercel AI SDK) package.
 * Supports adding, removing, retrieving, checking, and resetting registered wrappers.
 *
 * Статический класс-реестр для хранения ленивых функций-обёрток провайдеров (например, динамических импортов SDK)
 * для работы с пакетом `ai` (Vercel AI SDK).
 * Поддерживает добавление, удаление, получение, проверку и полный сброс зарегистрированных обёрток.
 */
export class AiProviders {
  /** Registered provider wrapper functions keyed by provider name / Зарегистрированные функции-обёртки провайдеров по имени */
  protected static readonly items = /* #__PURE__ */ new Map<string, AiProviderWrapper>()

  /** Cached provider client promises keyed by connection parameters / Кэш промисов клиентов провайдеров по параметрам подключения */
  protected static readonly cache = /* #__PURE__ */ new Map<string, Promise<AiProviderClient>>()

  /**
   * Checks whether a provider wrapper is registered under the specified name.
   *
   * Проверяет, зарегистрирована ли функция-обёртка провайдера под указанным именем.
   * @param name provider identifier / идентификатор провайдера
   * @returns true if registered / true, если провайдер зарегистрирован
   */
  static has(name: string): boolean {
    return this.items.has(name)
  }

  /**
   * Returns the registered provider wrapper function by name, if present.
   *
   * Возвращает зарегистрированную функцию-обёртку провайдера по имени, если она существует.
   * @param name provider identifier / идентификатор провайдера
   * @returns provider wrapper function or undefined / функция-обёртка провайдера или undefined
   */
  static get(name: string): AiProviderWrapper | undefined {
    return this.items.get(name)
  }

  /**
   * Returns a shallow copy record of all registered provider wrapper functions.
   *
   * Возвращает поверхностную копию словаря всех зарегистрированных функций-обёрток провайдеров.
   * @returns provider wrappers map / словарь функций-обёрток провайдеров
   */
  static getAll(): AiProviderMap {
    const result: AiProviderMap = {}
    for (const [name, wrapper] of this.items.entries()) {
      result[name] = wrapper
    }
    return result
  }

  /**
   * Returns a list of all registered provider names.
   *
   * Возвращает список всех зарегистрированных имён провайдеров.
   * @returns array of registered provider names / массив имён зарегистрированных провайдеров
   */
  static getNames(): string[] {
    return Array.from(this.items.keys())
  }

  /**
   * Adds or replaces a provider wrapper function under the given name.
   *
   * Добавляет или заменяет функцию-обёртку провайдера под указанным именем.
   * @param name provider identifier / идентификатор провайдера
   * @param wrapper lazy provider wrapper function / ленивая функция-обёртка провайдера
   * @returns `AiProviders` class for chaining / класс `AiProviders` для цепочки вызовов
   */
  static add(name: string, wrapper: AiProviderWrapper): typeof AiProviders {
    this.items.set(name, wrapper)
    this.clearCacheByProvider(name)
    return this
  }

  /**
   * Adds multiple provider wrapper functions from a record.
   *
   * Добавляет несколько функций-обёрток провайдеров из словаря.
   * @param wrappers map of provider wrapper functions / словарь функций-обёрток провайдеров
   * @returns `AiProviders` class for chaining / класс `AiProviders` для цепочки вызовов
   */
  static addList(wrappers: AiProviderMap): typeof AiProviders {
    for (const [name, wrapper] of Object.entries(wrappers)) {
      this.add(name, wrapper)
    }
    return this
  }

  /**
   * Removes a registered provider wrapper function by name.
   *
   * Удаляет зарегистрированную функцию-обёртку провайдера по имени.
   * @param name provider identifier / идентификатор провайдера
   * @returns `AiProviders` class for chaining / класс `AiProviders` для цепочки вызовов
   */
  static remove(name: string): typeof AiProviders {
    this.items.delete(name)
    this.clearCacheByProvider(name)
    return this
  }

  /**
   * Clears all registered provider wrapper functions and cached instances.
   *
   * Очищает все зарегистрированные функции-обёртки провайдеров и кэш экземпляров.
   * @returns `AiProviders` class for chaining / класс `AiProviders` для цепочки вызовов
   */
  static reset(): typeof AiProviders {
    this.items.clear()
    this.cache.clear()
    return this
  }

  /**
   * Resolves and caches a provider client instance based on connection parameters
   * (`id`, `provider`, `key`, `baseURL`, stably sorted `headers`, and `options.providerOptions`).
   *
   * Инициализирует и кэширует экземпляр клиента провайдера на основе параметров подключения
   * (`id`, `provider`, `key`, `baseURL`, стабильно отсортированных `headers` и `options.providerOptions`).
   * @param config client configuration options / параметры конфигурации клиента
   * @returns resolved provider client or undefined / инициализированный клиент провайдера или undefined
   */
  static async resolve(config: AiConfigOptions): Promise<AiProviderClient | undefined> {
    const wrapper = config.provider ? this.get(config.provider) : undefined

    if (!wrapper) {
      return undefined
    }

    const cacheKey = this.toCacheKey(config)
    const cached = this.cache.get(cacheKey)

    if (cached) {
      this.cache.delete(cacheKey)
      this.cache.set(cacheKey, cached)
      return cached
    }

    const promise = Promise.resolve(wrapper(config)).catch((error) => {
      this.cache.delete(cacheKey)
      throw error
    })

    if (this.cache.size >= AI_PROVIDERS_CACHE_MAX_SIZE) {
      const oldestKey = this.cache.keys().next().value

      if (oldestKey !== undefined) {
        this.cache.delete(oldestKey)
      }
    }

    this.cache.set(cacheKey, promise)
    return promise
  }

  /**
   * Clears cached provider instances associated with a specific provider name.
   *
   * Очищает кэшированные экземпляры провайдера для указанного имени.
   * @param name provider identifier / идентификатор провайдера
   */
  protected static clearCacheByProvider(name: string): void {
    const prefix = `${name}::`

    for (const key of this.cache.keys()) {
      if (key.startsWith(prefix)) {
        this.cache.delete(key)
      }
    }
  }

  /**
   * Builds a deterministic cache key from connection settings (`id`, `provider`, `key`, `baseURL`, sorted `headers`, and `options.providerOptions`).
   *
   * Формирует детерминированный ключ кэша из параметров подключения (`id`, `provider`, `key`, `baseURL`, отсортированных `headers` и `options.providerOptions`).
   * @param config client configuration options / параметры конфигурации клиента
   * @returns cache key string / строка ключа кэша
   */
  protected static toCacheKey(config: AiConfigOptions): string {
    const sortedHeaders = config.headers
      ? this.toStableValue(config.headers)
      : undefined
    const sortedProviderOptions = config.options?.providerOptions
      ? this.toStableValue(config.options.providerOptions)
      : undefined

    const payload = JSON.stringify({
      id: config.id,
      provider: config.provider,
      key: config.key,
      baseURL: config.baseURL,
      headers: sortedHeaders,
      providerOptions: sortedProviderOptions
    })

    return `${config.provider ?? ''}::${payload}`
  }

  /**
   * Recursively sorts object keys for deterministic JSON serialization while guarding against circular references.
   *
   * Рекурсивно сортирует ключи объекта для детерминированной JSON-сериализации с защитой от циклических ссылок.
   * @param value arbitrary value to normalize / произвольное значение для нормализации
   * @param seen visited object references for cycle detection / посещённые объекты для обнаружения циклов
   * @returns value with sorted object keys / значение с отсортированными ключами объектов
   */
  protected static toStableValue(
    value: unknown,
    seen: WeakSet<object> = new WeakSet()
  ): unknown {
    if (isArray(value)) {
      if (seen.has(value)) {
        return '[Circular]'
      }

      seen.add(value)
      try {
        return value.map(item => this.toStableValue(item, seen))
      } finally {
        seen.delete(value)
      }
    }

    if (isObjectNotArray(value)) {
      if (seen.has(value)) {
        return '[Circular]'
      }

      seen.add(value)
      try {
        const sortedRecord = Object.create(null) as Record<string, unknown>

        for (const key of Object.keys(value).sort()) {
          sortedRecord[key] = this.toStableValue((value as Record<string, unknown>)[key], seen)
        }

        return sortedRecord
      } finally {
        seen.delete(value)
      }
    }

    return value
  }
}
