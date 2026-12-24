import {
  applyTemplate,
  ErrorCenter,
  ErrorCenterError,
  ErrorCenterThrow,
  GeoIntl,
  isFunction,
  isObjectNotArray,
  isPositiveInteger,
  isPrototypeKey,
  isString,
  Translate
} from '@dxtmisha/functional-basic'

import { CMS_AUTH_ERROR_GROUP } from '../../media/errors/cmsAuthErrorCauseList'
import { CMS_EMAIL_ERROR_GROUP } from '../../media/errors/cmsEmailErrorCauseList'
import { CMS_PASSWORD_ERROR_GROUP } from '../../media/errors/cmsPasswordErrorCauseList'
import { CMS_SMS_ERROR_GROUP } from '../../media/errors/cmsSmsErrorCauseList'
import { CMS_VERIFICATION_ERROR_GROUP } from '../../media/errors/cmsVerificationErrorCauseList'
import { CmsEmail } from '../CmsEmail'
import { CmsPassword } from '../CmsPassword'
import { CmsSms } from '../CmsSms'
import { CmsStorage } from '../CmsStorage'
import { CmsVerification } from '../CmsVerification'
import { CmsSessionManager } from '../tables/CmsSessionManager'
import { CmsUserItem } from '../tables/CmsUserItem'
import { CmsAuthRateLimiter } from './CmsAuthRateLimiter'
import { CmsAuthToken } from './CmsAuthToken'
import type { CmsDbInstance } from '../CmsDbInstance'
import type { CmsAuthRateLimitOptions } from '../../types/cmsAuthTypes'
import type {
  CmsEmailMessage,
  CmsSmsMessage
} from '../../types/cmsNotificationTypes'
import {
  type CmsPasswordResetActiveIndex,
  CmsPasswordResetChannel,
  type CmsPasswordResetChannelInput,
  type CmsPasswordResetConfig,
  type CmsPasswordResetConfirmOptions,
  type CmsPasswordResetConfirmResult,
  type CmsPasswordResetEmailContext,
  type CmsPasswordResetRecord,
  type CmsPasswordResetRequestOptions,
  type CmsPasswordResetRequestResult,
  type CmsPasswordResetSmsContext,
  type CmsPasswordResetVerifyOptions,
  type CmsPasswordResetVerifyResult
} from '../../types/cmsPasswordResetTypes'
import type { CmsUserPublic } from '../../types/cmsUserTypes'

/** Default logical `CmsStorage` group for password reset records / Логическая группа `CmsStorage` по умолчанию для записей сброса пароля */
const DEFAULT_STORAGE_GROUP = 'auth:password-reset'

/** Default logical `CmsStorage` group for password reset rate limits / Логическая группа `CmsStorage` по умолчанию для лимитов сброса пароля */
const DEFAULT_RATE_LIMIT_STORAGE_GROUP = 'auth:password-reset-rate-limit'

/** Default notification group passed to `CmsEmail` and `CmsSms` / Логическая группа уведомлений по умолчанию для `CmsEmail` и `CmsSms` */
const DEFAULT_NOTIFICATION_GROUP = 'auth:password-reset'

/** Default email reset token lifetime in milliseconds (30 minutes) / Время жизни email-токена сброса по умолчанию (30 минут) */
const DEFAULT_EMAIL_TOKEN_TTL_MS = 30 * 60 * 1000

/** Default SMS reset code lifetime in milliseconds (10 minutes) / Время жизни SMS-кода сброса по умолчанию (10 минут) */
const DEFAULT_SMS_CODE_TTL_MS = 10 * 60 * 1000

/** Default email reset token byte length (256 bits) / Длина случайных байтов email-токена по умолчанию (256 бит) */
const DEFAULT_TOKEN_BYTE_LENGTH = 32

/** Minimum allowed email token byte length (128 bits) / Минимальная длина случайных байтов email-токена (128 бит) */
const MIN_TOKEN_BYTE_LENGTH = 16

/** Maximum allowed email token byte length / Максимальная длина случайных байтов email-токена */
const MAX_TOKEN_BYTE_LENGTH = 128

/** Default SMS numeric code digit length / Длина цифрового SMS-кода по умолчанию */
const DEFAULT_SMS_CODE_LENGTH = 6

/** Minimum allowed SMS numeric code digit length / Минимальная длина цифрового SMS-кода */
const MIN_SMS_CODE_LENGTH = 4

/** Maximum allowed SMS numeric code digit length / Максимальная длина цифрового SMS-кода */
const MAX_SMS_CODE_LENGTH = 10

/** Default maximum failed attempts per SMS reset code / Максимум неудачных попыток ввода SMS-кода по умолчанию */
const DEFAULT_MAX_CODE_ATTEMPTS = 5

/** Default resend cooldown in milliseconds (30 minutes) / Минимальная пауза перед повторным запросом сброса (30 минут) */
const DEFAULT_RESEND_COOLDOWN_MS = 30 * 60 * 1000

/** Default minimum password length required on reset / Минимальная длина нового пароля при сбросе по умолчанию */
const DEFAULT_MIN_PASSWORD_LENGTH = 8

/** Milliseconds in one minute / Количество миллисекунд в одной минуте */
const MS_IN_MINUTE = 60 * 1000

/** Upper bound for unbiased byte rejection sampling modulo 10 / Верхняя граница байта для равномерного выбора цифры без смещения по модулю 10 */
const UNBIASED_DECIMAL_BYTE_LIMIT = 250

/** Storage key prefix for email token records / Префикс ключа хранилища для записей email-токенов */
const EMAIL_TOKEN_KEY_PREFIX = 'token:email:'

/** Storage key prefix for SMS code records / Префикс ключа хранилища для записей SMS-кодов */
const SMS_CODE_KEY_PREFIX = 'code:sms:'

/** Storage key prefix for active reset pointers / Префикс ключа хранилища для указателей активного сброса */
const ACTIVE_INDEX_KEY_PREFIX = 'active:'

/** Storage key prefix for resend cooldown records / Префикс ключа хранилища для записей задержки повторной отправки */
const COOLDOWN_KEY_PREFIX = 'cooldown:'

/** Rate-limit key prefix for request identifier buckets / Префикс ключа лимита для идентификатора запроса */
const RATE_LIMIT_REQUEST_IDENTIFIER_PREFIX = 'reset:request:id:'

/** Rate-limit key prefix for request IP buckets / Префикс ключа лимита для IP-адреса запроса */
const RATE_LIMIT_REQUEST_IP_PREFIX = 'reset:request:ip:'

/** Rate-limit key prefix for confirm phone buckets / Префикс ключа лимита для телефона при подтверждении */
const RATE_LIMIT_CONFIRM_PHONE_PREFIX = 'reset:confirm:sms:'

/** Rate-limit key prefix for confirm IP buckets / Префикс ключа лимита для IP-адреса при подтверждении */
const RATE_LIMIT_CONFIRM_IP_PREFIX = 'reset:confirm:ip:'

/** Matches control characters unsafe in email subjects / Совпадает с управляющими символами, небезопасными в теме письма */
const REGEXP_CONTROL_CHARS = /[\r\n\0]+/g

/** Stored resend cooldown state / Сохранённое состояние паузы повторной отправки */
interface CmsPasswordResetCooldownRecord {
  /** Timestamp (ms) when the next request is allowed / Временная метка (мс), после которой разрешён повторный запрос */
  expiresAt: number
}

/** Resolved active password reset record paired with its owning user / Проверенная активная запись сброса пароля с владельцем */
interface CmsPasswordResetResolvedRecord {
  /** Validated reset record from `CmsStorage` / Проверенная запись сброса из `CmsStorage` */
  record: CmsPasswordResetRecord
  /** Storage key where the reset record lives / Ключ записи в `CmsStorage` */
  storageKey: string
  /** Active owning user entity / Активная сущность пользователя-владельца */
  userItem: CmsUserItem
  /** Rate-limit keys associated with this verification attempt / Ключи ограничения частоты для данной попытки проверки */
  rateLimitKeys: string[]
}

