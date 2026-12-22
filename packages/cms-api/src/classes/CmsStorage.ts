import {
  copyObject,
  isObject
} from '@dxtmisha/functional-basic'
import { CmsProviderAbstract } from './abstract/CmsProviderAbstract'
import { CmsVerification } from './CmsVerification'
import type {
  CmsStorageClearListener,
  CmsStorageConsumeListener,
  CmsStorageGetListener,
  CmsStorageProvider,
  CmsStorageRemoveListener,
  CmsStorageSetListener
} from '../types/cmsStorageTypes'

/** Cleanup trigger threshold for the built-in in-memory store / Порог очистки устаревших записей во встроенном in-memory хранилище */
const MEMORY_STORE_PRUNE_THRESHOLD = 1000

/** Internal entry stored inside the built-in in-memory storage / Внутренняя запись встроенного in-memory хранилища */
interface CmsStorageMemoryEntry {
  /** Optional logical storage group / Необязательная логическая группа хранилища */
  group?: string
  /** Stored value / Сохранённое значение */
  value: unknown
  /** Optional expiration timestamp in milliseconds / Необязательная временная метка истечения в миллисекундах */
  expiresAt?: number
}

/**
 * Static utility class for key-value storage with optional TTL and logical grouping, supporting pluggable external backends
 * (such as Redis, Nitro `useStorage`, Memcached, or Cloudflare KV).
 * Defaults to a built-in self-pruning in-memory `Map` store when no external listeners are configured via `init()`.
 *
 * Статический универсальный класс для хранения данных «ключ-значение» с поддержкой TTL и логических групп,
 * позволяющий подключать внешние хранилища (Redis, Nitro `useStorage`, Memcached, Cloudflare KV и др.).
 * По умолчанию использует встроенное in-memory хранилище на `Map` с автоочисткой, если внешние обработчики не заданы через `init()`.
 */
export class CmsStorage {
  /** Active storage provider instance (bypasses facade double-normalization) / Активный экземпляр провайдера хранилища (без повторной нормализации) */
  protected static provider?: CmsStorageProvider

  /** Custom listener for reading a value by key / Пользовательский обработчик чтения значения по ключу */
  protected static getListener?: CmsStorageGetListener

  /** Custom listener for writing a value with optional TTL / Пользовательский обработчик записи значения с необязательным TTL */
  protected static setListener?: CmsStorageSetListener

  /** Custom listener for removing a value by key / Пользовательский обработчик удаления значения по ключу */
  protected static removeListener?: CmsStorageRemoveListener

  /** Custom listener for clearing storage entries / Пользовательский обработчик очистки хранилища */
  protected static clearListener?: CmsStorageClearListener

  /** Custom listener for atomically reading and removing a value / Пользовательский обработчик атомарного чтения и удаления значения */
  protected static consumeListener?: CmsStorageConsumeListener

  /** Lazily initialized built-in in-memory fallback map / Лениво инициализируемое встроенное резервное in-memory хранилище */
  protected static memoryEntries?: Map<string, CmsStorageMemoryEntry>

  /**
   * Checks whether a non-expired value exists for the given key and optional group.
   *
   * Проверяет, существует ли неистёкшее значение для указанного ключа и необязательной группы.
   * @param key Storage key / Ключ хранилища
   * @param group Optional logical storage group (e.g. `'auth:rate-limit'`) / Необязательная логическая группа (например, `'auth:rate-limit'`)
   * @returns True if a value exists, otherwise false / True, если значение существует, иначе false
   */
  static async has(
    key?: unknown,
    group?: string | null
  ): Promise<boolean> {
    return (await this.get(key, group)) !== undefined
  }

  /**
   * Reads a value by key from the configured external listener or the built-in in-memory store.
   * Returns `undefined` when the key is empty, missing, or expired.
   *
   * Читает значение по ключу из подключённого внешнего обработчика или встроенного in-memory хранилища.
   * Возвращает `undefined`, если ключ пуст, отсутствует или истёк.
   * @param key Storage key / Ключ хранилища
   * @param group Optional logical storage group (e.g. `'auth:rate-limit'`) / Необязательная логическая группа (например, `'auth:rate-limit'`)
   * @returns Stored value or undefined / Сохранённое значение или undefined
   */
  static async get<T = unknown>(
    key?: unknown,
    group?: string | null
  ): Promise<T | undefined> {
    if (this.provider) {
      return (await this.provider.get(key as string, group ?? undefined)) as T | undefined
    }

    const normalizedKey = CmsVerification.normalizeKey(key)
    if (!normalizedKey) {
      return undefined
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)

    if (this.getListener) {
      return (await this.getListener(normalizedKey, normalizedGroup)) as T | undefined
    }

    return this.getDefault<T>(normalizedKey, normalizedGroup)
  }

