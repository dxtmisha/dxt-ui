import type Cloudflare from 'cloudflare'
import type { ClientOptions } from 'cloudflare'
import { isString } from '@dxtmisha/functional-basic'

import { CmsStorageAbstract } from '../abstract/CmsStorageAbstract'
import type {
  CmsStorageCloudflareKvNamespace,
  CmsStorageCloudflareKvOptions
} from '../../types/cmsStorageTypes'

/** Minimum TTL in seconds accepted by Cloudflare Workers KV native expiration_ttl / Минимальный TTL в секундах для нативного expiration_ttl в Cloudflare Workers KV */
const CLOUDFLARE_KV_MIN_TTL_SECONDS = 60

/** Maximum number of keys deleted in a single Cloudflare KV bulkDelete call / Максимальное число ключей в одном запросе Cloudflare KV bulkDelete */
const CLOUDFLARE_KV_BULK_DELETE_SIZE = 10_000

/** Maximum number of concurrent delete operations per Workers KVNamespace page / Максимальное число одновременных удалений на страницу в Workers KVNamespace */
const CLOUDFLARE_KV_BINDING_DELETE_CONCURRENCY = 50

/**
 * Cloudflare Workers KV storage provider adapter for `CmsStorage`.
 * Supports both a direct Workers `KVNamespace` binding and the Cloudflare REST API via the optional `cloudflare` SDK.
 *
 * Адаптер хранилища Cloudflare Workers KV для `CmsStorage`.
 * Поддерживает как прямую привязку Workers `KVNamespace`, так и REST API через опциональный SDK `cloudflare`.
 */
export class CmsStorageCloudflareKv extends CmsStorageAbstract {
  /** Optional Cloudflare Workers KVNamespace binding / Необязательная привязка Cloudflare Workers KVNamespace */
  protected readonly namespace?: CmsStorageCloudflareKvNamespace

  /** Cloudflare account identifier (used in REST API mode) / Идентификатор аккаунта Cloudflare (для режима REST API) */
  protected readonly accountId: string

  /** Cloudflare KV namespace identifier (used in REST API mode) / Идентификатор пространства имён KV (для режима REST API) */
  protected readonly namespaceId: string

  /** Optional Cloudflare API token / Необязательный API-токен Cloudflare */
  protected readonly apiToken?: string

  /** Optional Cloudflare SDK client options / Необязательные настройки клиента Cloudflare SDK */
  protected readonly clientOptions?: ClientOptions

  /** Cached Cloudflare SDK client instance / Кэшированный экземпляр клиента Cloudflare SDK */
  protected client?: Cloudflare

  /**
   * Initializes the Cloudflare Workers KV storage provider.
   *
   * Инициализирует провайдер хранилища Cloudflare Workers KV.
   * @param options Cloudflare KV binding or REST API configuration / Конфигурация привязки KV или REST API Cloudflare
   */
  constructor(options: CmsStorageCloudflareKvOptions) {
    super(options)
    this.namespace = options.namespace
    this.client = options.client
    this.apiToken = options.apiToken
    this.clientOptions = options.clientOptions

    if (this.namespace) {
      this.accountId = ''
      this.namespaceId = ''
    } else {
      this.accountId = this.getRequiredConfigValue(
        options.accountId,
        'Cloudflare accountId is required when namespace binding is not provided.'
      )
      this.namespaceId = this.getRequiredConfigValue(
        options.namespaceId,
        'Cloudflare KV namespaceId is required when namespace binding is not provided.'
      )
    }
  }

