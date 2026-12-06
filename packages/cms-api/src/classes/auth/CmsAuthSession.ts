import {
  ErrorCenterThrow,
  isPositiveInteger
} from '@dxtmisha/functional-basic'

import { CMS_AUTH_ERROR_GROUP } from '../../media/errors/cmsAuthErrorCauseList'
import { CmsVerification } from '../CmsVerification'
import { CmsSessionItem } from '../tables/CmsSessionItem'
import { CmsSessionManager } from '../tables/CmsSessionManager'
import { CmsUserItem } from '../tables/CmsUserItem'
import { CmsAuthCookie } from './CmsAuthCookie'
import { CmsAuthToken } from './CmsAuthToken'
import type { CmsDbInstance } from '../CmsDbInstance'
import type {
  CmsAuthAuthenticateResult,
  CmsAuthLoginResult,
  CmsAuthLogoutAllResult,
  CmsAuthLogoutResult,
  CmsAuthResolveOptions,
  CmsAuthSessionConfig,
  CmsAuthSessionCreateOptions,
  CmsSessionPublic,
  CmsSessionPublicItem
} from '../../types/cmsAuthTypes'
import type { CmsUserJson } from '../../types/cmsUserTypes'

/** Default session lifetime in milliseconds (7 days) / Время жизни сессии по умолчанию в мс (7 дней) */
const DEFAULT_SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000

/** Default sliding refresh threshold in milliseconds (24 hours) / Порог скользящего продления сессии по умолчанию в мс (24 часа) */
const DEFAULT_SLIDING_REFRESH_THRESHOLD_MS = 24 * 60 * 60 * 1000

/**
 * Server-side session lifecycle manager for CMS authentication.
 * Handles creating opaque-token database sessions, resolving and extending sliding sessions,
 * listing active user sessions, and revoking individual or all sessions with IDOR protection.
 *
 * Менеджер жизненного цикла серверных сессий для аутентификации CMS.
 * Отвечает за создание сессий в БД с непрозрачными токенами, проверку и скользящее продление,
 * получение списка активных сессий пользователя и отзыв одной или всех сессий с защитой от IDOR.
 */
export class CmsAuthSession {
  /** Session cookie transport / Транспорт cookie сессии */
  protected readonly cookie: CmsAuthCookie

  /** Session lifetime in milliseconds / Время жизни сессии в миллисекундах */
  protected readonly sessionTtlMs: number

  /** Whether sliding expiration is enabled / Включено ли скользящее продление сессии */
  protected readonly slidingExpiration: boolean

  /** Minimum interval in milliseconds before extending a sliding session in DB / Минимальный интервал в мс перед обновлением скользящей сессии в БД */
  protected readonly slidingRefreshThresholdMs: number

  /** Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS */
  protected readonly databaseInstance?: CmsDbInstance

  /**
   * Initializes a server-side session lifecycle manager.
   *
   * Инициализирует менеджер жизненного цикла серверных сессий.
   * @param cookie Session cookie transport / Транспорт cookie сессии
   * @param config Session TTL and sliding expiration configuration / Конфигурация срока жизни и скользящего продления сессии
   * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
   */
  constructor(
    cookie: CmsAuthCookie = new CmsAuthCookie(),
    config: CmsAuthSessionConfig = {},
    databaseInstance?: CmsDbInstance
  ) {
    this.cookie = cookie
    this.sessionTtlMs = isPositiveInteger(config.sessionTtlMs)
      ? config.sessionTtlMs
      : DEFAULT_SESSION_TTL_MS
    this.slidingExpiration = config.slidingExpiration ?? true
    this.slidingRefreshThresholdMs = config.slidingRefreshThresholdMs === 0
      || isPositiveInteger(config.slidingRefreshThresholdMs)
      ? config.slidingRefreshThresholdMs
      : DEFAULT_SLIDING_REFRESH_THRESHOLD_MS
    this.databaseInstance = databaseInstance
  }

  /**
   * Returns the list of active (non-revoked, non-expired) public sessions for a user, flagging the caller's current session when provided.
   *
   * Возвращает список активных (неотозванных и неистёкших) публичных сессий пользователя с пометкой текущей сессии.
   * @param userId Target user identifier / Идентификатор пользователя
   * @param currentSessionId Optional caller session identifier / Необязательный ID текущей сессии
   * @returns Active public session items / Список активных публичных сессий
   */
  async getActiveSessions(
    userId: number,
    currentSessionId?: number
  ): Promise<CmsSessionPublicItem[]> {
    CmsVerification.isPositiveInteger(userId)

    const manager = new CmsSessionManager(this.databaseInstance)
      .setUserId(userId)
      .setOnlyActive(true)
    const items = await manager.getList()

    return items
      .map(item => item.getData())
      .filter((data): data is CmsSessionPublic => data !== undefined)
      .map(sessionData => ({
        ...sessionData,
        isCurrent: currentSessionId !== undefined && sessionData.id === currentSessionId
      }))
  }