  /**
   * Stores a value with an optional TTL in milliseconds via the configured external listener or the built-in in-memory store.
   * Does nothing when `key` is empty or non-string.
   *
   * Сохраняет значение с необязательным временем жизни (TTL в мс) через внешний обработчик или встроенное in-memory хранилище.
   * Ничего не делает, если `key` пуст или не является строкой.
   * @param key Storage key / Ключ хранилища
   * @param value Value to store / Сохраняемое значение
   * @param ttlMs Optional time-to-live in milliseconds / Необязательное время жизни в миллисекундах
   * @param group Optional logical storage group (e.g. `'auth:rate-limit'`) / Необязательная логическая группа (например, `'auth:rate-limit'`)
   */
  static async set<T = unknown>(
    key: unknown,
    value: T,
    ttlMs?: number | null,
    group?: string | null
  ): Promise<void> {
    if (this.provider) {
      await this.provider.set(key as string, value, ttlMs ?? undefined, group ?? undefined)
      return
    }

    const normalizedKey = CmsVerification.normalizeKey(key)
    if (!normalizedKey) {
      return
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)
    const normalizedTtlMs = CmsVerification.normalizeTtlMs(ttlMs)

    if (this.setListener) {
      await this.setListener(normalizedKey, value, normalizedTtlMs, normalizedGroup)
      return
    }

    this.setDefault(normalizedKey, value, normalizedTtlMs, normalizedGroup)
  }

  /**
   * Removes a stored value by key via the configured external listener or the built-in in-memory store.
   *
   * Удаляет сохранённое значение по ключу через подключённый внешний обработчик или встроенное in-memory хранилище.
   * @param key Storage key / Ключ хранилища
   * @param group Optional logical storage group (e.g. `'auth:rate-limit'`) / Необязательная логическая группа (например, `'auth:rate-limit'`)
   */
  static async remove(
    key?: unknown,
    group?: string | null
  ): Promise<void> {
    if (this.provider) {
      await this.provider.remove(key as string, group ?? undefined)
      return
    }

    const normalizedKey = CmsVerification.normalizeKey(key)
    if (!normalizedKey) {
      return
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)

    if (this.removeListener) {
      await this.removeListener(normalizedKey, normalizedGroup)
      return
    }

    this.memoryEntries?.delete(this.toMemoryKey(normalizedKey, normalizedGroup))
  }

  /**
   * Resets all custom storage listeners back to the built-in in-memory implementation and clears in-memory entries.
   *
   * Сбрасывает все пользовательские обработчики хранилища к встроенной in-memory реализации и очищает записи в памяти.
   */
  static reset(): void {
    this.provider = undefined
    this.getListener = undefined
    this.setListener = undefined
    this.removeListener = undefined
    this.clearListener = undefined
    this.consumeListener = undefined
    this.memoryEntries?.clear()
    this.memoryEntries = undefined
  }

  /**
   * Clears all entries (or only entries belonging to the specified `group`) via the configured external listener or built-in in-memory store.
   *
   * Очищает все записи (или только записи указанной группы `group`) через подключённый обработчик или встроенное in-memory хранилище.
   * @param group Optional logical storage group to clear / Необязательная логическая группа для очистки
   */
  static async clear(group?: string | null): Promise<void> {
    if (this.provider) {
      await this.provider.clear(group ?? undefined)
      return
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)

    if (this.clearListener) {
      await this.clearListener(normalizedGroup)
      return
    }

    if (!this.memoryEntries) {
      return
    }

    if (normalizedGroup === undefined) {
      this.memoryEntries.clear()
      return
    }

    for (const [entryKey, entry] of this.memoryEntries.entries()) {
      if (entry.group === normalizedGroup) {
        this.memoryEntries.delete(entryKey)
      }
    }
  }