  /**
   * Returns the configured `Cloudflare` SDK client, lazily importing `cloudflare` and creating one when omitted.
   *
   * Возвращает настроенный клиент `Cloudflare` SDK, лениво импортируя `cloudflare` и создавая экземпляр при отсутствии.
   * @returns Cloudflare SDK client instance / Экземпляр клиента Cloudflare SDK
   */
  protected async getClient(): Promise<Cloudflare> {
    if (!this.client) {
      const { default: CloudflareClient } = await this.loadSdk(
        () => import('cloudflare')
          .catch((error: unknown) => this.handleSdkError('cloudflare', error)),
        'cloudflare'
      )

      if (!this.client) {
        const trimmedToken = isString(this.apiToken) ? this.apiToken.trim() : ''

        this.client = new CloudflareClient({
          ...this.clientOptions,
          ...(trimmedToken.length > 0 && { apiToken: trimmedToken })
        })
      }
    }

    return this.client
  }

  /**
   * Paginates and deletes keys matching `prefix` on a Workers `KVNamespace` binding using bounded concurrency.
   *
   * Постранично перебирает и удаляет ключи по `prefix` в привязке Workers `KVNamespace` с ограниченным параллелизмом.
   * @param namespace Workers `KVNamespace` binding / Привязка Workers `KVNamespace`
   * @param prefix Key prefix to delete / Префикс ключей для удаления
   */
  protected async clearBindingByPrefix(
    namespace: CmsStorageCloudflareKvNamespace,
    prefix: string
  ): Promise<void> {
    let cursor: string | undefined

    while (true) {
      const page = await namespace.list({
        prefix: prefix.length > 0 ? prefix : undefined,
        cursor
      })

      const keys = page.keys
      const keysLength = keys.length

      for (let index = 0; index < keysLength; index += CLOUDFLARE_KV_BINDING_DELETE_CONCURRENCY) {
        const chunk = keys.slice(index, index + CLOUDFLARE_KV_BINDING_DELETE_CONCURRENCY)
        await Promise.all(chunk.map(item => namespace.delete(item.name)))
      }

      if (page.list_complete || !page.cursor || page.cursor === cursor) {
        break
      }

      cursor = page.cursor
    }
  }

  /**
   * Lists all Cloudflare KV keys matching `prefix` and deletes them via Workers binding or SDK `bulkDelete`.
   *
   * Перечисляет все ключи Cloudflare KV с указанным `prefix` и удаляет их через binding или SDK `bulkDelete`.
   * @param prefix Key prefix to delete / Префикс ключей для удаления
   */
  protected async clearByPrefix(prefix: string): Promise<void> {
    if (this.namespace) {
      await this.clearBindingByPrefix(this.namespace, prefix)
      return
    }

    const client = await this.getClient()
    let batch: string[] = []

    for await (const keyItem of client.kv.namespaces.keys.list(this.namespaceId, {
      account_id: this.accountId,
      prefix: prefix.length > 0 ? prefix : undefined
    })) {
      if (!isString(keyItem.name) || keyItem.name.length === 0) {
        continue
      }

      batch.push(keyItem.name)

      if (batch.length >= CLOUDFLARE_KV_BULK_DELETE_SIZE) {
        await this.deleteRestBatch(client, batch)
        batch = []
      }
    }

    if (batch.length > 0) {
      await this.deleteRestBatch(client, batch)
    }
  }

  /**
   * Deletes a key from Cloudflare KV, ignoring missing key (`404`) errors.
   *
   * Удаляет ключ из Cloudflare KV, игнорируя ошибки отсутствующего ключа (`404`).
   * @param storageKey Full resolved KV key / Полный ключ KV
   */
  protected async deleteRaw(storageKey: string): Promise<void> {
    if (this.namespace) {
      await this.namespace.delete(storageKey)
      return
    }

    const client = await this.getClient()

    try {
      await client.kv.namespaces.values.delete(storageKey, {
        account_id: this.accountId,
        namespace_id: this.namespaceId
      })
    } catch (error) {
      if (!this.isNotFoundError(error)) {
        throw error
      }
    }
  }