/**
 * Framework-agnostic password reset orchestrator supporting both email (opaque URL-safe tokens)
 * and SMS (one-time numeric OTP codes) delivery via `CmsEmail` and `CmsSms`.
 *
 * Security guarantees:
 * - Only SHA-256 digests are persisted in `CmsStorage` (raw tokens/codes never touch storage).
 * - Request responses never reveal whether an account exists or is active (anti-enumeration).
 * - Resend cooldowns, per-identifier/per-IP rate limits, and per-SMS-code attempt limits prevent abuse and brute force.
 * - Requesting a new token/code supersedes the previous one for that channel, and confirming invalidates all active tokens/codes.
 * - Existing user sessions are revoked after a successful password change by default.
 *
 * Независимый от серверного фреймворка оркестратор сброса пароля через email (непрозрачные Base64URL-токены)
 * и SMS (одноразовые цифровые OTP-коды) с доставкой через `CmsEmail` и `CmsSms`.
 */
export class CmsAuthPasswordReset {
  /** Global default configuration applied via `CmsAuthPasswordReset.init()` / Глобальная конфигурация по умолчанию */
  protected static defaultConfig: CmsPasswordResetConfig = {}

  /** Shared default rate limiter instance / Общий экземпляр ограничителя попыток по умолчанию */
  protected static defaultRateLimiter: CmsAuthRateLimiter | undefined

  /** Merged instance configuration / Объединённая конфигурация экземпляра */
  protected readonly config: CmsPasswordResetConfig

  /** Logical `CmsStorage` group for password reset records / Логическая группа `CmsStorage` для записей сброса пароля */
  protected readonly storageGroup: string

  /** Email reset token lifetime in milliseconds / Время жизни email-токена в миллисекундах */
  protected readonly emailTokenTtlMs: number

  /** SMS reset code lifetime in milliseconds / Время жизни SMS-кода в миллисекундах */
  protected readonly smsCodeTtlMs: number

  /** Random byte length for email opaque tokens / Длина случайных байтов email-токена */
  protected readonly tokenByteLength: number

  /** Digit length for SMS numeric codes / Длина цифрового SMS-кода */
  protected readonly smsCodeLength: number

  /** Maximum failed verification attempts per SMS code / Максимум неудачных попыток ввода SMS-кода */
  protected readonly maxCodeAttempts: number

  /** Minimum delay between consecutive reset requests in milliseconds / Минимальная пауза между повторными запросами сброса в мс */
  protected readonly resendCooldownMs: number

  /** Minimum required length for the new password / Минимальная длина нового пароля */
  protected readonly minPasswordLength: number

  /** Whether to revoke all active sessions after password reset / Отзывать ли все активные сессии после сброса пароля */
  protected readonly revokeSessions: boolean

  /** Whether brute-force and abuse rate limiting is enabled / Включено ли ограничение частоты попыток */
  protected readonly enableRateLimit: boolean

  /** Active rate limiter instance / Активный экземпляр ограничителя попыток */
  protected readonly rateLimiter: CmsAuthRateLimiter

  /** Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS */
  protected readonly databaseInstance?: CmsDbInstance

  /**
   * Initializes a password reset orchestrator by merging global defaults from `CmsAuthPasswordReset.init()` with optional per-instance overrides.
   *
   * Инициализирует оркестратор сброса пароля, объединяя глобальные настройки из `CmsAuthPasswordReset.init()` с локальными переопределениями.
   * @param config Optional password reset configuration overrides / Необязательные переопределения конфигурации сброса пароля
   * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
   */
  constructor(
    config: CmsPasswordResetConfig = {},
    databaseInstance?: CmsDbInstance
  ) {
    const mergedConfig: CmsPasswordResetConfig = {
      ...CmsAuthPasswordReset.mergeDefined(CmsAuthPasswordReset.defaultConfig, config),
      rateLimitOptions: CmsAuthPasswordReset.mergeDefined(
        CmsAuthPasswordReset.defaultConfig.rateLimitOptions,
        config.rateLimitOptions
      )
    }

    this.config = mergedConfig
    this.storageGroup = CmsVerification.normalizeGroup(mergedConfig.storageGroup) ?? DEFAULT_STORAGE_GROUP
    this.emailTokenTtlMs = CmsVerification.normalizeTtlMs(mergedConfig.emailTokenTtlMs) ?? DEFAULT_EMAIL_TOKEN_TTL_MS
    this.smsCodeTtlMs = CmsVerification.normalizeTtlMs(mergedConfig.smsCodeTtlMs) ?? DEFAULT_SMS_CODE_TTL_MS
    this.tokenByteLength = CmsAuthPasswordReset.clampInteger(
      mergedConfig.tokenByteLength,
      MIN_TOKEN_BYTE_LENGTH,
      MAX_TOKEN_BYTE_LENGTH,
      DEFAULT_TOKEN_BYTE_LENGTH
    )
    this.smsCodeLength = CmsAuthPasswordReset.clampInteger(
      mergedConfig.smsCodeLength,
      MIN_SMS_CODE_LENGTH,
      MAX_SMS_CODE_LENGTH,
      DEFAULT_SMS_CODE_LENGTH
    )
    this.maxCodeAttempts = isPositiveInteger(mergedConfig.maxCodeAttempts)
      ? mergedConfig.maxCodeAttempts
      : DEFAULT_MAX_CODE_ATTEMPTS
    this.resendCooldownMs = CmsAuthPasswordReset.normalizeCooldownMs(mergedConfig.resendCooldownMs)
    this.minPasswordLength = isPositiveInteger(mergedConfig.minPasswordLength)
      ? mergedConfig.minPasswordLength
      : DEFAULT_MIN_PASSWORD_LENGTH
    this.revokeSessions = mergedConfig.revokeSessions ?? true
    this.enableRateLimit = mergedConfig.enableRateLimit ?? true
    this.rateLimiter = isObjectNotArray(config.rateLimitOptions)
      ? CmsAuthPasswordReset.createRateLimiter(mergedConfig.rateLimitOptions)
      : CmsAuthPasswordReset.getDefaultRateLimiter()
    this.databaseInstance = databaseInstance
  }

  /**
   * Returns a shallow copy of the global default `CmsAuthPasswordReset` configuration.
   *
   * Возвращает копию глобальной конфигурации `CmsAuthPasswordReset` по умолчанию.
   * @returns Global default `CmsPasswordResetConfig` / Глобальная конфигурация `CmsPasswordResetConfig` по умолчанию
   */
  static getDefaultConfig(): CmsPasswordResetConfig {
    return {
      ...this.defaultConfig,
      rateLimitOptions: this.defaultConfig.rateLimitOptions
        ? { ...this.defaultConfig.rateLimitOptions }
        : undefined
    }
  }

  /**
   * Resets global `CmsAuthPasswordReset` configuration and clears the shared default rate limiter.
   *
   * Сбрасывает глобальную конфигурацию `CmsAuthPasswordReset` и очищает общий ограничитель попыток по умолчанию.
   */
  static reset(): void {
    const previousRateLimiter = this.defaultRateLimiter

    this.defaultConfig = {}
    this.defaultRateLimiter = undefined

    if (previousRateLimiter) {
      void previousRateLimiter.clear().catch((error) => {
        ErrorCenter.on({
          group: 'storage',
          code: 'error',
          details: error
        })
      })
    }
  }

  /**
   * Configures global defaults for all `CmsAuthPasswordReset` instances and `apiCmsAuthPasswordReset*` helpers.
   *
   * Задаёт глобальные настройки по умолчанию для всех экземпляров `CmsAuthPasswordReset` и функций `apiCmsAuthPasswordReset*`.
   * @param config Global password reset configuration / Глобальная конфигурация сброса пароля
   * @returns `CmsAuthPasswordReset` class reference / Ссылка на класс `CmsAuthPasswordReset`
   */
  static init(config: CmsPasswordResetConfig = {}): typeof CmsAuthPasswordReset {
    this.defaultConfig = {
      ...CmsAuthPasswordReset.mergeDefined(undefined, config),
      rateLimitOptions: isObjectNotArray(config.rateLimitOptions)
        ? CmsAuthPasswordReset.mergeDefined(undefined, config.rateLimitOptions)
        : undefined
    }
    this.defaultRateLimiter = this.createRateLimiter(this.defaultConfig.rateLimitOptions)

    return this
  }

