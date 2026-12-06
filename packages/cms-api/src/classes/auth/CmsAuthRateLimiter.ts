import { ErrorCenterThrow } from '@dxtmisha/functional-basic'
import { CMS_AUTH_ERROR_GROUP } from '../../media/errors/cmsAuthErrorCauseList'
import { CmsStorage } from '../CmsStorage'
import type {
  CmsAuthRateLimitRecord,
  CmsAuthRateLimitStatus
} from '../../types/cmsAuthTypes'

/** Default maximum failed authentication attempts before lockout / Максимальное число неудачных попыток до блокировки по умолчанию */
const DEFAULT_MAX_ATTEMPTS = 5

/** Default tracking window duration in milliseconds (15 minutes) / Длительность окна подсчёта попыток по умолчанию (15 минут) */
const DEFAULT_WINDOW_MS = 15 * 60 * 1000

/** Default lockout duration in milliseconds (15 minutes) / Длительность блокировки по умолчанию (15 минут) */
const DEFAULT_LOCKOUT_MS = 15 * 60 * 1000

/** Default logical `CmsStorage` group for auth rate limits / Логическая группа `CmsStorage` по умолчанию для лимитов аутентификации */
const DEFAULT_STORAGE_GROUP = 'auth:rate-limit'

/**
 * Framework-agnostic brute-force and lockout rate limiter for authentication endpoints.
 * Persists attempt counters and lockout windows in `CmsStorage` (with pluggable Redis / Nitro `useStorage` / in-memory backend).
 *
 * Независимый от фреймворка ограничитель частоты попыток входа и блокировки (lockout) для защиты от перебора.
 * Хранит счётчики попыток и интервалы блокировки в `CmsStorage` (с подключаемым Redis / Nitro `useStorage` / in-memory).
 */
export class CmsAuthRateLimiter {
  /**
   * Initializes a rate limiter with optional threshold and storage group parameters.
   *
   * Инициализирует ограничитель попыток с необязательными параметрами порогов и группы хранилища.
   * @param maxAttempts Maximum failed attempts before lockout (defaults to `5`) / Максимум неудачных попыток до блокировки (по умолчанию `5`)
   * @param windowMs Attempt tracking window duration in milliseconds (defaults to 15 minutes) / Длительность окна подсчёта попыток в миллисекундах (по умолчанию 15 минут)
   * @param lockoutMs Lockout duration in milliseconds once `maxAttempts` is reached (defaults to 15 minutes) / Длительность блокировки в миллисекундах при достижении `maxAttempts` (по умолчанию 15 минут)
   * @param storageGroup Logical `CmsStorage` group name (defaults to `'auth:rate-limit'`) / Логическая группа `CmsStorage` (по умолчанию `'auth:rate-limit'`)
   */
  constructor(
    protected readonly maxAttempts: number = DEFAULT_MAX_ATTEMPTS,
    protected readonly windowMs: number = DEFAULT_WINDOW_MS,
    protected readonly lockoutMs: number = DEFAULT_LOCKOUT_MS,
    protected readonly storageGroup: string = DEFAULT_STORAGE_GROUP
  ) {}

  /**
   * Checks whether a key is currently allowed to attempt authentication without mutating counters.
   *
   * Проверяет, разрешена ли попытка аутентификации для ключа без изменения счётчиков.
   * @param key Rate-limit key (e.g. `login:email` or `login:ip`) / Ключ ограничения (например, `login:email` или `login:ip`)
   * @param now Current timestamp in milliseconds (defaults to `Date.now()`) / Текущая временная метка в мс (по умолчанию `Date.now()`)
   * @returns True if allowed, otherwise false / True, если попытка разрешена, иначе false
   */
  async isAllowed(
    key: string,
    now: number = Date.now()
  ): Promise<boolean> {
    const status = await this.getStatus(key, now)

    return status.allowed
  }

