import { eq } from 'drizzle-orm'
import {
  getObjectWithoutKeys,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional-basic'

import { CMS_AUTH_ERROR_GROUP } from '../../media/errors/cmsAuthErrorCauseList'
import { sessions } from '../../media/schema/sessions'
import { CmsDbSystemStatusAbstract } from '../abstract/CmsDbSystemStatusAbstract'
import { CmsAuthToken } from '../auth/CmsAuthToken'
import { CmsDbQuery } from '../CmsDbQuery'
import { CmsVerification } from '../CmsVerification'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsSessionPublic } from '../../types/cmsAuthTypes'
import {
  type CmsDbUpdateValidator,
  type CmsSession,
  type CmsSessionMetadata,
  CmsSystemStatus
} from '../../types/cmsDbTypes'

/**
 * Represents a single server-side CMS authentication session entity and provides instance-level methods
 * for token lookup, expiration/revocation checks, sliding expiration updates, and safe public serialization without `tokenHash`.
 *
 * Представляет отдельную серверную сессию аутентификации CMS и предоставляет методы для поиска по токену,
 * проверки истечения/отзыва, скользящего продления и безопасной сериализации без `tokenHash`.
 */
export class CmsSessionItem extends CmsDbSystemStatusAbstract<
  typeof sessions,
  CmsSessionPublic,
  {
    getExpiresAt(): Date
    getIpAddress(): string | null
    getLastUsedAt(): Date | null
    getMetadata(): CmsSessionMetadata
    getRevokedAt(): Date | null
    getUserAgent(): string | null
    getUserId(): number
  }