  /**
   * Returns whether rate limiting is enabled on this orchestrator instance.
   *
   * Возвращает признак того, включено ли ограничение частоты попыток в этом экземпляре.
   * @returns True if rate limiting is enabled / True, если ограничение попыток включено
   */
  isRateLimitEnabled(): boolean {
    return this.enableRateLimit
  }

  /**
   * Returns whether active user sessions should be revoked after password reset, honoring an optional per-call override.
   *
   * Возвращает признак того, нужно ли отзывать активные сессии пользователя после сброса пароля, с учётом необязательного переопределения.
   * @param revokeSessions Optional per-call override / Необязательное переопределение для конкретного вызова
   * @returns True if active sessions should be revoked / True, если активные сессии следует отозвать
   */
  isSessionRevocationEnabled(revokeSessions?: boolean): boolean {
    return revokeSessions ?? this.revokeSessions
  }

  /**
   * Returns the active `CmsAuthRateLimiter` instance.
   *
   * Возвращает активный экземпляр `CmsAuthRateLimiter`.
   * @returns Active rate limiter instance / Активный экземпляр ограничителя попыток
   */
  getRateLimiter(): CmsAuthRateLimiter {
    return this.rateLimiter
  }

  /**
   * Returns the logical `CmsStorage` group storing password reset records.
   *
   * Возвращает логическую группу `CmsStorage`, в которой хранятся записи сброса пароля.
   * @returns Storage group name / Имя группы хранилища
   */
  getStorageGroup(): string {
    return this.storageGroup
  }

