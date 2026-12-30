import {
  isObjectNotArray,
  isString
} from '@dxtmisha/functional-basic'

import { CmsProviderAbstract } from './CmsProviderAbstract'
import { CmsVerification } from '../CmsVerification'
import { CMS_STORAGE_ERROR_GROUP } from '../../media/errors/cmsStorageErrorCauseList'
import type {
  CmsStorageBaseOptions,
  CmsStorageEntry,
  CmsStorageInitOptions,
  CmsStorageProvider
} from '../../types/cmsStorageTypes'

/**
 * Abstract base class for external CMS key-value storage providers (Cloudflare KV, local filesystem KV, etc.).
 * Extends `CmsProviderAbstract` with unified key/group isolation, JSON serialization with TTL expiration, lazy expiry eviction, and `CmsStorageInitOptions` binding.
 *
 * Абстрактный базовый класс для провайдеров внешнего key-value хранилища CMS (Cloudflare KV, локальное файловое KV-хранилище и др.).
 * Расширяет `CmsProviderAbstract`, добавляя изоляцию ключей и групп, JSON-сериализацию с поддержкой TTL, ленивое удаление просроченных записей и совместимость с `CmsStorageInitOptions`.
 */
export abstract class CmsStorageAbstract extends CmsProviderAbstract implements CmsStorageProvider {
  /** ErrorCenter group name for storage errors / Имя группы ошибок ErrorCenter для хранилища */
  protected readonly errorGroup = CMS_STORAGE_ERROR_GROUP

  /**
   * Initializes the base storage provider and binds public handlers so they can be passed directly to `CmsStorage.init()` or `initCmsApi({ storage })`.
   *
   * Инициализирует базовый провайдер хранилища и привязывает публичные методы для прямой передачи в `CmsStorage.init()` или `initCmsApi({ storage })`.
   * @param options Base storage configuration / Базовая конфигурация хранилища
   */
  constructor(options: CmsStorageBaseOptions = {}) {
    super(options)

    this.get = this.get.bind(this)
    this.set = this.set.bind(this)
    this.remove = this.remove.bind(this)
    this.clear = this.clear.bind(this)
    this.consume = this.consume.bind(this)
  }

  /**
   * Reads a stored value by key and optional group, returning `undefined` when missing, invalid, or expired.
   * Expired entries are deleted lazily from the backing store.
   *
   * Читает сохранённое значение по ключу и необязательной группе; возвращает `undefined`, если запись отсутствует, некорректна или истекла.
   * Истёкшие записи лениво удаляются из внешнего хранилища.
   * @param key Storage key / Ключ хранилища
   * @param group Optional logical storage group / Необязательная логическая группа хранилища
   * @returns Stored value or `undefined` / Сохранённое значение или `undefined`
   */
  async get<T = unknown>(
    key?: unknown,
    group?: string | null
  ): Promise<T | undefined> {
    const normalizedKey = CmsVerification.normalizeKey(key)
    if (!normalizedKey) {
      return undefined
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)
    const storageKey = this.toStorageKey(normalizedKey, normalizedGroup)

    try {
      const raw = await this.readRaw(storageKey)
      if (!isString(raw) || raw.length === 0) {
        return undefined
      }

      const parsed = this.parseEntry(raw)
      if (parsed.expired) {
        try {
          await this.deleteRaw(storageKey)
        } catch {
          // Best-effort lazy eviction / Ленивое удаление истёкшей записи без прерывания чтения
        }

        return undefined
      }

      return parsed.value as T | undefined
    } catch (error) {
      return this.handleError('read', error)
    }
  }

  /**
   * Stores a JSON-serializable value with optional TTL in milliseconds and optional logical group.
   *
   * Сохраняет JSON-сериализуемое значение с необязательным TTL в миллисекундах и необязательной логической группой.
   * @param key Storage key / Ключ хранилища
   * @param value Value to store / Сохраняемое значение
   * @param ttlMs Optional time-to-live in milliseconds / Необязательное время жизни в миллисекундах
   * @param group Optional logical storage group / Необязательная логическая группа хранилища
   */
  async set<T = unknown>(
    key: unknown,
    value: T,
    ttlMs?: number | null,
    group?: string | null
  ): Promise<void> {
    const normalizedKey = CmsVerification.normalizeKey(key)
    if (!normalizedKey) {
      return
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)
    const normalizedTtlMs = CmsVerification.normalizeTtlMs(ttlMs)
    const storageKey = this.toStorageKey(normalizedKey, normalizedGroup)

    try {
      const payload = this.serializeEntry(value, normalizedTtlMs)
      await this.writeRaw(storageKey, payload, normalizedTtlMs)
    } catch (error) {
      this.handleError('write', error)
    }
  }