  /**
   * Atomically reads and removes a stored value by key and optional group.
   * Uses the provider/listener `consume` handler when configured, synchronous delete-on-read for the built-in in-memory store,
   * or falls back to `get()` followed by `remove()` for custom adapters that do not supply `consume`.
   *
   * Атомарно читает и удаляет сохранённое значение по ключу и необязательной группе.
   * Использует обработчик `consume` провайдера/слушателя (при наличии), синхронное чтение с удалением во встроенной памяти
   * или резервную связку `get()` + `remove()` для адаптеров без `consume`.
   * @param key Storage key / Ключ хранилища
   * @param group Optional logical storage group / Необязательная логическая группа хранилища
   * @returns Consumed value or `undefined` if missing or expired / Прочитанное и удалённое значение или `undefined`
   */
  static async consume<T = unknown>(
    key?: unknown,
    group?: string | null
  ): Promise<T | undefined> {
    if (this.provider) {
      if (this.provider.consume) {
        return (await this.provider.consume(key as string, group ?? undefined)) as T | undefined
      }

      const value = await this.provider.get(key as string, group ?? undefined)
      if (value !== undefined) {
        await this.provider.remove(key as string, group ?? undefined)
      }

      return value as T | undefined
    }

    const normalizedKey = CmsVerification.normalizeKey(key)
    if (!normalizedKey) {
      return undefined
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)

    if (this.consumeListener) {
      return (await this.consumeListener(normalizedKey, normalizedGroup)) as T | undefined
    }

    if (this.getListener || this.removeListener) {
      const value = await this.get<T>(normalizedKey, normalizedGroup)
      if (value !== undefined) {
        await this.remove(normalizedKey, normalizedGroup)
      }

      return value
    }

    return this.consumeDefault<T>(normalizedKey, normalizedGroup)
  }

  /**
   * Registers a storage provider instance directly (single validation/normalization pass).
   *
   * Регистрирует экземпляр провайдера хранилища напрямую (один проход валидации и нормализации).
   * @param provider Storage provider instance / Экземпляр провайдера хранилища
   * @returns `CmsStorage` class reference / Ссылка на класс `CmsStorage`
   */
  static init(provider: CmsStorageProvider): typeof CmsStorage
  /**
   * Registers optional external storage listeners (e.g. Redis, Nitro `useStorage`, Memcached).
   * Passing `undefined` for any listener leaves that operation on the built-in in-memory implementation.
   *
   * Регистрирует необязательные внешние обработчики хранилища (например, Redis, Nitro `useStorage`, Memcached).
   * Если для какой-либо операции передано `undefined`, она использует встроенную in-memory реализацию.
   * @param getListener Custom handler for reading values / Пользовательский обработчик чтения значений
   * @param setListener Custom handler for writing values / Пользовательский обработчик записи значений
   * @param removeListener Custom handler for removing values / Пользовательский обработчик удаления значений
   * @param clearListener Custom handler for clearing entries / Пользовательский обработчик очистки хранилища
   * @returns `CmsStorage` class reference / Ссылка на класс `CmsStorage`
   */
  static init(
    getListener?: CmsStorageGetListener,
    setListener?: CmsStorageSetListener,
    removeListener?: CmsStorageRemoveListener,
    clearListener?: CmsStorageClearListener,
    consumeListener?: CmsStorageConsumeListener
  ): typeof CmsStorage
  static init(
    providerOrGetListener?: CmsStorageProvider | CmsStorageGetListener,
    setListener?: CmsStorageSetListener,
    removeListener?: CmsStorageRemoveListener,
    clearListener?: CmsStorageClearListener,
    consumeListener?: CmsStorageConsumeListener
  ): typeof CmsStorage {
    if (CmsProviderAbstract.isProvider<CmsStorageProvider>(providerOrGetListener)) {
      this.provider = providerOrGetListener
      this.getListener = undefined
      this.setListener = undefined
      this.removeListener = undefined
      this.clearListener = undefined
      this.consumeListener = undefined

      return this
    }

    this.provider = undefined
    this.getListener = providerOrGetListener
    this.setListener = setListener
    this.removeListener = removeListener
    this.clearListener = clearListener
    this.consumeListener = consumeListener

    return this
  }

  /**
   * Synchronously reads and removes an entry from the built-in in-memory store, returning `undefined` when missing or expired.
   *
   * Синхронно читает и удаляет запись из встроенного in-memory хранилища; возвращает `undefined`, если запись отсутствует или истекла.
   * @param key Normalized storage key / Нормализованный ключ хранилища
   * @param group Optional normalized logical storage group / Необязательная нормализованная группа хранилища
   * @returns Cloned consumed value or `undefined` / Клонированное значение или `undefined`
   */
  protected static consumeDefault<T = unknown>(
    key: string,
    group?: string
  ): T | undefined {
    if (!this.memoryEntries) {
      return undefined
    }

    const memoryKey = this.toMemoryKey(key, group)
    const entry = this.memoryEntries.get(memoryKey)

    if (!entry) {
      return undefined
    }

    this.memoryEntries.delete(memoryKey)

    if (
      entry.expiresAt !== undefined
      && Date.now() >= entry.expiresAt
    ) {
      return undefined
    }

    return this.cloneValue(entry.value) as T
  }