  /**
   * Confirms a password reset using an email token or SMS code, updates the user's password hash,
   * invalidates all active reset tokens/codes for that user, and optionally revokes all active sessions.
   *
   * Подтверждает сброс пароля по email-токену или SMS-коду, обновляет хэш пароля пользователя,
   * аннулирует все активные токены/коды сброса пользователя и при необходимости отзывает все его активные сессии.
   * @param options Channel credentials, new password, and session revocation override / Данные подтверждения, новый пароль и флаг отзыва сессий
   * @returns Confirmation status and revoked session count / Статус сброса и количество отозванных сессий
   */
  async confirm(options: CmsPasswordResetConfirmOptions): Promise<CmsPasswordResetConfirmResult> {
    this.validatePasswordLength(options.password)

    const resolved = await this.resolveVerifiedRecord(options)
    const publicUser = resolved.userItem.getData()

    if (this.config.validatePassword && publicUser) {
      const isPasswordAllowed = Boolean(await this.config.validatePassword(options.password, publicUser))
      if (!isPasswordAllowed) {
        return ErrorCenterThrow.on({
          group: CMS_PASSWORD_ERROR_GROUP,
          code: 'invalidPassword',
          message: 'Password does not meet security requirements.'
        })
      }
    }

    const passwordHash = await CmsPassword.hash(options.password)
    const userId = resolved.userItem.getId()
    if (!userId) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'invalidResetToken'
      })
    }

    // Atomically consume the reset record after slow password hashing to prevent concurrent replay
    const activeKey = this.getActiveIndexKey(resolved.record.channel, userId)
    const activeIndex = await CmsStorage.get<CmsPasswordResetActiveIndex>(
      activeKey,
      this.storageGroup
    )
    if (!activeIndex || !CmsAuthToken.isEqual(activeIndex.tokenHash, resolved.record.tokenHash)) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'invalidResetToken'
      })
    }

    const consumedRecord = await CmsStorage.consume<CmsPasswordResetRecord>(
      resolved.storageKey,
      this.storageGroup
    )
    const now = Date.now()
    if (!consumedRecord) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'invalidResetToken'
      })
    }

    if (!CmsAuthToken.isEqual(consumedRecord.tokenHash, resolved.record.tokenHash)) {
      if (consumedRecord.expiresAt > now) {
        await CmsStorage.set<CmsPasswordResetRecord>(
          resolved.storageKey,
          consumedRecord,
          Math.max(1, consumedRecord.expiresAt - now),
          this.storageGroup
        )
      }

      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'invalidResetToken'
      })
    }

    if (consumedRecord.expiresAt <= now) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'invalidResetToken'
      })
    }

    await this.invalidateByUserId(userId)

    await resolved.userItem.setData({ passwordHash }).update()

    const revokedSessionsCount = this.isSessionRevocationEnabled(options.revokeSessions)
      ? await new CmsSessionManager(this.databaseInstance).revokeByUserId(userId)
      : 0

    await this.resetRateLimitKeys(resolved.rateLimitKeys)

    return {
      reset: true,
      revokedSessionsCount
    }
  }

  /**
   * Invalidates active password reset tokens or codes for a user (for a specific channel or across both channels).
   *
   * Аннулирует активные токены или коды сброса пароля пользователя (для указанного канала или для обоих каналов).
   * @param userId Target user identifier / Идентификатор пользователя
   * @param channel Optional channel to invalidate; omits to invalidate both email and SMS / Необязательный канал; если не указан, очищаются оба канала
   */
  async invalidateByUserId(
    userId: number,
    channel?: CmsPasswordResetChannelInput
  ): Promise<void> {
    CmsVerification.isPositiveInteger(userId)

    const channels = channel !== undefined
      ? [this.normalizeChannel(channel)]
      : [CmsPasswordResetChannel.email, CmsPasswordResetChannel.sms]

    await Promise.all(channels.map(async (targetChannel) => {
      const activeKey = this.getActiveIndexKey(targetChannel, userId)
      const activeEntry = await CmsStorage.get<CmsPasswordResetActiveIndex>(
        activeKey,
        this.storageGroup
      )

      if (activeEntry?.storageKey) {
        await CmsStorage.remove(activeEntry.storageKey, this.storageGroup)
      }

      await CmsStorage.remove(activeKey, this.storageGroup)
    }))
  }

  /**
   * Initiates a password reset request via email or SMS.
   * Enforces delivery provider availability, input normalization, rate limits, and resend cooldowns,
   * while returning a uniform `{ accepted: true, channel, expiresInMs }` payload regardless of whether the account exists or is active.
   *
   * Инициирует запрос сброса пароля через email или SMS.
   * Проверяет настройку провайдера доставки, нормализует идентификатор, применяет лимиты и паузу повторной отправки,
   * возвращая единый ответ `{ accepted: true, channel, expiresInMs }` независимо от существования или активности аккаунта.
   * @param options Channel, recipient identifier, and optional client IP / Канал, идентификатор получателя и необязательный IP-адрес клиента
   * @returns Uniform accepted response / Единый ответ о принятии запроса
   */
  async request(options: CmsPasswordResetRequestOptions): Promise<CmsPasswordResetRequestResult> {
    const channel = this.normalizeChannel(options.channel)
    this.assertChannelConfigured(channel)

    const normalizedIdentifier = this.normalizeRequestIdentifier(channel, options.identifier)
    const now = Date.now()
    const expiresInMs = channel === CmsPasswordResetChannel.email
      ? this.emailTokenTtlMs
      : this.smsCodeTtlMs

    await this.enforceRequestGuards(channel, normalizedIdentifier, options.ipAddress, now)

    const userItem = await this.loadUserByChannel(channel, normalizedIdentifier)
    if (!userItem.hasId() || !userItem.isActive()) {
      await this.equalizeUnknownAccountTiming(channel, normalizedIdentifier)

      return {
        accepted: true,
        channel,
        expiresInMs,
        resendAfterMs: this.resendCooldownMs
      }
    }

    const userId = userItem.getId()
    const publicUser = userItem.getData()
    if (!userId || !publicUser) {
      return {
        accepted: true,
        channel,
        expiresInMs,
        resendAfterMs: this.resendCooldownMs
      }
    }

    await this.invalidateByUserId(userId, channel)

    if (channel === CmsPasswordResetChannel.email) {
      await this.issueAndSendEmail(userId, publicUser, normalizedIdentifier, expiresInMs, now)
    } else {
      await this.issueAndSendSms(userId, publicUser, normalizedIdentifier, expiresInMs, now)
    }

    return {
      accepted: true,
      channel,
      expiresInMs,
      resendAfterMs: this.resendCooldownMs
    }
  }

  /**
   * Verifies that an email reset token or SMS reset code is currently valid for an active user without consuming it.
   * Failed SMS verifications still increment the code attempt counter and rate-limit buckets to prevent brute-force probing.
   *
   * Проверяет действительность email-токена или SMS-кода для активного пользователя без его расходования.
   * Неудачные проверки SMS-кода учитываются в счётчике попыток кода и лимитах для защиты от перебора.
   * @param options Channel token or phone+code verification input / Параметры проверки токена или телефона с кодом
   * @returns Validation status, channel, and expiration date / Статус проверки, канал и дата истечения
   */
  async verify(options: CmsPasswordResetVerifyOptions): Promise<CmsPasswordResetVerifyResult> {
    const resolved = await this.resolveVerifiedRecord(options)

    return {
      valid: true,
      channel: resolved.record.channel,
      expiresAt: new Date(resolved.record.expiresAt)
    }
  }

  /**
   * Returns or lazily creates the shared default `CmsAuthRateLimiter` instance.
   *
   * Возвращает или лениво создаёт общий экземпляр `CmsAuthRateLimiter` по умолчанию.
   * @returns Shared `CmsAuthRateLimiter` instance / Общий экземпляр `CmsAuthRateLimiter`
   */
  protected static getDefaultRateLimiter(): CmsAuthRateLimiter {
    if (!this.defaultRateLimiter) {
      this.defaultRateLimiter = this.createRateLimiter(this.defaultConfig.rateLimitOptions)
    }

    return this.defaultRateLimiter
  }

  /**
   * Clamps a numeric configuration value to an inclusive integer range, falling back to `fallback` when invalid.
   *
   * Ограничивает числовой параметр конфигурации заданным целочисленным диапазоном или возвращает `fallback`.
   * @param value Raw numeric option / Исходное числовое значение
   * @param min Minimum inclusive integer / Минимальное допустимое значение
   * @param max Maximum inclusive integer / Максимальное допустимое значение
   * @param fallback Default value when omitted or invalid / Значение по умолчанию
   * @returns Clamped integer value / Ограниченное целое число
   */
  protected static clampInteger(
    value: unknown,
    min: number,
    max: number,
    fallback: number
  ): number {
    if (!isPositiveInteger(value)) {
      return fallback
    }

    return Math.min(max, Math.max(min, value))
  }

  /**
   * Instantiates a `CmsAuthRateLimiter` scoped to password reset storage group defaults.
   *
   * Создаёт экземпляр `CmsAuthRateLimiter` с группой хранилища по умолчанию для сброса пароля.
   * @param options Optional rate-limit configuration / Необязательные настройки ограничения попыток
   * @returns Configured `CmsAuthRateLimiter` instance / Настроенный экземпляр `CmsAuthRateLimiter`
   */
  protected static createRateLimiter(
    options?: CmsAuthRateLimitOptions
  ): CmsAuthRateLimiter {
    return new CmsAuthRateLimiter(
      options?.maxAttempts,
      options?.windowMs,
      options?.lockoutMs,
      options?.storageGroup ?? DEFAULT_RATE_LIMIT_STORAGE_GROUP
    )
  }

  /**
   * Escapes HTML special characters before interpolating values into default email HTML bodies.
   *
   * Экранирует специальные символы HTML перед подстановкой значений в HTML-тело письма по умолчанию.
   * @param value Raw text value / Исходная строка
   * @returns HTML-escaped string / Экранированная строка
   */
  protected static escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  /**
   * Merges two optional plain objects without letting `undefined` overrides or prototype pollution keys clobber base values.
   *
   * Объединяет два необязательных объекта, игнорируя `undefined`-значения и ключи прототипа.
   * @param base Base configuration object / Базовый объект конфигурации
   * @param overrides Optional override configuration object / Необязательный объект переопределений
   * @returns Merged configuration copy / Объединённая копия конфигурации
   */
  protected static mergeDefined<T extends object>(
    base?: T,
    overrides?: T
  ): T {
    const merged: Record<string, unknown> = {}

    for (const source of [base, overrides]) {
      if (!isObjectNotArray(source)) {
        continue
      }

      for (const [key, value] of Object.entries(source)) {
        if (value !== undefined && !isPrototypeKey(key)) {
          merged[key] = value
        }
      }
    }

    return merged as T
  }

  /**
   * Normalizes resend cooldown duration allowing `0` to disable cooldown explicitly.
   *
   * Нормализует паузу повторной отправки, позволяя передавать `0` для её явного отключения.
   * @param value Raw cooldown duration in milliseconds / Исходное значение паузы в миллисекундах
   * @returns Non-negative integer cooldown in milliseconds / Неотрицательная пауза в миллисекундах
   */
  protected static normalizeCooldownMs(value: unknown): number {
    if (value === 0) {
      return 0
    }

    if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
      return Math.trunc(value)
    }

    return DEFAULT_RESEND_COOLDOWN_MS
  }

  /**
   * Replaces control characters in interpolated subject text with spaces to guard against header injection.
   *
   * Заменяет управляющие символы в теме письма на пробелы для защиты от инъекции заголовков.
   * @param value Raw subject text / Исходная тема письма
   * @returns Safe single-line subject string / Безопасная однострочная тема письма
   */
  protected static sanitizeSubject(value: string): string {
    return value.replace(REGEXP_CONTROL_CHARS, ' ').trim()
  }

  /**
   * Builds the `CmsStorage` key for the active reset pointer of a user and channel.
   *
   * Формирует ключ `CmsStorage` для указателя активного сброса пользователя и канала.
   * @param channel Reset channel / Канал сброса
   * @param userId Target user identifier / Идентификатор пользователя
   * @returns Composite storage key / Составной ключ хранилища
   */
  protected getActiveIndexKey(
    channel: CmsPasswordResetChannel,
    userId: number
  ): string {
    return `${ACTIVE_INDEX_KEY_PREFIX}${channel}:${userId}`
  }

  /**
   * Builds the `CmsStorage` key for resend cooldown tracking.
   *
   * Формирует ключ `CmsStorage` для отслеживания паузы повторной отправки.
   * @param channel Reset channel / Канал сброса
   * @param normalizedIdentifier Normalized email or phone number / Нормализованный email или номер телефона
   * @returns Composite cooldown key / Составной ключ паузы
   */
  protected getCooldownKey(
    channel: CmsPasswordResetChannel,
    normalizedIdentifier: string
  ): string {
    return `${COOLDOWN_KEY_PREFIX}${channel}:${normalizedIdentifier}`
  }

  /**
   * Returns the runtime Web Crypto API instance or throws `cms-auth:cryptoUnavailable`.
   *
   * Возвращает экземпляр Web Crypto API или выбрасывает `cms-auth:cryptoUnavailable`.
   * @returns Runtime Crypto API instance / Экземпляр Web Crypto API
   */
  protected getCrypto(): Crypto {
    const cryptoApi = globalThis.crypto

    if (
      !cryptoApi?.subtle
      || !isFunction(cryptoApi.subtle.digest)
      || !isFunction(cryptoApi.getRandomValues)
    ) {
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'cryptoUnavailable'
      })
    }

    return cryptoApi
  }

  /**
   * Resets applicable rate-limit keys when rate limiting is enabled.
   *
   * Сбрасывает применимые ключи ограничения, если включено ограничение частоты попыток.
   * @param keys Rate-limit keys / Ключи ограничения
   */
  protected async resetRateLimitKeys(keys: readonly string[]): Promise<void> {
    if (!this.enableRateLimit || keys.length === 0) {
      return
    }

    await Promise.all(keys.map(key => this.rateLimiter.resetKey(key)))
  }

  /**
   * Verifies that the delivery facade for the chosen channel is configured before performing user lookups.
   *
   * Проверяет, что фасад доставки для выбранного канала настроен до выполнения поиска пользователя.
   * @param channel Normalized reset channel / Нормализованный канал сброса
   */
  protected assertChannelConfigured(channel: CmsPasswordResetChannel): void {
    const isConfigured = channel === CmsPasswordResetChannel.email
      ? CmsEmail.isConfigured()
      : CmsSms.isConfigured()

    if (!isConfigured) {
      ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'resetChannelUnavailable',
        details: { channel }
      })
    }
  }

  /**
   * Builds confirm/verify rate-limit keys for the chosen channel and optional client IP address.
   *
   * Формирует ключи ограничения попыток проверки и подтверждения для выбранного канала и IP-адреса.
   * @param channel Normalized reset channel / Нормализованный канал сброса
   * @param normalizedPhone Optional normalized phone number for SMS / Необязательный нормализованный телефон для SMS
   * @param ipAddress Optional client IP address / Необязательный IP-адрес клиента
   * @returns List of rate-limit keys / Список ключей ограничения
   */
  protected buildConfirmRateLimitKeys(
    channel: CmsPasswordResetChannel,
    normalizedPhone?: string | null,
    ipAddress?: string | null
  ): string[] {
    const keys: string[] = []

    if (channel === CmsPasswordResetChannel.sms && normalizedPhone) {
      keys.push(`${RATE_LIMIT_CONFIRM_PHONE_PREFIX}${normalizedPhone}`)
    }

    const normalizedIp = CmsVerification.normalizeOptionalText(ipAddress)
    if (normalizedIp) {
      keys.push(`${RATE_LIMIT_CONFIRM_IP_PREFIX}${normalizedIp.toLowerCase()}`)
    }

    return keys
  }

  /**
   * Builds the localized default email payload and merges any custom `buildEmailMessage` override.
   *
   * Формирует локализованное email-сообщение по умолчанию и объединяет его с пользовательским `buildEmailMessage`.
   * @param context Email message template context / Контекст шаблона email-сообщения
   * @returns Outgoing `CmsEmailMessage` payload / Исходящее email-сообщение
   */
  protected async buildEmailMessage(
    context: CmsPasswordResetEmailContext
  ): Promise<CmsEmailMessage> {
    const duration = this.formatDurationMinutes(context.expiresInMs, context.locale)
    const subject = CmsAuthPasswordReset.sanitizeSubject(this.resolveText(
      'cms-auth-password_reset_email_subject',
      'Password reset request'
    ))
    const greeting = this.resolveText(
      'cms-auth-password_reset_email_greeting',
      'Hello, [name]',
      { name: context.user.firstName }
    )
    const instruction = context.resetUrl
      ? this.resolveText(
          'cms-auth-password_reset_email_link_body',
          'Use the link below to reset your password: [url]',
          { url: context.resetUrl }
        )
      : this.resolveText(
          'cms-auth-password_reset_email_token_body',
          'Use the code below to reset your password: [token]',
          { token: context.token }
        )
    const expiresLine = this.resolveText(
      'cms-auth-password_reset_expires',
      'This code is valid for [duration]',
      { duration }
    )
    const ignoreLine = this.resolveText(
      'cms-auth-password_reset_ignore',
      'If you did not request a password reset, you can safely ignore this message'
    )

    const escapedInstruction = CmsAuthPasswordReset.escapeHtml(instruction)
    const escapedUrl = context.resetUrl
      ? CmsAuthPasswordReset.escapeHtml(context.resetUrl)
      : undefined
    const htmlInstruction = escapedUrl
      ? (
          escapedInstruction.includes(escapedUrl)
            ? escapedInstruction.replace(escapedUrl, () => `<a href="${escapedUrl}">${escapedUrl}</a>`)
            : `${escapedInstruction} <a href="${escapedUrl}">${escapedUrl}</a>`
        )
      : escapedInstruction

    const defaultText = [greeting, '', instruction, expiresLine, ignoreLine].join('\n')
    const defaultHtml = [
      `<p>${CmsAuthPasswordReset.escapeHtml(greeting)}</p>`,
      `<p>${htmlInstruction}</p>`,
      `<p>${CmsAuthPasswordReset.escapeHtml(expiresLine)}</p>`,
      `<p>${CmsAuthPasswordReset.escapeHtml(ignoreLine)}</p>`
    ].join('')

    const baseMessage: CmsEmailMessage = {
      to: context.user.email,
      subject,
      text: defaultText,
      html: defaultHtml,
      group: DEFAULT_NOTIFICATION_GROUP
    }

    if (!this.config.buildEmailMessage) {
      return baseMessage
    }

    const customMessage = await this.config.buildEmailMessage(context)
    const hasCustomBody = customMessage.text !== undefined || customMessage.html !== undefined

    return {
      ...baseMessage,
      ...customMessage,
      to: customMessage.to ?? baseMessage.to,
      subject: customMessage.subject !== undefined
        ? CmsAuthPasswordReset.sanitizeSubject(customMessage.subject)
        : baseMessage.subject,
      text: hasCustomBody ? customMessage.text : baseMessage.text,
      html: hasCustomBody ? customMessage.html : baseMessage.html,
      group: customMessage.group ?? DEFAULT_NOTIFICATION_GROUP
    }
  }

  /**
   * Builds request rate-limit keys for the chosen channel, normalized identifier, and optional IP address.
   *
   * Формирует ключи ограничения запросов сброса для выбранного канала, идентификатора и IP-адреса.
   * @param channel Normalized reset channel / Нормализованный канал сброса
   * @param normalizedIdentifier Normalized email or phone number / Нормализованный email или номер телефона
   * @param ipAddress Optional client IP address / Необязательный IP-адрес клиента
   * @returns List of rate-limit keys / Список ключей ограничения
   */
  protected buildRequestRateLimitKeys(
    channel: CmsPasswordResetChannel,
    normalizedIdentifier: string,
    ipAddress?: string | null
  ): string[] {
    const keys = [
      `${RATE_LIMIT_REQUEST_IDENTIFIER_PREFIX}${channel}:${normalizedIdentifier}`
    ]

    const normalizedIp = CmsVerification.normalizeOptionalText(ipAddress)
    if (normalizedIp) {
      keys.push(`${RATE_LIMIT_REQUEST_IP_PREFIX}${normalizedIp.toLowerCase()}`)
    }

    return keys
  }

  /**
   * Builds an optional email password reset URL via `buildResetUrl` or base `resetUrl` (restricted to `http:` / `https:`).
   *
   * Формирует необязательную ссылку сброса пароля через `buildResetUrl` или базовый `resetUrl` (только `http:` / `https:`).
   * @param token Raw opaque reset token / Исходный непрозрачный токен сброса
   * @param user Public user snapshot / Публичный снимок данных пользователя
   * @returns Reset URL string or undefined / Ссылка сброса или undefined
   */
  protected async buildResetUrl(
    token: string,
    user: CmsUserPublic
  ): Promise<string | undefined> {
    if (this.config.buildResetUrl) {
      const builtUrl = CmsVerification.normalizeOptionalText(await this.config.buildResetUrl(token, user))
      return builtUrl ?? undefined
    }

    const baseResetUrl = CmsVerification.normalizeOptionalText(this.config.resetUrl)
    if (!baseResetUrl) {
      return undefined
    }

    let parsedUrl: URL
    try {
      parsedUrl = new URL(baseResetUrl)
    } catch (error) {
      return ErrorCenterThrow.handle(
        {
          group: CMS_EMAIL_ERROR_GROUP,
          code: 'config',
          message: 'Invalid password reset URL configuration.',
          details: error
        },
        error
      )
    }

    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      return ErrorCenterThrow.on({
        group: CMS_EMAIL_ERROR_GROUP,
        code: 'config',
        message: 'Password reset URL must use http or https protocol.'
      })
    }

    parsedUrl.searchParams.set('token', token)

    return parsedUrl.toString()
  }

  /**
   * Builds the localized default SMS payload and merges any custom `buildSmsMessage` override.
   *
   * Формирует локализованное SMS-сообщение по умолчанию и объединяет его с пользовательским `buildSmsMessage`.
   * @param context SMS message template context / Контекст шаблона SMS-сообщения
   * @returns Outgoing `CmsSmsMessage` payload / Исходящее SMS-сообщение
   */
  protected async buildSmsMessage(
    context: CmsPasswordResetSmsContext
  ): Promise<CmsSmsMessage> {
    const duration = this.formatDurationMinutes(context.expiresInMs, context.locale)
    const defaultText = this.resolveText(
      'cms-auth-password_reset_sms_body',
      'Your password reset code: [code]. Valid for [duration]',
      {
        code: context.code,
        duration
      }
    )

    const baseMessage: CmsSmsMessage = {
      to: context.phone,
      text: defaultText,
      group: DEFAULT_NOTIFICATION_GROUP
    }

    if (!this.config.buildSmsMessage) {
      return baseMessage
    }

    const customMessage = await this.config.buildSmsMessage(context)

    return {
      ...baseMessage,
      ...customMessage,
      to: customMessage.to ?? baseMessage.to,
      text: customMessage.text ?? baseMessage.text,
      group: customMessage.group ?? DEFAULT_NOTIFICATION_GROUP
    }
  }

  /**
   * Consumes a failure slot across all provided rate-limit keys when rate limiting is enabled.
   *
   * Фиксирует неудачную попытку по всем переданным ключам ограничения, если оно включено.
   * @param keys Rate-limit keys / Ключи ограничения
   * @param now Reference timestamp in milliseconds / Опорная временная метка в мс
   */
  protected async consumeRateLimitFailures(
    keys: readonly string[],
    now: number
  ): Promise<void> {
    if (!this.enableRateLimit || keys.length === 0) {
      return
    }

    await Promise.all(keys.map(key => this.rateLimiter.consumeFailure(key, now)))
  }

  /**
   * Checks request rate limits and resend cooldown, then reserves a request slot and starts the cooldown window.
   * Runs uniformly regardless of whether the target account exists to prevent enumeration.
   *
   * Проверяет лимиты частоты запросов и паузу повторной отправки, затем резервирует слот и запускает таймер паузы.
   * Выполняется одинаково независимо от существования аккаунта для защиты от перебора.
   * @param channel Normalized reset channel / Нормализованный канал сброса
   * @param normalizedIdentifier Normalized email or phone number / Нормализованный email или номер телефона
   * @param ipAddress Optional client IP address / Необязательный IP-адрес клиента
   * @param now Reference timestamp in milliseconds / Опорная временная метка в мс
   */
  protected async enforceRequestGuards(
    channel: CmsPasswordResetChannel,
    normalizedIdentifier: string,
    ipAddress: string | null | undefined,
    now: number
  ): Promise<void> {
    const rateLimitKeys = this.buildRequestRateLimitKeys(channel, normalizedIdentifier, ipAddress)

    if (this.enableRateLimit) {
      await this.verifyRateLimitKeys(rateLimitKeys, now)
    }

    const cooldownKey = this.getCooldownKey(channel, normalizedIdentifier)
    if (this.resendCooldownMs > 0) {
      const cooldown = await CmsStorage.get<CmsPasswordResetCooldownRecord>(
        cooldownKey,
        this.storageGroup
      )

      if (cooldown && now < cooldown.expiresAt) {
        ErrorCenterThrow.on({
          group: CMS_AUTH_ERROR_GROUP,
          code: 'rateLimited',
          details: {
            retryAfterMs: cooldown.expiresAt - now,
            lockedUntil: cooldown.expiresAt
          }
        })
      }
    }

    await this.consumeRateLimitFailures(rateLimitKeys, now)

    if (this.resendCooldownMs > 0) {
      await CmsStorage.set<CmsPasswordResetCooldownRecord>(
        cooldownKey,
        { expiresAt: now + this.resendCooldownMs },
        this.resendCooldownMs,
        this.storageGroup
      )
    }
  }

  /**
   * Performs equivalent token/code generation and SHA-256 hashing when a user does not exist or is inactive.
   *
   * Выполняет эквивалентную генерацию и SHA-256 хэширование токена/кода при отсутствии или неактивности пользователя.
   * @param channel Normalized reset channel / Нормализованный канал сброса
   * @param normalizedIdentifier Normalized email or phone number / Нормализованный email или номер телефона
   */
  protected async equalizeUnknownAccountTiming(
    channel: CmsPasswordResetChannel,
    normalizedIdentifier: string
  ): Promise<void> {
    if (channel === CmsPasswordResetChannel.email) {
      await CmsAuthToken.hash(CmsAuthToken.generate(this.tokenByteLength))
      return
    }

    const dummyCode = this.generateNumericCode(this.smsCodeLength)
    await CmsAuthToken.hash(`sms:${normalizedIdentifier}:${dummyCode}`)
  }

  /**
   * Formats a millisecond duration into a localized minutes phrase via `GeoIntl.plural()`.
   *
   * Форматирует длительность в миллисекундах в локализованную строку минут через `GeoIntl.plural()`.
   * @param durationMs Duration in milliseconds / Длительность в миллисекундах
   * @param locale Optional locale code / Необязательный код локали
   * @returns Localized minutes label / Локализованная строка длительности в минутах
   */
  protected formatDurationMinutes(
    durationMs: number,
    locale?: string
  ): string {
    const minutes = Math.max(1, Math.ceil(durationMs / MS_IN_MINUTE))
    const fallbackPlural = 'minute|minutes'
    const pluralForms = this.resolveText(
      'cms-auth-password_reset_minutes_plural',
      fallbackPlural
    )
    const effectiveLocale = pluralForms === fallbackPlural ? 'en' : locale

    return new GeoIntl(effectiveLocale).plural(minutes, pluralForms)
  }

  /**
   * Generates a cryptographically uniform numeric OTP code using unbiased byte rejection sampling.
   *
   * Генерирует криптостойкий равномерный цифровой OTP-код с отбраковкой смещённых байтов.
   * @param length Number of decimal digits / Количество десятичных цифр
   * @returns Zero-padded numeric OTP string / Строка цифрового OTP-кода
   */
  protected generateNumericCode(length: number): string {
    const cryptoApi = this.getCrypto()
    const randomBuffer = new Uint8Array(Math.max(16, length * 2))
    let code = ''

    while (code.length < length) {
      cryptoApi.getRandomValues(randomBuffer)

      for (let index = 0; index < randomBuffer.length && code.length < length; index++) {
        const byte = randomBuffer[index]
        if (byte < UNBIASED_DECIMAL_BYTE_LIMIT) {
          code += String(byte % 10)
        }
      }
    }

    return code
  }

  /**
   * Creates and persists an email reset token (SHA-256 hash only) and dispatches the reset email via `CmsEmail`.
   * Cleans up the issued token and logs to `ErrorCenter` if delivery fails without leaking account existence.
   *
   * Создаёт и сохраняет email-токен сброса (только SHA-256 хэш) и отправляет письмо через `CmsEmail`.
   * При ошибке отправки удаляет выданный токен и логирует ошибку через `ErrorCenter`, не раскрывая существование аккаунта.
   * @param userId Target user identifier / Идентификатор пользователя
   * @param publicUser Public user snapshot / Публичный снимок пользователя
   * @param normalizedEmail Normalized recipient email address / Нормализованный email получателя
   * @param expiresInMs Token lifetime in milliseconds / Время жизни токена в миллисекундах
   * @param now Creation timestamp in milliseconds / Временная метка создания в миллисекундах
   */
  protected async issueAndSendEmail(
    userId: number,
    publicUser: CmsUserPublic,
    normalizedEmail: string,
    expiresInMs: number,
    now: number
  ): Promise<void> {
    const rawToken = CmsAuthToken.generate(this.tokenByteLength)
    const tokenHash = await CmsAuthToken.hash(rawToken)
    const storageKey = `${EMAIL_TOKEN_KEY_PREFIX}${tokenHash}`
    const expiresAt = now + expiresInMs

    await this.storeResetRecord(
      storageKey,
      {
        userId,
        channel: CmsPasswordResetChannel.email,
        tokenHash,
        attempts: 0,
        maxAttempts: 1,
        createdAt: now,
        expiresAt
      },
      expiresInMs
    )

    try {
      const resetUrl = await this.buildResetUrl(rawToken, publicUser)
      const message = await this.buildEmailMessage({
        user: {
          ...publicUser,
          email: normalizedEmail
        },
        token: rawToken,
        resetUrl,
        expiresAt: new Date(expiresAt),
        expiresInMs,
        locale: CmsVerification.normalizeOptionalText(publicUser.metadata?.locale) ?? undefined
      })
      const deliveryResult = await CmsEmail.send(message)

      if (!deliveryResult.sent) {
        ErrorCenter.on({
          group: CMS_EMAIL_ERROR_GROUP,
          code: 'send',
          message: 'Password reset email was not accepted by the provider.'
        })
        await this.invalidateByUserId(userId, CmsPasswordResetChannel.email)
      }
    } catch (error) {
      if (!(error instanceof ErrorCenterError)) {
        ErrorCenter.on({
          group: CMS_EMAIL_ERROR_GROUP,
          code: 'send',
          details: error
        })
      }
      await this.invalidateByUserId(userId, CmsPasswordResetChannel.email)
    }
  }

  /**
   * Creates and persists a scoped SMS OTP code hash and dispatches the reset SMS via `CmsSms`.
   * Cleans up the issued code and logs to `ErrorCenter` if delivery fails without leaking account existence.
   *
   * Создаёт и сохраняет хэш SMS OTP-кода (с привязкой к номеру) и отправляет SMS через `CmsSms`.
   * При ошибке отправки удаляет выданный код и логирует ошибку через `ErrorCenter`, не раскрывая существование аккаунта.
   * @param userId Target user identifier / Идентификатор пользователя
   * @param publicUser Public user snapshot / Публичный снимок пользователя
   * @param normalizedPhone Normalized E.164 digit-only phone number / Нормализованный телефон (цифры E.164)
   * @param expiresInMs Code lifetime in milliseconds / Время жизни кода в миллисекундах
   * @param now Creation timestamp in milliseconds / Временная метка создания в миллисекундах
   */
  protected async issueAndSendSms(
    userId: number,
    publicUser: CmsUserPublic,
    normalizedPhone: string,
    expiresInMs: number,
    now: number
  ): Promise<void> {
    const code = this.generateNumericCode(this.smsCodeLength)
    const tokenHash = await CmsAuthToken.hash(`sms:${normalizedPhone}:${code}`)
    const storageKey = `${SMS_CODE_KEY_PREFIX}${normalizedPhone}`
    const expiresAt = now + expiresInMs

    await this.storeResetRecord(
      storageKey,
      {
        userId,
        channel: CmsPasswordResetChannel.sms,
        phone: normalizedPhone,
        tokenHash,
        attempts: 0,
        maxAttempts: this.maxCodeAttempts,
        createdAt: now,
        expiresAt
      },
      expiresInMs
    )

    try {
      const message = await this.buildSmsMessage({
        user: publicUser,
        phone: normalizedPhone,
        code,
        expiresAt: new Date(expiresAt),
        expiresInMs,
        locale: CmsVerification.normalizeOptionalText(publicUser.metadata?.locale) ?? undefined
      })
      const deliveryResult = await CmsSms.send(message)

      if (!deliveryResult.sent) {
        ErrorCenter.on({
          group: CMS_SMS_ERROR_GROUP,
          code: 'send',
          message: 'Password reset SMS was not accepted by the provider.'
        })
        await this.invalidateByUserId(userId, CmsPasswordResetChannel.sms)
      }
    } catch (error) {
      if (!(error instanceof ErrorCenterError)) {
        ErrorCenter.on({
          group: CMS_SMS_ERROR_GROUP,
          code: 'send',
          details: error
        })
      }
      await this.invalidateByUserId(userId, CmsPasswordResetChannel.sms)
    }
  }

  /**
   * Loads a user entity by normalized email or phone number according to the reset channel.
   *
   * Загружает сущность пользователя по нормализованному email или номеру телефона в зависимости от канала.
   * @param channel Normalized reset channel / Нормализованный канал сброса
   * @param normalizedIdentifier Normalized email or phone number / Нормализованный email или телефон
   * @returns Loaded `CmsUserItem` instance (may be empty if not found) / Загруженный экземпляр `CmsUserItem`
   */
  protected async loadUserByChannel(
    channel: CmsPasswordResetChannel,
    normalizedIdentifier: string
  ): Promise<CmsUserItem> {
    const userItem = new CmsUserItem(undefined, this.databaseInstance)

    if (channel === CmsPasswordResetChannel.email) {
      return await userItem.loadByEmail(normalizedIdentifier)
    }

    return await userItem.loadByPhone(normalizedIdentifier)
  }

  /**
   * Validates and normalizes a password reset channel input.
   *
   * Проверяет и нормализует входное значение канала сброса пароля.
   * @param channel Raw channel value / Исходное значение канала
   * @returns Normalized `CmsPasswordResetChannel` / Нормализованный `CmsPasswordResetChannel`
   */
  protected normalizeChannel(channel: unknown): CmsPasswordResetChannel {
    if (channel === CmsPasswordResetChannel.email || channel === CmsPasswordResetChannel.sms) {
      return channel
    }

    return ErrorCenterThrow.on({
      group: CMS_AUTH_ERROR_GROUP,
      code: 'invalidResetChannel',
      details: { channel }
    })
  }

  /**
   * Validates and normalizes the target email or phone number for a reset request.
   *
   * Проверяет и нормализует email или номер телефона получателя для запроса сброса.
   * @param channel Normalized reset channel / Нормализованный канал сброса
   * @param identifier Raw email or phone string / Исходный email или телефон
   * @returns Normalized identifier string / Нормализованный идентификатор
   */
  protected normalizeRequestIdentifier(
    channel: CmsPasswordResetChannel,
    identifier: unknown
  ): string {
    if (channel === CmsPasswordResetChannel.email) {
      return CmsVerification.normalizeEmail(identifier, true)
    }

    const phone = CmsVerification.normalizePhone(identifier, true)
    if (!phone) {
      return ErrorCenterThrow.on({
        group: CMS_VERIFICATION_ERROR_GROUP,
        code: 'invalidPhone',
        details: { phone: identifier }
      })
    }

    return phone
  }

  /**
   * Increments the failed attempt counter on an SMS reset record and deletes it once attempts are exhausted.
   *
   * Увеличивает счётчик неудачных попыток SMS-кода и удаляет запись при исчерпании лимита попыток.
   * @param storageKey Storage key of the SMS record / Ключ записи SMS в хранилище
   * @param record Active SMS reset record / Активная запись сброса SMS
   * @param now Reference timestamp in milliseconds / Опорная временная метка в мс
   */
  protected async recordSmsCodeFailure(
    storageKey: string,
    record: CmsPasswordResetRecord,
    now: number
  ): Promise<void> {
    const nextAttempts = record.attempts + 1

    if (nextAttempts >= record.maxAttempts) {
      await CmsStorage.remove(storageKey, this.storageGroup)

      const activeKey = this.getActiveIndexKey(CmsPasswordResetChannel.sms, record.userId)
      const activeIndex = await CmsStorage.get<CmsPasswordResetActiveIndex>(
        activeKey,
        this.storageGroup
      )
      if (activeIndex && CmsAuthToken.isEqual(activeIndex.tokenHash, record.tokenHash)) {
        await CmsStorage.remove(activeKey, this.storageGroup)
      }

      return
    }

    const remainingTtlMs = Math.max(1, record.expiresAt - now)
    await CmsStorage.set<CmsPasswordResetRecord>(
      storageKey,
      {
        ...record,
        attempts: nextAttempts
      },
      remainingTtlMs,
      this.storageGroup
    )
  }

  /**
   * Resolves a translation key synchronously via `Translate.getSync()` with a safe plain-text fallback when dictionaries are not preloaded.
   * Avoids backend `/api/translate` batch requests when a key is not present in memory.
   *
   * Получает перевод синхронно через `Translate.getSync()` с безопасным резервным шаблоном, если словари не загружены в память.
   * Исключает фоновые HTTP-запросы к `/api/translate` на сервере при отсутствии ключа в памяти.
   * @param key Translation key / Ключ перевода
   * @param fallback Fallback English template with square-bracket placeholders / Резервный шаблон с плейсхолдерами `[key]`
   * @param replacement Optional placeholder values / Необязательные значения подстановки
   * @returns Resolved localized text / Итоговый локализованный текст
   */
  protected resolveText(
    key: string,
    fallback: string,
    replacement?: Record<string, string | number>
  ): string {
    const translated = Translate.getSync(key, true, replacement)
    const trimmed = translated.trim()

    if (trimmed.length > 0 && trimmed !== key) {
      return translated
    }

    return applyTemplate(fallback, replacement)
  }

  /**
   * Verifies an email token or SMS code against `CmsStorage`, checks expiration/active index/active user,
   * and enforces rate limits plus per-SMS-code attempt tracking on mismatches.
   *
   * Проверяет email-токен или SMS-код в `CmsStorage`, проверяет срок действия/указатель/активность пользователя,
   * а также применяет лимиты попыток и счётчик неудач SMS-кода при несовпадении.
   * @param options Verification or confirmation input / Входные данные проверки или подтверждения
   * @returns Verified record, storage key, user item, rate-limit keys, and timestamp / Проверенная запись, ключ, пользователь, ключи лимитов и метка времени
   */
  protected async resolveVerifiedRecord(
    options: CmsPasswordResetVerifyOptions
  ): Promise<CmsPasswordResetResolvedRecord> {
    const channel = this.normalizeChannel(options.channel)
    const now = Date.now()
    const normalizedPhone = options.channel === CmsPasswordResetChannel.sms
      ? CmsVerification.normalizePhone(options.phone, false)
      : undefined
    const rateLimitKeys = this.buildConfirmRateLimitKeys(
      channel,
      normalizedPhone,
      options.ipAddress
    )

    if (this.enableRateLimit) {
      await this.verifyRateLimitKeys(rateLimitKeys, now)
    }

    const lookupResult = options.channel === CmsPasswordResetChannel.email
      ? await this.verifyEmailRecord(options.token, now)
      : await this.verifySmsRecord(normalizedPhone, options.code, now)

    if (!lookupResult) {
      await this.consumeRateLimitFailures(rateLimitKeys, now)
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'invalidResetToken'
      })
    }

    const userItem = await new CmsUserItem(undefined, this.databaseInstance)
      .load(lookupResult.record.userId)

    if (!userItem.hasId() || !userItem.isActive()) {
      await this.invalidateByUserId(lookupResult.record.userId)
      await this.consumeRateLimitFailures(rateLimitKeys, now)
      return ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'invalidResetToken'
      })
    }

    return {
      record: lookupResult.record,
      storageKey: lookupResult.storageKey,
      userItem,
      rateLimitKeys
    }
  }

  /**
   * Stores a password reset record together with its `(userId, channel)` active pointer in `CmsStorage`.
   *
   * Сохраняет запись сброса пароля вместе с её активным указателем `(userId, channel)` в `CmsStorage`.
   * @param storageKey Storage key for the reset record / Ключ записи сброса
   * @param record Reset record payload (digest only) / Данные записи сброса (только хэш)
   * @param ttlMs Record lifetime in milliseconds / Время жизни записи в миллисекундах
   */
  protected async storeResetRecord(
    storageKey: string,
    record: CmsPasswordResetRecord,
    ttlMs: number
  ): Promise<void> {
    const activeKey = this.getActiveIndexKey(record.channel, record.userId)

    await CmsStorage.set<CmsPasswordResetRecord>(
      storageKey,
      record,
      ttlMs,
      this.storageGroup
    )
    await CmsStorage.set<CmsPasswordResetActiveIndex>(
      activeKey,
      {
        storageKey,
        tokenHash: record.tokenHash,
        expiresAt: record.expiresAt
      },
      ttlMs,
      this.storageGroup
    )
  }

  /**
   * Validates that a new password is a string meeting `minPasswordLength`.
   *
   * Проверяет, что новый пароль является строкой длиной не менее `minPasswordLength`.
   * @param password Candidate new password / Проверяемый новый пароль
   */
  protected validatePasswordLength(password: unknown): void {
    if (!isString(password) || password.length < this.minPasswordLength) {
      ErrorCenterThrow.on({
        group: CMS_PASSWORD_ERROR_GROUP,
        code: 'invalidPassword',
        message: `Password must be at least ${this.minPasswordLength} characters long.`,
        details: { minLength: this.minPasswordLength }
      })
    }
  }

  /**
   * Verifies an email reset token digest and its active pointer in `CmsStorage`.
   *
   * Проверяет хэш email-токена сброса и его активный указатель в `CmsStorage`.
   * @param rawToken Raw opaque token / Исходный непрозрачный токен
   * @param now Reference timestamp in milliseconds / Опорная временная метка в мс
   * @returns Matched record and storage key, or undefined / Найденная запись и ключ или undefined
   */
  protected async verifyEmailRecord(
    rawToken: unknown,
    now: number
  ): Promise<{ record: CmsPasswordResetRecord, storageKey: string } | undefined> {
    const normalizedToken = isString(rawToken) ? rawToken.trim() : ''
    if (normalizedToken.length === 0) {
      return undefined
    }

    const tokenHash = await CmsAuthToken.hash(normalizedToken)
    const storageKey = `${EMAIL_TOKEN_KEY_PREFIX}${tokenHash}`
    const record = await CmsStorage.get<CmsPasswordResetRecord>(
      storageKey,
      this.storageGroup
    )

    if (
      !record
      || record.channel !== CmsPasswordResetChannel.email
      || record.expiresAt <= now
      || !CmsAuthToken.isEqual(record.tokenHash, tokenHash)
    ) {
      return undefined
    }

    const activeIndex = await CmsStorage.get<CmsPasswordResetActiveIndex>(
      this.getActiveIndexKey(CmsPasswordResetChannel.email, record.userId),
      this.storageGroup
    )

    if (!activeIndex || !CmsAuthToken.isEqual(activeIndex.tokenHash, tokenHash)) {
      return undefined
    }

    return { record, storageKey }
  }

  /**
   * Verifies that none of the provided rate-limit keys are currently locked out.
   *
   * Проверяет, что ни один из переданных ключей ограничения не заблокирован.
   * @param keys Rate-limit keys / Ключи ограничения
   * @param now Reference timestamp in milliseconds / Опорная временная метка в мс
   */
  protected async verifyRateLimitKeys(
    keys: readonly string[],
    now: number
  ): Promise<void> {
    for (const key of keys) {
      await this.rateLimiter.verify(key, now)
    }
  }

  /**
   * Verifies a scoped SMS OTP code digest against `CmsStorage`, incrementing attempts on mismatch.
   *
   * Проверяет хэш SMS OTP-кода в `CmsStorage`, увеличивая счётчик попыток при несовпадении.
   * @param normalizedPhone Normalized E.164 digit-only phone number / Нормализованный номер телефона
   * @param rawCode Raw numeric OTP code / Исходный цифровой OTP-код
   * @param now Reference timestamp in milliseconds / Опорная временная метка в мс
   * @returns Matched record and storage key, or undefined / Найденная запись и ключ или undefined
   */
  protected async verifySmsRecord(
    normalizedPhone: string | null | undefined,
    rawCode: unknown,
    now: number
  ): Promise<{ record: CmsPasswordResetRecord, storageKey: string } | undefined> {
    const normalizedCode = isString(rawCode) ? rawCode.trim() : ''
    if (!normalizedPhone || normalizedCode.length === 0) {
      return undefined
    }

    const storageKey = `${SMS_CODE_KEY_PREFIX}${normalizedPhone}`
    const record = await CmsStorage.get<CmsPasswordResetRecord>(
      storageKey,
      this.storageGroup
    )

    if (
      !record
      || record.channel !== CmsPasswordResetChannel.sms
      || record.expiresAt <= now
      || record.attempts >= record.maxAttempts
    ) {
      return undefined
    }

    const candidateHash = await CmsAuthToken.hash(`sms:${normalizedPhone}:${normalizedCode}`)
    if (!CmsAuthToken.isEqual(record.tokenHash, candidateHash)) {
      await this.recordSmsCodeFailure(storageKey, record, now)
      return undefined
    }

    const activeIndex = await CmsStorage.get<CmsPasswordResetActiveIndex>(
      this.getActiveIndexKey(CmsPasswordResetChannel.sms, record.userId),
      this.storageGroup
    )

    if (!activeIndex || !CmsAuthToken.isEqual(activeIndex.tokenHash, record.tokenHash)) {
      return undefined
    }

    return { record, storageKey }
  }
}