  /**
   * Returns the configured `CmsAuthCookie` transport instance.
   *
   * Возвращает настроенный экземпляр транспорта `CmsAuthCookie`.
   * @returns Active `CmsAuthCookie` instance / Активный экземпляр `CmsAuthCookie`
   */
  getCookie(): CmsAuthCookie {
    return this.cookie
  }

  /**
   * Resolves and requires an active authenticated session, throwing `cms-auth:unauthorized` if missing, invalid, expired, revoked, or if the user is inactive.
   *
   * Разрешает и требует активную аутентифицированную сессию, выбрасывая `cms-auth:unauthorized` при её отсутствии, истечении, отзыве или неактивности пользователя.
   * @param options Optional explicit token or touch settings / Необязательные явный токен или настройки продления
   * @returns Authenticated user, session, and JSON payload / Аутентифицированный пользователь, сессия и JSON-данные
   */
  async authenticate(
    options: CmsAuthResolveOptions = {}
  ): Promise<CmsAuthAuthenticateResult> {
    const resolved = await this.resolve(options)

    if (!resolved) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'unauthorized'
      })
    }

    return resolved
  }

  /**
   * Creates a new opaque-token database session for a verified user, optionally updates `lastLoginAt`,
   * writes the `HttpOnly` session cookie via `CmsAuthCookie`, and returns the authenticated payload.
   *
   * Создаёт новую серверную сессию в БД с непрозрачным токеном для проверенного пользователя, при необходимости обновляет `lastLoginAt`,
   * записывает `HttpOnly` cookie через `CmsAuthCookie` и возвращает результат аутентификации.
   * @param userItem Verified active user entity / Проверенная активная сущность пользователя
   * @param options Optional client metadata and `updateLastLogin` flag / Необязательные метаданные клиента и флаг `updateLastLogin`
   * @param now Reference current timestamp / Текущая опорная дата
   * @returns Authenticated user, created session, and safe public JSON payload / Пользователь, созданная сессия и безопасные публичные JSON-данные
   */
  async create(
    userItem: CmsUserItem,
    options: CmsAuthSessionCreateOptions = {},
    now: Date = new Date()
  ): Promise<CmsAuthLoginResult> {
    const effectiveNow = CmsAuthSession.resolveDate(now)
    const expiresAt = new Date(effectiveNow.getTime() + this.sessionTtlMs)
    const rawToken = CmsAuthToken.generate()
    const tokenHash = await CmsAuthToken.hash(rawToken)

    const sessionItem = await new CmsSessionItem(undefined, this.databaseInstance)
      .setData({
        userId: userItem.getId(),
        tokenHash,
        expiresAt,
        lastUsedAt: effectiveNow,
        ipAddress: options.ipAddress ?? null,
        userAgent: options.userAgent ?? null,
        metadata: options.metadata
      })
      .create()

    if (options.updateLastLogin ?? true) {
      await userItem.setData({ lastLoginAt: effectiveNow }).update()
    }

    this.cookie.set(rawToken, expiresAt, effectiveNow)

    return await this.buildAuthResult(userItem, sessionItem)
  }

  /**
   * Revokes the current session resolved from `CmsAuthCookie` (or explicit token) and clears the session cookie.
   *
   * Отзывает текущую сессию из `CmsAuthCookie` (или по явному токену) и очищает cookie сессии.
   * @param options Optional explicit token / Необязательный явный токен
   * @returns Revocation status / Статус отзыва сессии
   */
  async logout(
    options: CmsAuthResolveOptions = {}
  ): Promise<CmsAuthLogoutResult> {
    const token = this.cookie.getToken(options.token)
    let revoked = false

    if (token) {
      const sessionItem = await new CmsSessionItem(undefined, this.databaseInstance)
        .loadByToken(token)

      if (sessionItem.hasId() && !sessionItem.isRevoked()) {
        await sessionItem.revoke()
        revoked = true
      }
    }

    this.cookie.clear()

    return {
      revoked
    }
  }

  /**
   * Revokes all active sessions for a user (sign out from all devices), optionally keeping a current session active.
   * Automatically clears the session cookie via `CmsAuthCookie` when `excludeSessionId` is not provided.
   *
   * Отзывает все активные сессии пользователя (выход со всех устройств), при необходимости оставляя текущую сессию.
   * Автоматически очищает cookie сессии через `CmsAuthCookie`, если `excludeSessionId` не передан.
   * @param userId Target user identifier / Идентификатор пользователя
   * @param excludeSessionId Optional current session ID to keep active / Необязательный ID текущей сессии, которую следует сохранить
   * @returns Count of revoked sessions / Количество отозванных сессий
   */
  async logoutAll(
    userId: number,
    excludeSessionId?: unknown
  ): Promise<CmsAuthLogoutAllResult> {
    const manager = new CmsSessionManager(this.databaseInstance)
    const revokedCount = await manager.revokeByUserId(userId, excludeSessionId)

    if (!CmsVerification.isPositiveInteger(excludeSessionId, false)) {
      this.cookie.clear()
    }

    return {
      revokedCount
    }
  }

  /**
   * Resolves an active authenticated session from `CmsAuthCookie` (or an explicit token).
   * Returns `undefined` if no valid active session or active user exists; extends sliding expiration and refreshes the cookie when enabled.
   *
   * Разрешает активную аутентифицированную сессию из `CmsAuthCookie` (или явного токена).
   * Возвращает `undefined`, если действительная сессия или активный пользователь не найдены; продлевает скользящую сессию и обновляет cookie при необходимости.
   * @param options Optional explicit token or touch settings / Необязательные явный токен или настройки продления
   * @returns Authenticated result or undefined / Результат аутентификации или undefined
   */
  async resolve(
    options: CmsAuthResolveOptions = {}
  ): Promise<CmsAuthAuthenticateResult | undefined> {
    const rawToken = this.cookie.getToken(options.token)
    if (!rawToken) {
      return undefined
    }

    const now = new Date()
    const sessionItem = await new CmsSessionItem(undefined, this.databaseInstance)
      .loadByToken(rawToken)

    if (!sessionItem.hasId() || !sessionItem.isActive(now)) {
      return undefined
    }

    const userItem = await new CmsUserItem(undefined, this.databaseInstance)
      .load(sessionItem.getUserId())

    if (!userItem.hasId() || !userItem.isActive()) {
      return undefined
    }

    if (
      this.slidingExpiration
      && !options.skipTouch
      && sessionItem.shouldExtend(this.slidingRefreshThresholdMs, now)
    ) {
      const nextExpiresAt = new Date(now.getTime() + this.sessionTtlMs)
      await sessionItem.touch(nextExpiresAt, now)
      this.cookie.set(rawToken, nextExpiresAt, now)
    }

    return await this.buildAuthResult(userItem, sessionItem)
  }

  /**
   * Revokes a specific session belonging to the specified user, preventing cross-user revocation (IDOR).
   *
   * Отзывает конкретную сессию, принадлежащую указанному пользователю, защищая от отзыва чужих сессий (IDOR).
   * @param userId Owner user identifier / Идентификатор пользователя-владельца
   * @param sessionId Target session identifier / Идентификатор отзываемой сессии
   * @returns True if the session was revoked / True, если сессия успешно отозвана
   */
  async revokeSession(
    userId: number,
    sessionId: number
  ): Promise<boolean> {
    CmsVerification.isPositiveInteger(userId)
    CmsVerification.isPositiveInteger(sessionId)

    const sessionItem = await new CmsSessionItem(undefined, this.databaseInstance)
      .load(sessionId)

    if (!sessionItem.hasId()) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'notFound',
        details: { sessionId }
      })
    }

    if (sessionItem.getUserId() !== userId) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'forbidden',
        details: { sessionId }
      })
    }

    if (sessionItem.isRevoked()) {
      return false
    }

    await sessionItem.revoke()

    return true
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
   * Serializes the authenticated user and session entities into the public response payload.
   *
   * Сериализует сущности аутентифицированного пользователя и сессии в публичную структуру ответа.
   * @param userItem Authenticated user entity / Сущность аутентифицированного пользователя
   * @param sessionItem Active session entity / Сущность активной сессии
   * @returns Serialized authentication result / Сериализованный результат аутентификации
   */
  protected async buildAuthResult(
    userItem: CmsUserItem,
    sessionItem: CmsSessionItem
  ): Promise<CmsAuthAuthenticateResult> {
    const userData = await userItem.toJSON() as CmsUserJson
    const sessionData = sessionItem.getData() as CmsSessionPublic

    return {
      user: userItem,
      session: sessionItem,
      data: {
        user: userData,
        session: sessionData
      }
    }
  }
}