  /**
   * Returns the current rate-limit status for a key without modifying attempt counters.
   *
   * Возвращает текущее состояние лимита для ключа без изменения счётчиков попыток.
   * @param key Rate-limit key / Ключ ограничения
   * @param now Current timestamp in milliseconds (defaults to `Date.now()`) / Текущая временная метка в мс (по умолчанию `Date.now()`)
   * @returns Current rate-limit status / Текущее состояние ограничения
   */
  async getStatus(
    key: string,
    now: number = Date.now()
  ): Promise<CmsAuthRateLimitStatus> {
    const record = await CmsStorage.get<CmsAuthRateLimitRecord>(key, this.storageGroup)

    if (!record) {
      return {
        allowed: true,
        remaining: this.maxAttempts,
        retryAfterMs: 0
      }
    }

    if (record.lockedUntil !== undefined && now < record.lockedUntil) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: record.lockedUntil - now,
        lockedUntil: record.lockedUntil
      }
    }

    if (record.lockedUntil !== undefined || now >= record.windowExpiresAt) {
      return {
        allowed: true,
        remaining: this.maxAttempts,
        retryAfterMs: 0
      }
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxAttempts - record.attempts),
      retryAfterMs: 0
    }
  }

  /**
   * Clears the rate-limit state for a specific key (typically called after a successful login).
   *
   * Сбрасывает состояние ограничений для указанного ключа (обычно вызывается после успешного входа).
   * @param key Rate-limit key / Ключ ограничения
   */
  async resetKey(key: string): Promise<void> {
    await CmsStorage.remove(key, this.storageGroup)
  }

  /**
   * Clears all rate-limit entries stored in `CmsStorage` under this limiter's group.
   *
   * Очищает все записи лимитов в `CmsStorage` в группе этого ограничителя.
   */
  async clear(): Promise<void> {
    await CmsStorage.clear(this.storageGroup)
  }

  /**
   * Records a failed authentication attempt for a key and locks it out once `maxAttempts` is reached.
   *
   * Фиксирует неудачную попытку аутентификации для ключа и активирует блокировку при достижении `maxAttempts`.
   * @param key Rate-limit key / Ключ ограничения
   * @param now Current timestamp in milliseconds (defaults to `Date.now()`) / Текущая временная метка в мс (по умолчанию `Date.now()`)
   * @returns Updated rate-limit status / Обновлённое состояние ограничения
   */
  async consumeFailure(
    key: string,
    now: number = Date.now()
  ): Promise<CmsAuthRateLimitStatus> {
    const existing = await CmsStorage.get<CmsAuthRateLimitRecord>(key, this.storageGroup)

    if (existing?.lockedUntil !== undefined && now < existing.lockedUntil) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: existing.lockedUntil - now,
        lockedUntil: existing.lockedUntil
      }
    }

    const isWindowActive = existing !== undefined
      && existing.lockedUntil === undefined
      && now < existing.windowExpiresAt

    const nextAttempts = isWindowActive ? existing.attempts + 1 : 1
    const windowExpiresAt = isWindowActive ? existing.windowExpiresAt : now + this.windowMs

    if (nextAttempts >= this.maxAttempts) {
      return await this.applyLockout(key, nextAttempts, windowExpiresAt, now)
    }

    return await this.recordAttempt(key, nextAttempts, windowExpiresAt, now)
  }

  /**
   * Verifies that a key is not currently locked out, throwing `cms-auth:rateLimited` via `ErrorCenterThrow` when blocked.
   *
   * Проверяет, не заблокирован ли ключ, выбрасывая `cms-auth:rateLimited` через `ErrorCenterThrow` при блокировке.
   * @param key Rate-limit key / Ключ ограничения
   * @param now Current timestamp in milliseconds (defaults to `Date.now()`) / Текущая временная метка в мс (по умолчанию `Date.now()`)
   * @returns Current allowed rate-limit status / Текущее разрешённое состояние ограничения
   */
  async verify(
    key: string,
    now: number = Date.now()
  ): Promise<CmsAuthRateLimitStatus> {
    const status = await this.getStatus(key, now)

    if (!status.allowed) {
      ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'rateLimited',
        details: {
          retryAfterMs: status.retryAfterMs,
          lockedUntil: status.lockedUntil
        }
      })
    }

    return status
  }

  /**
   * Activates a lockout for a key once `maxAttempts` is reached, saves it in `CmsStorage`, and returns the blocked status.
   *
   * Активирует блокировку ключа при достижении `maxAttempts`, сохраняет запись в `CmsStorage` и возвращает статус блокировки.
   * @param key Rate-limit key / Ключ ограничения
   * @param attempts Total failed attempts recorded / Общее число зафиксированных неудачных попыток
   * @param windowExpiresAt Current attempt window expiration timestamp (ms) / Временная метка окончания окна попыток (мс)
   * @param now Current timestamp in milliseconds / Текущая временная метка в мс
   * @returns Locked rate-limit status / Статус блокировки ограничения
   */
  protected async applyLockout(
    key: string,
    attempts: number,
    windowExpiresAt: number,
    now: number
  ): Promise<CmsAuthRateLimitStatus> {
    const lockedUntil = now + this.lockoutMs
    const lockedRecord: CmsAuthRateLimitRecord = {
      attempts,
      windowExpiresAt: Math.max(windowExpiresAt, lockedUntil),
      lockedUntil
    }

    await CmsStorage.set(key, lockedRecord, this.lockoutMs, this.storageGroup)

    return {
      allowed: false,
      remaining: 0,
      retryAfterMs: this.lockoutMs,
      lockedUntil
    }
  }

  /**
   * Saves an incremented failed-attempt record within the active window in `CmsStorage` and returns the allowed status.
   *
   * Сохраняет увеличенный счётчик неудачных попыток в рамках активного окна в `CmsStorage` и возвращает разрешённый статус.
   * @param key Rate-limit key / Ключ ограничения
   * @param attempts Updated failed attempt count / Обновлённое количество неудачных попыток
   * @param windowExpiresAt Attempt window expiration timestamp (ms) / Временная метка окончания окна попыток (мс)
   * @param now Current timestamp in milliseconds / Текущая временная метка в мс
   * @returns Allowed rate-limit status with remaining attempts / Разрешённый статус с остатком попыток
   */
  protected async recordAttempt(
    key: string,
    attempts: number,
    windowExpiresAt: number,
    now: number
  ): Promise<CmsAuthRateLimitStatus> {
    const nextRecord: CmsAuthRateLimitRecord = {
      attempts,
      windowExpiresAt
    }
    const remainingWindowMs = Math.max(1, windowExpiresAt - now)

    await CmsStorage.set(key, nextRecord, remainingWindowMs, this.storageGroup)

    return {
      allowed: true,
      remaining: Math.max(0, this.maxAttempts - attempts),
      retryAfterMs: 0
    }
  }
}
