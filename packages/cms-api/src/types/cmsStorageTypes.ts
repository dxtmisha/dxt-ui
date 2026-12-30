import type { ClientOptions, Cloudflare } from 'cloudflare'

import type { CmsProviderBaseOptions } from './cmsProviderTypes'

/** Callback signature for reading a value from external CMS storage / Сигнатура функции чтения значения из внешнего хранилища CMS */
export type CmsStorageGetListener = (
  key: string,
  group?: string
) => Promise<unknown> | unknown

/** Callback signature for writing a value with optional TTL to external CMS storage / Сигнатура функции записи значения с необязательным TTL во внешнее хранилище CMS */
export type CmsStorageSetListener = (
  key: string,
  value: unknown,
  ttlMs?: number,
  group?: string
) => Promise<void> | void

/** Callback signature for removing a value from external CMS storage / Сигнатура функции удаления значения из внешнего хранилища CMS */
export type CmsStorageRemoveListener = (
  key: string,
  group?: string
) => Promise<void> | void

/** Callback signature for atomically reading and removing a value from external CMS storage / Сигнатура функции атомарного чтения и удаления значения из внешнего хранилища CMS */
export type CmsStorageConsumeListener = (
  key: string,
  group?: string
) => Promise<unknown> | unknown

/** Callback signature for clearing all or group-scoped values in external CMS storage / Сигнатура функции очистки всех или групповых записей во внешнем хранилище CMS */
export type CmsStorageClearListener = (
  group?: string
) => Promise<void> | void

/** Storage provider overrides for CMS initialization / Пользовательские настройки провайдера хранилища для инициализации CMS */
export interface CmsStorageInitOptions {
  /** Custom key read handler / Пользовательский обработчик чтения по ключу */
  get?: CmsStorageGetListener
  /** Custom key write handler / Пользовательский обработчик записи по ключу */
  set?: CmsStorageSetListener
  /** Custom key remove handler / Пользовательский обработчик удаления по ключу */
  remove?: CmsStorageRemoveListener
  /** Custom clear handler / Пользовательский обработчик очистки хранилища */
  clear?: CmsStorageClearListener
  /** Optional atomic read-and-delete handler (e.g. Redis `GETDEL`) / Необязательный обработчик атомарного чтения и удаления (например, Redis `GETDEL`) */
  consume?: CmsStorageConsumeListener
}

/**
 * Common interface implemented by external CMS storage provider adapters /
 * Общий интерфейс, реализуемый адаптерами внешних хранилищ CMS
 */
export interface CmsStorageProvider extends Required<Omit<CmsStorageInitOptions, 'consume'>> {
  /** Optional atomic read-and-delete handler / Необязательный обработчик атомарного чтения и удаления */
  consume?: CmsStorageConsumeListener
  /** Returns bound `CmsStorageInitOptions` handlers for `CmsStorage.init()` or `initCmsApi({ storage })` / Возвращает привязанные обработчики `CmsStorageInitOptions` для `CmsStorage.init()` или `initCmsApi({ storage })` */
  toInitOptions(): Required<Omit<CmsStorageInitOptions, 'consume'>> & Pick<CmsStorageInitOptions, 'consume'>
}

/**
 * Serialized key-value entry stored in external CMS storage backends /
 * Сериализованная запись «ключ-значение», сохраняемая во внешнем хранилище CMS
 */
export interface CmsStorageEntry {
  /** Stored payload value / Сохранённое значение */
  value: unknown
  /** Optional expiration timestamp in milliseconds since Unix epoch / Необязательная временная метка истечения в миллисекундах (Unix epoch) */
  expiresAt?: number
}

/**
 * Shared configuration options for all external CMS storage providers /
 * Базовые параметры конфигурации для всех провайдеров внешнего хранилища CMS
 */
export type CmsStorageBaseOptions = CmsProviderBaseOptions

/**
 * Minimal Cloudflare Workers `KVNamespace` binding interface for runtime KV access /
 * Минимальный интерфейс привязки Cloudflare Workers `KVNamespace` для прямого доступа к KV в runtime
 */
export interface CmsStorageCloudflareKvNamespace {
  /** Reads a UTF-8 text value by key / Читает текстовое значение UTF-8 по ключу */
  get(key: string, type?: 'text'): Promise<string | null>
  /** Writes a value with optional `expirationTtl` in seconds / Записывает значение с необязательным `expirationTtl` в секундах */
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>
  /** Deletes a key from the namespace / Удаляет ключ из пространства имён */
  delete(key: string): Promise<void>
  /** Lists keys matching an optional prefix and cursor / Возвращает список ключей по префиксу и курсору */
  list(options?: { prefix?: string, cursor?: string, limit?: number }): Promise<{
    /** Page of listed key descriptors / Страница дескрипторов ключей */
    keys: Array<{ name: string }>
    /** Whether listing has completed / Признак завершения перечисления */
    list_complete: boolean
    /** Optional cursor for the next page / Необязательный курсор следующей страницы */
    cursor?: string
  }>
}

/**
 * Configuration options for Cloudflare Workers KV CMS storage provider (SDK REST API or Workers binding) /
 * Параметры конфигурации хранилища CMS для Cloudflare Workers KV (REST API через SDK или Workers binding)
 */
export interface CmsStorageCloudflareKvOptions extends CmsStorageBaseOptions {
  /** Cloudflare account identifier (required for REST API mode) / Идентификатор аккаунта Cloudflare (обязателен для режима REST API) */
  accountId?: string
  /** Cloudflare KV namespace identifier (required for REST API mode) / Идентификатор пространства имён Cloudflare KV (обязателен для режима REST API) */
  namespaceId?: string
  /** Optional Cloudflare API token used when creating a client automatically / Необязательный API-токен Cloudflare для автоматического создания клиента */
  apiToken?: string
  /** Optional pre-configured `Cloudflare` SDK client instance / Необязательный готовый экземпляр SDK-клиента `Cloudflare` */
  client?: Cloudflare
  /** Optional `ClientOptions` for creating a `Cloudflare` SDK client / Необязательные параметры `ClientOptions` для создания SDK-клиента `Cloudflare` */
  clientOptions?: ClientOptions
  /** Optional Cloudflare Workers `KVNamespace` binding (overrides REST API mode when provided) / Необязательная привязка `KVNamespace` Cloudflare Workers (имеет приоритет над REST API) */
  namespace?: CmsStorageCloudflareKvNamespace
}

/**
 * Configuration options for local filesystem CMS storage provider /
 * Параметры конфигурации локального файлового хранилища CMS
 */
export interface CmsStorageLocalOptions extends CmsStorageBaseOptions {
  /** Root directory path where storage folders and JSON files are persisted / Корневой путь к директории на диске для хранения папок и JSON-файлов */
  directory: string
}