  /**
   * Deletes a batch of keys via the Cloudflare KV REST API `bulkDelete` endpoint and throws if any keys failed to delete.
   *
   * Удаляет пакет ключей через REST API Cloudflare KV `bulkDelete` и выбрасывает ошибку при наличии неудалённых ключей.
   * @param client Cloudflare SDK client / Клиент Cloudflare SDK
   * @param batch List of KV keys to delete / Список ключей KV для удаления
   */
  protected async deleteRestBatch(
    client: Cloudflare,
    batch: string[]
  ): Promise<void> {
    const response = await client.kv.namespaces.bulkDelete(this.namespaceId, {
      account_id: this.accountId,
      body: batch
    })

    if (response?.unsuccessful_keys && response.unsuccessful_keys.length > 0) {
      throw new Error(
        `Failed to delete ${response.unsuccessful_keys.length} Cloudflare KV key(s).`
      )
    }
  }

  /**
   * Reads a raw JSON entry string from Cloudflare KV, returning `undefined` when missing (`404`).
   *
   * Читает сырую JSON-строку записи из Cloudflare KV, возвращая `undefined`, если ключ не найден (`404`).
   * @param storageKey Full resolved KV key / Полный ключ KV
   * @returns Raw JSON string or `undefined` / Сырая JSON-строка или `undefined`
   */
  protected async readRaw(storageKey: string): Promise<string | undefined> {
    if (this.namespace) {
      const value = await this.namespace.get(storageKey, 'text')
      return value ?? undefined
    }

    const client = await this.getClient()

    try {
      const response = await client.kv.namespaces.values.get(storageKey, {
        account_id: this.accountId,
        namespace_id: this.namespaceId
      })

      return await response.text()
    } catch (error) {
      if (this.isNotFoundError(error)) {
        return undefined
      }

      throw error
    }
  }

  /**
   * Converts optional millisecond TTL to a Cloudflare KV-compatible expiration TTL in seconds (>= 60).
   * Sub-60s TTLs are omitted natively and enforced via the JSON envelope `expiresAt` timestamp.
   *
   * Преобразует TTL в миллисекундах в нативный `expiration_ttl` в секундах (>= 60) для Cloudflare KV.
   * TTL менее 60 секунд обеспечивается через поле `expiresAt` в JSON-записи.
   * @param ttlMs Normalized TTL in milliseconds / Нормализованный TTL в миллисекундах
   * @returns Expiration TTL in seconds if >= 60, otherwise `undefined` / TTL в секундах (>= 60) или `undefined`
   */
  protected resolveNativeTtlSeconds(ttlMs?: number): number | undefined {
    if (ttlMs === undefined || !Number.isFinite(ttlMs) || ttlMs <= 0) {
      return undefined
    }

    const seconds = Math.ceil(ttlMs / 1000)
    return seconds >= CLOUDFLARE_KV_MIN_TTL_SECONDS ? seconds : undefined
  }

  /**
   * Writes a serialized JSON entry string to Cloudflare KV with optional native TTL (>= 60s).
   *
   * Записывает сериализованную JSON-строку записи в Cloudflare KV с необязательным нативным TTL (>= 60с).
   * @param storageKey Full resolved KV key / Полный ключ KV
   * @param payload Serialized JSON entry string / Сериализованная JSON-строка записи
   * @param ttlMs Optional normalized TTL in milliseconds / Необязательный нормализованный TTL в миллисекундах
   */
  protected async writeRaw(
    storageKey: string,
    payload: string,
    ttlMs?: number
  ): Promise<void> {
    const nativeTtlSeconds = this.resolveNativeTtlSeconds(ttlMs)

    if (this.namespace) {
      await this.namespace.put(
        storageKey,
        payload,
        nativeTtlSeconds !== undefined ? { expirationTtl: nativeTtlSeconds } : undefined
      )
      return
    }

    const client = await this.getClient()

    await client.kv.namespaces.values.update(storageKey, {
      account_id: this.accountId,
      namespace_id: this.namespaceId,
      value: payload,
      ...(nativeTtlSeconds !== undefined && { expiration_ttl: nativeTtlSeconds })
    })
  }
}
