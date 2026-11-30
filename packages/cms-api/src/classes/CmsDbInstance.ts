import {
  ErrorCenterThrow,
  isFilled,
  isFunction
} from '@dxtmisha/functional-basic'
import { CmsDbQuery } from './CmsDbQuery'
import { CMS_DB_ERROR_GROUP } from '../media/errors/cmsDbErrorCauseList'
import type { CmsDb } from '../types/cmsDbTypes'

/**
 * Manages a lazily created CMS Drizzle PostgreSQL database instance and its connection lifecycle.
 * Creates the underlying client on first access, caches it, and closes it when the connection URI changes or on explicit shutdown.
 *
 * Управляет лениво создаваемым экземпляром базы данных Drizzle PostgreSQL для CMS и жизненным циклом подключения.
 * Создаёт клиент при первом обращении, кэширует его и закрывает при смене строки подключения или явном завершении работы.
 */
export class CmsDbInstance {
  /** Cached Drizzle database instance / Кэшированный экземпляр базы данных Drizzle */
  private instance: CmsDb | undefined

  /** In-flight settled close barrier promise / Активный промис ожидания завершения закрытия соединения */
  private closingPromise: Promise<void> | undefined

  /**
   * Creates a database instance manager.
   *
   * Создаёт менеджер экземпляра базы данных.
   * @param connectionString Optional PostgreSQL connection URI / Необязательная строка подключения PostgreSQL
   */
  constructor(
    private connectionString?: string
  ) {}

  /**
   * Checks whether the database instance has already been created.
   *
   * Проверяет, был ли уже создан экземпляр базы данных.
   * @returns True if initialized / True, если экземпляр инициализирован
   */
  has(): boolean {
    return this.instance !== undefined
  }

  /**
   * Returns the managed CMS database instance, creating it lazily when needed.
   *
   * Возвращает управляемый экземпляр базы данных CMS, лениво создавая его при необходимости.
   * @returns Typed Drizzle database instance / Типизированный экземпляр базы данных Drizzle
   */
  get(): CmsDb {
    if (!this.instance) {
      if (!isFilled(this.connectionString)) {
        return ErrorCenterThrow.on({
          group: CMS_DB_ERROR_GROUP,
          code: 'connection'
        })
      }

      this.instance = CmsDbQuery.create(this.connectionString)
    }

    return this.instance
  }

  /**
   * Updates the PostgreSQL connection URI.
   *
   * Обновляет строку подключения PostgreSQL.
   * @param connectionString PostgreSQL connection URI / Строка подключения PostgreSQL
   * @returns Current instance for chaining / Текущий экземпляр для цепочки вызовов
   */
  setConnectionString(connectionString?: string): this {
    if (this.connectionString !== connectionString) {
      this.connectionString = connectionString
      void this.close().catch(() => undefined)
    }

    return this
  }

  /**
   * Closes the PostgreSQL client connection for the managed CMS database instance.
   * Waits for any in-flight background close and routes client shutdown errors through ErrorCenterThrow.
   *
   * Закрывает соединение клиента PostgreSQL для управляемого экземпляра базы данных CMS.
   * Дожидается завершения активного фонового закрытия и маршрутизирует ошибки закрытия клиента через ErrorCenterThrow.
   * @returns Promise resolved when the client connection is closed / Промис, завершающийся после закрытия соединения клиента
   */
  async close(): Promise<void> {
    const previousClosing = this.closingPromise

    if (!this.instance) {
      await previousClosing
      return
    }

    const instance = this.instance
    this.instance = undefined

    const currentClosing = this.closeInstance(instance)
    const currentSettled = currentClosing.catch(() => undefined)
    const settledClosing = previousClosing
      ? Promise.all([previousClosing, currentSettled]).then(() => undefined)
      : currentSettled

    this.closingPromise = settledClosing
    void settledClosing.then(() => {
      if (this.closingPromise === settledClosing) {
        this.closingPromise = undefined
      }
    })

    await currentClosing
    await previousClosing
  }

  /**
   * Closes the underlying PostgreSQL client of a detached database instance.
   *
   * Закрывает базовый клиент PostgreSQL отсоединённого экземпляра базы данных.
   * @param instance Detached Drizzle database instance / Отсоединённый экземпляр базы данных Drizzle
   * @returns Promise resolved when the client has closed / Промис, завершающийся после закрытия клиента
   */
  private async closeInstance(instance: CmsDb): Promise<void> {
    const client = instance.$client

    if (isFunction(client?.end)) {
      try {
        await client.end()
      } catch (error) {
        ErrorCenterThrow.handle(
          {
            group: CMS_DB_ERROR_GROUP,
            code: 'connection',
            message: 'Failed to close the database connection.'
          },
          error
        )
      }
    }
  }
}