> {
  /** ErrorCenter group name for session errors / Имя группы ошибок ErrorCenter для сессий */
  protected readonly errorGroup = CMS_AUTH_ERROR_GROUP

  /**
   * Initializes a session entity wrapper with optional record data and database instance manager.
   *
   * Инициализирует обёртку сессии с необязательными данными записи и менеджером БД.
   * @param data Optional session record snapshot / Необязательный снимок записи сессии
   * @param databaseInstance CMS database instance manager / Менеджер экземпляра базы данных CMS
   */
  constructor(
    data?: Partial<CmsSession>,
    databaseInstance?: CmsDbInstance
  ) {
    super(sessions, data, databaseInstance)
  }

  /**
   * Checks whether this session is persisted, active, not revoked, and not expired at the specified timestamp.
   *
   * Проверяет, что сессия сохранена, активна, не отозвана и не истекла на указанный момент времени.
   * @param now Reference timestamp (defaults to current time) / Опорная дата проверки (по умолчанию текущее время)
   * @returns True if the session is valid and usable / True, если сессия действительна
   */
  isActive(now: Date = new Date()): boolean {
    return this.hasId()
      && this.getSystemStatus() === CmsSystemStatus.active
      && !this.isRevoked()
      && !this.isExpired(now)
  }

  /**
   * Checks whether this session has expired at or before the specified timestamp.
   *
   * Проверяет, истёк ли срок действия сессии на указанный момент времени.
   * @param now Reference timestamp (defaults to current time) / Опорная дата проверки (по умолчанию текущее время)
   * @returns True if `expiresAt` is missing or in the past / True, если `expiresAt` отсутствует или уже наступил
   */
  isExpired(now: Date = new Date()): boolean {
    const expiresAt = this.getExpiresAt()
    if (!CmsSessionItem.isValidDate(expiresAt) || !CmsSessionItem.isValidDate(now)) {
      return true
    }

    return expiresAt.getTime() <= now.getTime()
  }

  /**
   * Checks whether this session has been explicitly revoked or marked inactive.
   *
   * Проверяет, была ли сессия принудительно отозвана или переведена в неактивный статус.
   * @returns True if revoked or not active / True, если сессия отозвана или неактивна
   */
  isRevoked(): boolean {
    return Boolean(this.getRevokedAt())
      || this.getSystemStatus() !== CmsSystemStatus.active
  }

  /**
   * Returns a shallow cloned public snapshot of the session record without `tokenHash` and with a cloned `metadata` object.
   *
   * Возвращает неглубокую публичную копию записи сессии без `tokenHash` и с клонированным объектом `metadata`.
   * @returns Public session record snapshot or undefined / Публичная копия записи сессии или undefined
   */
  override getData(): CmsSessionPublic | undefined {
    const data = super.getData()
    if (!data) {
      return undefined
    }

    const publicData = getObjectWithoutKeys(
      data as unknown as Record<string, unknown>,
      ['tokenHash']
    ) as unknown as CmsSessionPublic

    if (isObjectNotArray(publicData.metadata)) {
      return {
        ...publicData,
        metadata: { ...publicData.metadata }
      }
    }

    return publicData
  }

  /**
   * Returns the session expiration timestamp from the local snapshot.
   *
   * Возвращает дату истечения срока действия сессии из локального снимка.
   * @returns Expiration date or undefined / Дата истечения или undefined
   */
  getExpiresAt(): Date | undefined {
    return this.data?.expiresAt
  }

  /**
   * Returns the client IP address recorded for this session.
   *
   * Возвращает IP-адрес клиента, записанный для этой сессии.
   * @returns Client IP address, null, or undefined / IP-адрес клиента, null или undefined
   */
  getIpAddress(): string | null | undefined {
    return this.data?.ipAddress
  }

  /**
   * Returns the last activity timestamp recorded for this session.
   *
   * Возвращает дату последней активности, записанную для этой сессии.
   * @returns Last activity timestamp, null, or undefined / Дата последней активности, null или undefined
   */
  getLastUsedAt(): Date | null | undefined {
    return this.data?.lastUsedAt
  }

  /**
   * Returns a shallow copy of the session metadata from the local snapshot.
   *
   * Возвращает неглубокую копию метаданных сессии из локального снимка.
   * @returns Session metadata object or undefined / Объект метаданных сессии или undefined
   */
  getMetadata(): CmsSessionMetadata | undefined {
    return isObjectNotArray(this.data?.metadata)
      ? { ...this.data.metadata }
      : undefined
  }

  /**
   * Returns the revocation timestamp recorded for this session.
   *
   * Возвращает дату отзыва сессии из локального снимка.
   * @returns Revocation timestamp, null, or undefined / Дата отзыва, null или undefined
   */
  getRevokedAt(): Date | null | undefined {
    return this.data?.revokedAt
  }

  /**
   * Returns the client User-Agent header recorded for this session.
   *
   * Возвращает заголовок User-Agent клиента, записанный для этой сессии.
   * @returns Client User-Agent, null, or undefined / Заголовок User-Agent, null или undefined
   */
  getUserAgent(): string | null | undefined {
    return this.data?.userAgent
  }

  /**
   * Returns the owning user identifier from the local snapshot.
   *
   * Возвращает идентификатор пользователя-владельца сессии из локального снимка.
   * @returns User identifier or undefined / Идентификатор пользователя или undefined
   */
  getUserId(): number | undefined {
    return this.data?.userId
  }

  /**
   * Updates the local session snapshot by merging allowed partial fields (including `tokenHash` during creation) while ignoring forbidden columns and prototype keys.
   *
   * Обновляет локальный снимок сессии, объединяя разрешённые поля (включая `tokenHash` при создании) и игнорируя запрещённые колонки и ключи прототипа.
   * @param data Optional partial or full session record data / Необязательные частичные или полные данные сессии
   * @returns Current session item instance / Текущий экземпляр сессии
   */
  override setData(data?: Partial<CmsSession>): this {
    return super.setData(data)
  }

  /**
   * Builds and validates database insert values, re-attaching the internal draft `tokenHash`
   * stripped from public `getData()` so that it still passes column and required validation.
   *
   * Формирует и валидирует данные вставки в БД, подставляя внутренний черновой `tokenHash`,
   * скрытый в публичном `getData()`, чтобы он прошёл полную валидацию колонок и обязательных полей.
   * @param input Optional session creation payload / Необязательные данные для создания сессии
   * @returns Validated Drizzle insert payload / Валидированные поля для вставки
   */
  override buildCreateValues<TInput extends object = Partial<typeof sessions.$inferInsert>>(
    input?: TInput
  ): Partial<typeof sessions.$inferInsert> {
    const tokenHash = this.getTokenHash()

    if (
      !this.hasId()
      && tokenHash !== undefined
      && (!isObjectNotArray(input) || (input as Partial<CmsSession>).tokenHash === undefined)
    ) {
      return super.buildCreateValues({
        ...(isObjectNotArray(input) ? input : {}),
        tokenHash
      })
    }

    return super.buildCreateValues(input)
  }

  /**
   * Hashes a raw opaque session token via `CmsAuthToken.hash()` and loads the matching session record from the database.
   * Resets this item when the raw token is empty, blank, or not a string.
   *
   * Хэширует сырой непрозрачный токен через `CmsAuthToken.hash()` и загружает соответствующую запись сессии из БД.
   * Сбрасывает экземпляр, если переданный токен пуст или не является строкой.
   * @param rawToken Raw opaque session token from cookie / Сырой непрозрачный токен сессии из cookie
   * @returns Current session item instance / Текущий экземпляр сессии
   */
  async loadByToken(rawToken?: unknown): Promise<this> {
    const normalizedToken = isString(rawToken) ? rawToken.trim() : ''
    if (normalizedToken.length === 0) {
      return this.reset()
    }

    const tokenHash = await CmsAuthToken.hash(normalizedToken)

    return await this.loadByTokenHash(tokenHash)
  }

  /**
   * Loads a session record by its SHA-256 `tokenHash` from the database into the local snapshot.
   *
   * Загружает запись сессии по её SHA-256 хэшу `tokenHash` из базы данных в локальный снимок.
   * @param tokenHash SHA-256 hexadecimal token digest / Шестнадцатеричный SHA-256 хэш токена
   * @returns Current session item instance / Текущий экземпляр сессии
   */
  async loadByTokenHash(tokenHash?: unknown): Promise<this> {
    const normalizedHash = isString(tokenHash) ? tokenHash.trim() : ''
    if (normalizedHash.length === 0) {
      return this.reset()
    }

    this.data = await CmsDbQuery.findOne<CmsSessionPublic>(
      this.databaseInstance.get(),
      this.getBaseTable(),
      eq(sessions.tokenHash, normalizedHash),
      undefined,
      this.errorGroup
    )
    this.changedData = undefined
    this.relation?.reset()

    return this
  }

  /**
   * Marks this session as revoked (`revokedAt = now`, `systemStatus = deleted`) and persists the revocation to the database.
   *
   * Помечает сессию как отозванную (`revokedAt = now`, `systemStatus = deleted`) и сохраняет отзыв в базе данных.
   * @param now Revocation timestamp (defaults to current time) / Дата отзыва (по умолчанию текущее время)
   * @returns Current session item instance / Текущий экземпляр сессии
   */
  async revoke(now: Date = new Date()): Promise<this> {
    if (!this.hasId()) {
      return this
    }

    const effectiveNow = CmsSessionItem.isValidDate(now) ? now : new Date()

    return await this
      .setData({ revokedAt: effectiveNow })
      .softDelete()
      .update()
  }

  /**
   * Checks whether this session should be extended in the database according to the sliding refresh threshold.
   *
   * Проверяет, нужно ли продлить срок жизни сессии в БД согласно порогу скользящего обновления.
   * @param thresholdMs Minimum elapsed milliseconds since `lastUsedAt` (or `createdAt`) before touching DB / Минимальный интервал в мс с момента `lastUsedAt` (или `createdAt`) перед обновлением в БД
   * @param now Reference timestamp (defaults to current time) / Опорная дата проверки (по умолчанию текущее время)
   * @returns True if the session should be touched / True, если сессию следует обновить в БД
   */
  shouldExtend(
    thresholdMs: number,
    now: Date = new Date()
  ): boolean {
    if (!this.isActive(now)) {
      return false
    }

    const referenceDate = this.getLastUsedAt() ?? this.getCreatedAt()
    if (!CmsSessionItem.isValidDate(referenceDate)) {
      return true
    }

    const normalizedThreshold = Number.isFinite(thresholdMs)
      ? Math.max(0, thresholdMs)
      : 0

    return now.getTime() - referenceDate.getTime() >= normalizedThreshold
  }

  /**
   * Updates `lastUsedAt` (and optionally `expiresAt` for sliding expiration) and persists the change to the database.
   *
   * Обновляет `lastUsedAt` (и при необходимости `expiresAt` для скользящего продления) и сохраняет изменение в БД.
   * @param nextExpiresAt Optional extended expiration timestamp / Необязательная продлённая дата истечения
   * @param now Activity timestamp (defaults to current time) / Дата активности (по умолчанию текущее время)
   * @returns Current session item instance / Текущий экземпляр сессии
   */
  async touch(
    nextExpiresAt?: Date,
    now: Date = new Date()
  ): Promise<this> {
    if (!this.hasId()) {
      return this
    }

    const effectiveNow = CmsSessionItem.isValidDate(now) ? now : new Date()
    const payload: Partial<CmsSession> = {
      lastUsedAt: effectiveNow
    }

    if (CmsSessionItem.isValidDate(nextExpiresAt)) {
      payload.expiresAt = nextExpiresAt
    }

    return await this.setData(payload).update()
  }

  /**
   * Returns column validators for session create payloads.
   *
   * Возвращает валидаторы колонок для данных создания сессии.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getCreateValidators(),
      userId: (value) => {
        CmsVerification.isPositiveInteger(value)
        return value
      },
      tokenHash: value => CmsVerification.normalizeOptionalText(value, true),
      expiresAt: value => this.normalizeDate(value, true),
      lastUsedAt: value => this.normalizeDate(value, false),
      revokedAt: value => this.normalizeDate(value, false),
      ipAddress: value => CmsVerification.normalizeOptionalText(value),
      userAgent: value => CmsVerification.normalizeOptionalText(value),
      metadata: value => CmsVerification.normalizeMetadata<CmsSessionMetadata>(value)
    }
  }

  /**
   * Returns column names forbidden during session updates (`userId` and `tokenHash` are immutable after creation).
   *
   * Возвращает имена колонок, запрещённых к изменению при обновлении сессии (`userId` и `tokenHash` неизменяемы после создания).
   * @returns List of forbidden column names / Список запрещённых имён колонок
   */
  protected override getForbiddenUpdateColumns(): readonly string[] {
    return [
      ...super.getForbiddenUpdateColumns(),
      'userId',
      'tokenHash'
    ]
  }

  /**
   * Returns column names required during session creation (`userId`, `tokenHash`, `expiresAt`).
   *
   * Возвращает список колонок, обязательных при создании сессии (`userId`, `tokenHash`, `expiresAt`).
   * @returns List of required column names / Список обязательных имён колонок
   */
  protected override getRequiredCreateColumns(): readonly string[] {
    return [
      ...super.getRequiredCreateColumns(),
      'userId',
      'tokenHash',
      'expiresAt'
    ]
  }

  /**
   * Returns the internal `tokenHash` from the local snapshot for persistence without exposing it via `getData()`.
   *
   * Возвращает внутренний `tokenHash` из локального снимка для сохранения в БД без раскрытия через `getData()`.
   * @returns Stored token hash or undefined / Хэш токена или undefined
   */
  protected getTokenHash(): string | undefined {
    return (this.data as Partial<CmsSession> | undefined)?.tokenHash
  }

  /**
   * Returns column validators for session update payloads.
   *
   * Возвращает валидаторы колонок для данных обновления сессии.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getUpdateValidators(),
      expiresAt: value => this.normalizeDate(value, false),
      lastUsedAt: value => this.normalizeDate(value, false),
      revokedAt: value => this.normalizeDate(value, false),
      ipAddress: value => CmsVerification.normalizeOptionalText(value),
      userAgent: value => CmsVerification.normalizeOptionalText(value),
      metadata: value => CmsVerification.normalizeMetadata<CmsSessionMetadata>(value)
    }
  }

  /**
   * Checks whether the value is a valid non-NaN `Date` instance.
   *
   * Проверяет, является ли значение корректным экземпляром `Date` (не `NaN`).
   * @param value Candidate value / Проверяемое значение
   * @returns True if `value` is a valid `Date` / True, если `value` — корректная дата
   */
  protected static isValidDate(value: unknown): value is Date {
    return value instanceof Date && !Number.isNaN(value.getTime())
  }

  /**
   * Normalizes and validates a Date value for session timestamp columns.
   *
   * Нормализует и проверяет значение типа Date для колонок временных меток сессии.
   * @param value Raw timestamp value / Исходное значение даты
   * @param isRequired Whether a valid Date is required / Обязательна ли корректная дата
   * @returns Valid Date, null, or undefined / Корректная дата, null или undefined
   */
  protected normalizeDate(
    value: unknown,
    isRequired: boolean
  ): Date | null | undefined {
    if (value === undefined) {
      return undefined
    }

    if (value === null && !isRequired) {
      return null
    }

    const isValid = CmsSessionItem.isValidDate(value)
    CmsVerification.verify(
      isRequired,
      isValid,
      undefined,
      'invalid',
      { value }
    )

    return isValid ? new Date(value.getTime()) : undefined
  }
}
