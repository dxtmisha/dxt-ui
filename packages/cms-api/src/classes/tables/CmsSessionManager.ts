import {
  and,
  eq,
  getTableColumns,
  gt,
  isNull,
  lte,
  ne,
  type SQL
} from 'drizzle-orm'
import type { PgColumn, SelectedFields } from 'drizzle-orm/pg-core'

import { CMS_AUTH_ERROR_GROUP } from '../../media/errors/cmsAuthErrorCauseList'
import { sessions } from '../../media/schema/sessions'
import { CmsDbListSystemStatusAbstract } from '../abstract/CmsDbListSystemStatusAbstract'
import { CmsDbQuery } from '../CmsDbQuery'
import { CmsVerification } from '../CmsVerification'
import { CmsSessionItem } from './CmsSessionItem'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsSessionPublic } from '../../types/cmsAuthTypes'
import { CmsSystemStatus } from '../../types/cmsDbTypes'

/** Public session table columns excluding token hash / Публичные колонки таблицы сессий без хэша токена */
const { tokenHash: _tokenHash, ...SESSION_PUBLIC_COLUMNS } = /* #__PURE__ */ getTableColumns(sessions)

/**
 * Manages server-side CMS authentication session collections: querying active user sessions without exposing `tokenHash`,
 * bulk-revoking user sessions (sign out all devices), and pruning expired session rows.
 *
 * Класс для управления коллекцией серверных сессий аутентификации CMS: выборка активных сессий пользователя без `tokenHash`,
 * массовый отзыв сессий (выход со всех устройств) и очистка истёкших записей.
 */
export class CmsSessionManager extends CmsDbListSystemStatusAbstract<
  typeof sessions,
  CmsSessionPublic,
  CmsSessionItem,
  CmsSessionPublic
