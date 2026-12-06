import {
  ErrorCenterThrow,
  isString
} from '@dxtmisha/functional-basic'

import { CMS_AUTH_ERROR_GROUP } from '../../media/errors/cmsAuthErrorCauseList'
import { CmsPassword } from '../CmsPassword'
import { CmsVerification } from '../CmsVerification'
import { CmsUserItem } from '../tables/CmsUserItem'
import { CmsAuthRateLimiter } from './CmsAuthRateLimiter'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsAuthLoginOptions } from '../../types/cmsAuthTypes'

/** Dummy PBKDF2 hash used to equalize login response timing when a user does not exist / Фиктивный хэш PBKDF2 для выравнивания времени ответа при отсутствии пользователя */
const DUMMY_PASSWORD_HASH = 'pbkdf2$sha256$100000$00000000000000000000000000000000$0000000000000000000000000000000000000000000000000000000000000000'

/** Rate-limit key prefix for normalized login identifiers / Префикс ключа ограничения для нормализованных логинов и email */
const RATE_LIMIT_IDENTIFIER_PREFIX = 'login:id:'

/** Rate-limit key prefix for normalized client IP addresses / Префикс ключа ограничения для нормализованных IP-адресов */
const RATE_LIMIT_IP_PREFIX = 'login:ip:'

/**
 * Credential verifier and brute-force login guard for CMS authentication.
 * Resolves users by email or username, verifies passwords with timing-equalized dummy checks
 * for unknown accounts, validates active user status, and coordinates `CmsAuthRateLimiter` keys.
 *
 * Проверщик учётных данных и защитник от перебора для аутентификации CMS.
 * Ищет пользователей по email или логину, проверяет пароль с выравниванием времени ответа
 * для несуществующих учётных записей, проверяет активность аккаунта и управляет ключами `CmsAuthRateLimiter`.
 */
export class CmsAuthCredentials {
  /** Active rate limiter instance / Активный экземпляр ограничителя попыток */
  protected readonly rateLimiter: CmsAuthRateLimiter

  /** Whether brute-force rate limiting is enabled / Включено ли ограничение частоты неудачных попыток входа */
  protected readonly enableRateLimit: boolean

  /** Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS */
  protected readonly databaseInstance?: CmsDbInstance

  /**
   * Initializes a credential verifier with a rate limiter, enable flag, and optional database instance.
   *
   * Инициализирует проверщик учётных данных с ограничителем попыток, флагом включения и необязательным экземпляром БД.
   * @param rateLimiter Rate limiter instance for brute-force protection / Экземпляр ограничителя попыток для защиты от перебора
   * @param enableRateLimit Whether brute-force rate limiting is enabled (defaults to `true`) / Включено ли ограничение попыток входа (по умолчанию `true`)
   * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
   */
  constructor(
    rateLimiter: CmsAuthRateLimiter = new CmsAuthRateLimiter(),
    enableRateLimit: boolean = true,
    databaseInstance?: CmsDbInstance
  ) {
    this.rateLimiter = rateLimiter
    this.enableRateLimit = enableRateLimit
    this.databaseInstance = databaseInstance
  }

  /**
   * Returns whether brute-force rate limiting is enabled.
   *
   * Возвращает признак того, включено ли ограничение частоты попыток входа.
   * @returns True if rate limiting is enabled / True, если ограничение попыток включено
   */
  isRateLimitEnabled(): boolean {
    return this.enableRateLimit
  }

  /**
   * Returns the configured `CmsAuthRateLimiter` instance.
   *
   * Возвращает настроенный экземпляр `CmsAuthRateLimiter`.
   * @returns Active `CmsAuthRateLimiter` instance / Активный экземпляр `CmsAuthRateLimiter`
   */
  getRateLimiter(): CmsAuthRateLimiter {
    return this.rateLimiter
  }