  /**
   * Removes an entry by key and optional logical group from the backing store.
   *
   * Удаляет запись по ключу и необязательной логической группе из внешнего хранилища.
   * @param key Storage key / Ключ хранилища
   * @param group Optional logical storage group / Необязательная логическая группа хранилища
   */
  async remove(
    key?: unknown,
    group?: string | null
  ): Promise<void> {
    const normalizedKey = CmsVerification.normalizeKey(key)
    if (!normalizedKey) {
      return
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)
    const storageKey = this.toStorageKey(normalizedKey, normalizedGroup)

    try {
      await this.deleteRaw(storageKey)
    } catch (error) {
      this.handleError('remove', error)
    }
  }

  /**
   * Clears all entries belonging to the specified group, or all entries under this provider's prefix when `group` is omitted.
   *
   * Очищает все записи указанной группы или все записи под префиксом провайдера, если `group` не задан.
   * @param group Optional logical storage group to clear / Необязательная логическая группа для очистки
   */
  async clear(group?: string | null): Promise<void> {
    const normalizedGroup = CmsVerification.normalizeGroup(group)
    const targetPrefix = this.toGroupPrefix(normalizedGroup)

    try {
      await this.clearByPrefix(targetPrefix)
    } catch (error) {
      this.handleError('clear', error)
    }
  }

  /**
   * Reads and deletes a stored entry by key and optional group via `consumeRaw()`.
   * Subclasses backed by atomic transports (such as POSIX `rename` in `CmsStorageLocal` or Redis `GETDEL`) override `consumeRaw()` for strict atomicity.
   *
   * Читает и удаляет запись по ключу и необязательной группе через `consumeRaw()`.
   * Наследники с атомарным транспортом (например, POSIX `rename` в `CmsStorageLocal` или Redis `GETDEL`) переопределяют `consumeRaw()`.
   * @param key Storage key / Ключ хранилища
   * @param group Optional logical storage group / Необязательная логическая группа хранилища
   * @returns Consumed value or `undefined` when missing, invalid, or expired / Прочитанное значение или `undefined`
   */
  async consume<T = unknown>(
    key?: unknown,
    group?: string | null
  ): Promise<T | undefined> {
    const normalizedKey = CmsVerification.normalizeKey(key)
    if (!normalizedKey) {
      return undefined
    }

    const normalizedGroup = CmsVerification.normalizeGroup(group)
    const storageKey = this.toStorageKey(normalizedKey, normalizedGroup)

    try {
      const raw = await this.consumeRaw(storageKey)
      if (!isString(raw) || raw.length === 0) {
        return undefined
      }

      const parsed = this.parseEntry(raw)
      return parsed.expired ? undefined : (parsed.value as T | undefined)
    } catch (error) {
      return this.handleError('read', error)
    }
  }

  /**
   * Returns bound `CmsStorageInitOptions` handlers ready for `CmsStorage.init()` or `initCmsApi({ storage })`.
   *
   * Возвращает привязанные обработчики `CmsStorageInitOptions` для передачи в `CmsStorage.init()` или `initCmsApi({ storage })`.
   * @returns Bound storage handler callbacks / Объект с привязанными обработчиками хранилища
   */
  toInitOptions(): Required<CmsStorageInitOptions> {
    return {
      get: this.get,
      set: this.set,
      remove: this.remove,
      clear: this.clear,
      consume: this.consume
    }
  }

  /**
   * Deletes all entries whose storage keys start with the given prefix.
   *
   * Удаляет все записи, ключи которых начинаются с указанного префикса.
   * @param prefix Key prefix to delete / Префикс ключей для удаления
   */
  protected abstract clearByPrefix(prefix: string): Promise<void>

  /**
   * Reads and deletes a raw serialized entry string by storage key.
   * Default implementation calls `readRaw()` followed by `deleteRaw()` for backends without native atomic `GETDEL`.
   *
   * Читает и удаляет сырую сериализованную строку записи по ключу.
   * Реализация по умолчанию вызывает `readRaw()` и затем `deleteRaw()` для бэкендов без атомарного `GETDEL`.
   * @param storageKey Full resolved storage key / Полный сформированный ключ хранилища
   * @returns Raw JSON entry string or `undefined` / Сырая JSON-строка записи или `undefined`
   */
  protected async consumeRaw(storageKey: string): Promise<string | undefined> {
    const raw = await this.readRaw(storageKey)
    if (!isString(raw) || raw.length === 0) {
      return undefined
    }

    await this.deleteRaw(storageKey)

    return raw
  }