> {
  /** ErrorCenter group name for session errors / Имя группы ошибок ErrorCenter для сессий */
  protected readonly errorGroup = CMS_AUTH_ERROR_GROUP

  /** Selected columns map defaulting to public session columns without `tokenHash` / Набор выбираемых колонок по умолчанию без `tokenHash` */
  protected override select?: SelectedFields = SESSION_PUBLIC_COLUMNS

  /** Optional owning user ID filter / Необязательный фильтр по ID пользователя */
  protected userId?: number

  /** Whether to filter strictly to active, non-revoked, non-expired sessions / Фильтровать ли только активные, неотозванные и неистёкшие сессии */
  protected onlyActive: boolean = false

  /**
   * Initializes the session manager with an optional CmsDbInstance.
   *
   * Инициализирует менеджер сессий с необязательным экземпляром CmsDbInstance.
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    databaseInstance?: CmsDbInstance
  ) {
    super(sessions, databaseInstance)
  }

  /**
   * Checks whether the active-only session filter is enabled.
   *
   * Проверяет, включён ли фильтр только активных сессий.
   * @returns True if filtering only active non-expired sessions / True, если включён фильтр только активных неистёкших сессий
   */
  isOnlyActive(): boolean {
    return this.onlyActive
  }

  /**
   * Returns the active `userId` filter, or undefined when unfiltered.
   *
   * Возвращает активный фильтр `userId` или undefined при его отсутствии.
   * @returns Filtered user identifier or undefined / Идентификатор пользователя или undefined
   */
  getUserId(): number | undefined {
    return this.userId
  }

  /**
   * Returns the combined SQL WHERE predicate including `userId` and active-only filters when set.
   *
   * Возвращает объединённый SQL-предикат WHERE с учётом фильтров `userId` и активности.
   * @returns Combined SQL predicate or undefined / Объединённый SQL-предикат или undefined
   */
  override getWhereCondition(): SQL | undefined {
    const conditions: Array<SQL | undefined> = [
      super.getWhereCondition()
    ]

    if (this.userId !== undefined) {
      conditions.push(eq(sessions.userId, this.userId))
    }

    if (this.onlyActive) {
      conditions.push(
        eq(sessions.systemStatus, CmsSystemStatus.active),
        isNull(sessions.revokedAt),
        gt(sessions.expiresAt, new Date())
      )
    }

    return this.combineWhereConditions(...conditions)
  }

  /**
   * Enables or disables filtering strictly to active, non-revoked, non-expired sessions.
   *
   * Включает или отключает фильтрацию только по активным, неотозванным и неистёкшим сессиям.
   * @param onlyActive Whether to return only active sessions / Возвращать ли только активные сессии
   * @returns Current session manager instance / Текущий экземпляр менеджера сессий
   */
  setOnlyActive(onlyActive: boolean = true): this {
    this.onlyActive = onlyActive

    return this
  }

  /**
   * Sets the selected columns map for list queries, restoring public columns without `tokenHash` when undefined is passed.
   *
   * Задаёт карту выбираемых колонок для запросов списка или восстанавливает публичный набор без `tokenHash` при передаче undefined.
   * @param select Optional selected columns map / Необязательный набор выбираемых колонок
   * @returns Current session manager instance / Текущий экземпляр менеджера сессий
   */
  override setSelect(select?: SelectedFields): this {
    return super.setSelect(select ?? SESSION_PUBLIC_COLUMNS)
  }

  /**
   * Sets the `userId` filter for list queries, or clears it when undefined or invalid.
   *
   * Устанавливает фильтр по `userId` для запросов списка или сбрасывает его при передаче undefined.
   * @param userId Target user identifier / Идентификатор пользователя
   * @returns Current session manager instance / Текущий экземпляр менеджера сессий
   */
  setUserId(userId?: unknown): this {
    this.userId = CmsVerification.isPositiveInteger(userId, false)
      ? userId
      : undefined

    return this
  }

  /**
   * Resets all session filters and inherited list query state.
   *
   * Сбрасывает все фильтры сессий и унаследованное состояние запроса списка.
   * @returns Current session manager instance / Текущий экземпляр менеджера сессий
   */
  override reset(): this {
    this.userId = undefined
    this.onlyActive = false

    return super.reset()
  }

  /**
   * Permanently deletes expired session rows (`expiresAt <= now`) from the database and returns the count of removed records.
   *
   * Безвозвратно удаляет истёкшие записи сессий (`expiresAt <= now`) из базы данных и возвращает количество удалённых строк.
   * @param now Reference timestamp (defaults to current time) / Опорная дата очистки (по умолчанию текущее время)
   * @returns Number of deleted expired session rows / Количество удалённых истёкших сессий
   */
  async deleteExpired(now: Date = new Date()): Promise<number> {
    const effectiveNow = CmsSessionManager.resolveDate(now)

    return await CmsDbQuery.execute(
      async () => {
        const deletedRows = await this.databaseInstance.get()
          .delete(sessions)
          .where(lte(sessions.expiresAt, effectiveNow))
          .returning({ id: sessions.id })

        return deletedRows.length
      },
      'delete',
      this.errorGroup
    )
  }

  /**
   * Revokes all active sessions for a given user (e.g. sign out all devices, password reset, or role revocation).
   * Optionally keeps a single session active when `excludeSessionId` is specified.
   *
   * Отзывает все активные сессии указанного пользователя (выход со всех устройств, смена пароля или отзыв прав).
   * При передаче `excludeSessionId` оставляет указанную текущую сессию активной.
   * @param userId Target user identifier / Идентификатор пользователя
   * @param excludeSessionId Optional session ID to exclude from revocation / Необязательный ID сессии, которую нужно оставить активной
   * @param now Revocation timestamp (defaults to current time) / Дата отзыва (по умолчанию текущее время)
   * @returns Number of revoked session rows / Количество отозванных сессий
   */
  async revokeByUserId(
    userId: number,
    excludeSessionId?: unknown,
    now: Date = new Date()
  ): Promise<number> {
    CmsVerification.isPositiveInteger(userId)

    const effectiveNow = CmsSessionManager.resolveDate(now)
    const predicates: SQL[] = [
      eq(sessions.userId, userId),
      eq(sessions.systemStatus, CmsSystemStatus.active),
      isNull(sessions.revokedAt)
    ]

    if (CmsVerification.isPositiveInteger(excludeSessionId, false)) {
      predicates.push(ne(sessions.id, excludeSessionId))
    }

    return await CmsDbQuery.execute(
      async () => {
        const updatedRows = await this.databaseInstance.get()
          .update(sessions)
          .set({
            revokedAt: effectiveNow,
            systemStatus: CmsSystemStatus.deleted,
            updatedAt: effectiveNow
          })
          .where(and(...predicates))
          .returning({ id: sessions.id })

        return updatedRows.length
      },
      'update',
      this.errorGroup
    )
  }

  /**
   * Returns a valid `Date` instance, falling back to the current timestamp when `value` is invalid.
   *
   * Возвращает корректный экземпляр `Date`, подставляя текущее время при невалидном значении `value`.
   * @param value Candidate Date instance / Проверяемый экземпляр Date
   * @returns Valid Date instance / Корректный экземпляр Date
   */
  protected static resolveDate(value: Date): Date {
    return value instanceof Date && !Number.isNaN(value.getTime())
      ? value
      : new Date()
  }

  /**
   * Returns searchable text columns for the sessions table (`ipAddress`, `userAgent`).
   *
   * Возвращает текстовые колонки для поиска по таблице сессий (`ipAddress`, `userAgent`).
   * @returns Searchable text columns / Колонки для текстового поиска
   */
  protected override getSearchColumns(): readonly PgColumn[] {
    return [sessions.ipAddress, sessions.userAgent]
  }

  /**
   * Wraps a plain public session record into a `CmsSessionItem` instance.
   *
   * Оборачивает публичную запись сессии в экземпляр `CmsSessionItem`.
   * @param sessionRecord Public session database record / Публичная запись сессии из базы данных
   * @returns Wrapped `CmsSessionItem` instance / Экземпляр `CmsSessionItem`
   */
  protected wrapItem(sessionRecord: CmsSessionPublic): CmsSessionItem {
    return new CmsSessionItem(sessionRecord, this.databaseInstance)
  }
}