  /**
   * Verifies login credentials (email or username and password), enforces rate limits,
   * checks active account status, and returns the authenticated `CmsUserItem`.
   * Throws `cms-auth:rateLimited`, `cms-auth:invalidCredentials`, or `cms-auth:accountInactive` on failure.
   *
   * Проверяет учётные данные входа (email или логин и пароль), применяет лимиты попыток,
   * проверяет активность учётной записи и возвращает аутентифицированный `CmsUserItem`.
   * Выбрасывает `cms-auth:rateLimited`, `cms-auth:invalidCredentials` или `cms-auth:accountInactive` при ошибке.
   * @param options Login credentials and optional client IP address / Учётные данные входа и необязательный IP-адрес клиента
   * @returns Verified active `CmsUserItem` / Проверенный активный экземпляр `CmsUserItem`
   */
  async verify(options: CmsAuthLoginOptions): Promise<CmsUserItem> {
    const rawIdentifier = isString(options.identifier) ? options.identifier.trim() : ''
    const normalizedIdentifier = rawIdentifier.toLowerCase()
    const rateLimitKeys = this.buildLoginRateLimitKeys(normalizedIdentifier, options.ipAddress)

    if (this.enableRateLimit) {
      await this.verifyRateLimitKeys(rateLimitKeys)
    }

    if (
      rawIdentifier.length === 0
      || !isString(options.password)
      || options.password.length === 0
    ) {
      await this.consumeRateLimitFailures(rateLimitKeys)
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'invalidCredentials'
      })
    }

    const userItem = await this.loadUserByIdentifier(rawIdentifier)
    const isPasswordValid = userItem.hasId() && userItem.hasPassword()
      ? await userItem.verifyPassword(options.password)
      : await this.verifyDummyPassword(options.password)

    if (!isPasswordValid || !userItem.hasId()) {
      await this.consumeRateLimitFailures(rateLimitKeys)
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'invalidCredentials'
      })
    }

    if (!userItem.isActive()) {
      await this.consumeRateLimitFailures(rateLimitKeys)
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'accountInactive',
        details: { userId: userItem.getId() }
      })
    }

    await this.resetRateLimitKeys(rateLimitKeys)

    return userItem
  }

  /**
   * Resets all applicable rate-limit keys after a successful credential check.
   *
   * Сбрасывает все применимые ключи ограничения после успешной проверки учётных данных.
   * @param keys Rate-limit keys / Ключи ограничения
   */
  protected async resetRateLimitKeys(keys: readonly string[]): Promise<void> {
    if (!this.enableRateLimit || keys.length === 0) {
      return
    }

    await Promise.all(keys.map(key => this.rateLimiter.resetKey(key)))
  }

  /**
   * Builds normalized rate-limit keys for login attempts based on identifier and optional IP address.
   *
   * Формирует нормализованные ключи ограничения частоты попыток входа по идентификатору и IP-адресу.
   * @param normalizedIdentifier Lowercase trimmed login identifier / Идентификатор входа в нижнем регистре
   * @param ipAddress Optional client IP address / Необязательный IP-адрес клиента
   * @returns List of rate-limit keys / Список ключей ограничения
   */
  protected buildLoginRateLimitKeys(
    normalizedIdentifier: string,
    ipAddress?: string | null
  ): string[] {
    const keys: string[] = []

    if (normalizedIdentifier.length > 0) {
      keys.push(`${RATE_LIMIT_IDENTIFIER_PREFIX}${normalizedIdentifier}`)
    }

    const normalizedIp = CmsVerification.normalizeOptionalText(ipAddress)
    if (normalizedIp) {
      keys.push(`${RATE_LIMIT_IP_PREFIX}${normalizedIp.toLowerCase()}`)
    }

    return keys
  }

  /**
   * Records a failed login attempt across all applicable rate-limit keys when rate limiting is enabled.
   *
   * Фиксирует неудачную попытку входа по всем применимым ключам, если включено ограничение попыток.
   * @param keys Rate-limit keys / Ключи ограничения
   */
  protected async consumeRateLimitFailures(keys: readonly string[]): Promise<void> {
    if (!this.enableRateLimit || keys.length === 0) {
      return
    }

    await Promise.all(keys.map(key => this.rateLimiter.consumeFailure(key)))
  }

  /**
   * Loads a user by email (when identifier contains `@`) or by username.
   *
   * Загружает пользователя по email (если идентификатор содержит `@`) или по логину.
   * @param identifier Trimmed user email or username / Очищенный email или логин пользователя
   * @returns Loaded `CmsUserItem` instance (may be empty if not found) / Загруженный экземпляр `CmsUserItem` (пустой, если не найден)
   */
  protected async loadUserByIdentifier(identifier: string): Promise<CmsUserItem> {
    const userItem = new CmsUserItem(undefined, this.databaseInstance)

    if (identifier.includes('@')) {
      return await userItem.loadByEmail(identifier)
    }

    return await userItem.loadByUsername(identifier)
  }

  /**
   * Executes a dummy password check to reduce timing discrepancies when a user record does not exist.
   *
   * Выполняет фиктивную проверку пароля для выравнивания времени ответа при отсутствии пользователя.
   * @param password Plain-text candidate password / Проверяемый пароль
   * @returns Always returns `false` / Всегда возвращает `false`
   */
  protected async verifyDummyPassword(password: string): Promise<boolean> {
    try {
      await CmsPassword.verify(password, DUMMY_PASSWORD_HASH)
    } catch {
      // Ignore format errors from custom password providers (e.g. Argon2) during dummy timing equalization
    }

    return false
  }

  /**
   * Verifies that none of the login rate-limit keys are currently locked out.
   *
   * Проверяет, что ни один из ключей ограничения попыток входа не находится в состоянии блокировки.
   * @param keys Rate-limit keys / Ключи ограничения
   */
  protected async verifyRateLimitKeys(keys: readonly string[]): Promise<void> {
    for (const key of keys) {
      await this.rateLimiter.verify(key)
    }
  }
}