  /**
   * Reads a non-expired value by normalized key and optional group from the built-in in-memory store.
   * Evicts the entry lazily when its TTL has elapsed.
   *
   * Читает неистёкшее значение по нормализованному ключу и необязательной группе из встроенного in-memory хранилища.
   * Лениво удаляет запись при истечении её TTL.
   * @param key Normalized storage key / Нормализованный ключ хранилища
   * @param group Optional normalized logical storage group / Необязательная нормализованная группа хранилища
   * @returns Cloned stored value or undefined / Клонированное сохранённое значение или undefined
   */
  protected static getDefault<T = unknown>(
    key: string,
    group?: string
  ): T | undefined {
    if (!this.memoryEntries) {
      return undefined
    }

    const memoryKey = this.toMemoryKey(key, group)
    const entry = this.memoryEntries.get(memoryKey)

    if (!entry) {
      return undefined
    }

    if (
      entry.expiresAt !== undefined
      && Date.now() >= entry.expiresAt
    ) {
      this.memoryEntries.delete(memoryKey)
      return undefined
    }

    return this.cloneValue(entry.value) as T
  }

  /**
   * Lazily initializes and returns the built-in in-memory storage map.
   *
   * Лениво инициализирует и возвращает встроенную in-memory карту хранилища.
   * @returns Built-in in-memory map / Встроенная in-memory карта
   */
  protected static getMemoryEntries(): Map<string, CmsStorageMemoryEntry> {
    if (!this.memoryEntries) {
      this.memoryEntries = new Map<string, CmsStorageMemoryEntry>()
    }

    return this.memoryEntries
  }

  /**
   * Stores a value with an optional TTL in milliseconds in the built-in in-memory store,
   * pruning expired entries automatically once the map reaches the cleanup threshold.
   *
   * Сохраняет значение с необязательным TTL в миллисекундах во встроенном in-memory хранилище,
   * автоматически очищая истёкшие записи при достижении порога очистки.
   * @param key Normalized storage key / Нормализованный ключ хранилища
   * @param value Value to store / Сохраняемое значение
   * @param ttlMs Optional normalized TTL in milliseconds / Необязательный нормализованный TTL в миллисекундах
   * @param group Optional normalized logical storage group / Необязательная нормализованная группа хранилища
   */
  protected static setDefault<T = unknown>(
    key: string,
    value: T,
    ttlMs?: number,
    group?: string
  ): void {
    const entries = this.getMemoryEntries()
    const now = Date.now()

    if (entries.size >= MEMORY_STORE_PRUNE_THRESHOLD) {
      this.pruneMemory(now)
    }

    const memoryKey = this.toMemoryKey(key, group)

    entries.set(memoryKey, {
      group,
      value: this.cloneValue(value),
      expiresAt: ttlMs !== undefined ? now + ttlMs : undefined
    })
  }

  /**
   * Returns a deep clone for objects and arrays via `copyObject()` to preserve built-in types (`Date`, `RegExp`, etc.)
   * and prevent callers from mutating cached in-memory entries directly.
   *
   * Возвращает глубокую копию объектов и массивов через `copyObject()` для сохранения встроенных типов (`Date`, `RegExp` и др.)
   * и предотвращения мутации кэшированных записей в памяти.
   * @param value Value to clone / Клонируемое значение
   * @returns Cloned or primitive value / Клонированное или примитивное значение
   */
  protected static cloneValue<T>(value: T): T {
    return isObject(value) ? copyObject(value) : value
  }

  /**
   * Evicts all expired entries from the built-in in-memory map.
   *
   * Удаляет все истёкшие записи из встроенной in-memory карты.
   * @param now Current timestamp in milliseconds / Текущая временная метка в миллисекундах
   */
  protected static pruneMemory(now: number): void {
    if (!this.memoryEntries) {
      return
    }

    for (const [entryKey, entry] of this.memoryEntries.entries()) {
      if (
        entry.expiresAt !== undefined
        && now >= entry.expiresAt
      ) {
        this.memoryEntries.delete(entryKey)
      }
    }
  }

  /**
   * Builds a collision-safe internal map key combining optional group and key.
   *
   * Формирует внутренний ключ карты из необязательной группы и ключа без коллизий.
   * @param key Normalized storage key / Нормализованный ключ хранилища
   * @param group Optional normalized group / Необязательная нормализованная группа
   * @returns Composite in-memory map key / Составной ключ для in-memory карты
   */
  protected static toMemoryKey(
    key: string,
    group?: string
  ): string {
    return group !== undefined ? `${group}\0${key}` : `\0${key}`
  }
}