  /**
   * Deletes a raw entry by storage key from the concrete backend (no-op if missing).
   *
   * Удаляет сырую запись по ключу из конкретного бэкенда (не выбрасывает ошибку при отсутствии).
   * @param storageKey Full resolved storage key / Полный сформированный ключ хранилища
   */
  protected abstract deleteRaw(storageKey: string): Promise<void>

  /**
   * Parses a raw JSON entry string and checks whether its TTL has expired.
   *
   * Разбирает сырую JSON-строку записи и проверяет, истёк ли её TTL.
   * @param raw Raw JSON entry string / Сырая JSON-строка записи
   * @returns Parsed entry state (`expired` and `value`) / Разобранное состояние записи (`expired` и `value`)
   */
  protected parseEntry(raw: string): { expired: boolean, value: unknown } {
    try {
      const parsed = JSON.parse(raw) as unknown
      if (!isObjectNotArray(parsed)) {
        return { expired: false, value: undefined }
      }

      if (
        typeof parsed.expiresAt === 'number'
        && Number.isFinite(parsed.expiresAt)
        && Date.now() >= parsed.expiresAt
      ) {
        return { expired: true, value: undefined }
      }

      return { expired: false, value: parsed.value }
    } catch {
      return { expired: false, value: undefined }
    }
  }

  /**
   * Reads a raw serialized UTF-8 string entry by storage key from the concrete backend.
   * Must return `undefined` when the entry does not exist.
   *
   * Читает сырую сериализованную строку UTF-8 по ключу из конкретного бэкенда.
   * Должен возвращать `undefined`, если запись отсутствует.
   * @param storageKey Full resolved storage key / Полный сформированный ключ хранилища
   * @returns Raw JSON entry string or `undefined` / Сырая JSON-строка записи или `undefined`
   */
  protected abstract readRaw(storageKey: string): Promise<string | undefined>

  /**
   * Serializes a value and optional TTL into a JSON entry string.
   *
   * Сериализует значение и необязательный TTL в JSON-строку записи.
   * @param value Value to serialize / Сериализуемое значение
   * @param ttlMs Optional normalized TTL in milliseconds / Необязательный нормализованный TTL в миллисекундах
   * @returns Serialized JSON entry string / Сериализованная JSON-строка записи
   */
  protected serializeEntry(
    value: unknown,
    ttlMs?: number
  ): string {
    const entry: CmsStorageEntry = {
      value,
      ...(ttlMs !== undefined && { expiresAt: Date.now() + ttlMs })
    }

    return JSON.stringify(entry)
  }

  /**
   * Builds the prefix passed to backend listing/deletion during `clear(group)`.
   *
   * Формирует префикс для перечисления/удаления записей при вызове `clear(group)`.
   * @param group Normalized optional group / Нормализованная необязательная группа
   * @returns Key prefix covering the target group or entire provider scope / Префикс ключей для целевой группы или всей области провайдера
   */
  protected toGroupPrefix(group?: string | null): string {
    const basePrefix = this.getBasePrefix()

    return isString(group) && group.length > 0
      ? `${basePrefix}g/${this.encodeSegment(group)}/`
      : basePrefix
  }

  /**
   * Builds a collision-safe, path-traversal-safe storage key combining provider prefix, optional group, and key.
   *
   * Формирует безопасный ключ хранилища без коллизий и path traversal из префикса провайдера, необязательной группы и ключа.
   * @param key Normalized storage key / Нормализованный ключ хранилища
   * @param group Optional normalized group / Необязательная нормализованная группа
   * @returns Full backend storage key / Полный ключ для внешнего хранилища
   */
  protected toStorageKey(
    key: string,
    group?: string | null
  ): string {
    return this.buildScopedKey(`${this.encodeSegment(key)}.json`, group)
  }

  /**
   * Writes a raw serialized UTF-8 string entry by storage key to the concrete backend.
   *
   * Записывает сырую сериализованную строку UTF-8 по ключу в конкретный бэкенд.
   * @param storageKey Full resolved storage key / Полный сформированный ключ хранилища
   * @param payload Serialized JSON entry string / Сериализованная JSON-строка записи
   * @param ttlMs Optional normalized TTL in milliseconds / Необязательный нормализованный TTL в миллисекундах
   */
  protected abstract writeRaw(
    storageKey: string,
    payload: string,
    ttlMs?: number
  ): Promise<void>
}
