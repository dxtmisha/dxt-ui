import type { CmsAuthRateLimitOptions } from './cmsAuthTypes'
import type {
  CmsEmailMessage,
  CmsSmsMessage
} from './cmsNotificationTypes'
import type { CmsUserPublic } from './cmsUserTypes'

/** Supported delivery channels for password reset / Поддерживаемые каналы доставки сброса пароля */
export enum CmsPasswordResetChannel {
  /** Email link or opaque token / Ссылка или непрозрачный токен по email */
  email = 'email',
  /** SMS one-time numeric code / Одноразовый цифровой код по SMS */
  sms = 'sms'
}

/** Accepted password reset channel input values / Допустимые входные значения канала сброса пароля */
export type CmsPasswordResetChannelInput = CmsPasswordResetChannel | `${CmsPasswordResetChannel}`

/** Stored password reset record persisted as a SHA-256 hash in `CmsStorage` / Запись сброса пароля, сохраняемая в `CmsStorage` в виде SHA-256 хэша */
export interface CmsPasswordResetRecord {
  /** Target user identifier / Идентификатор пользователя */
  userId: number
  /** Reset channel used to issue the token or code / Канал сброса, через который был выдан токен или код */
  channel: CmsPasswordResetChannel
  /** SHA-256 hexadecimal digest of the token or scoped SMS code / SHA-256 hex-хэш токена или SMS-кода */
  tokenHash: string
  /** Normalized E.164 digit-only phone number for SMS records / Нормализованный телефон (цифры E.164) для SMS-записей */
  phone?: string
  /** Failed verification attempts counted against this record / Количество неудачных попыток проверки этой записи */
  attempts: number
  /** Maximum allowed verification attempts before invalidation / Максимальное число попыток проверки до аннулирования */
  maxAttempts: number
  /** Creation timestamp in milliseconds / Временная метка создания в миллисекундах */
  createdAt: number
  /** Expiration timestamp in milliseconds / Временная метка истечения в миллисекундах */
  expiresAt: number
}

/** Active reset pointer mapping `(userId, channel)` to the latest issued storage record / Указатель активного сброса для пары `(userId, channel)` */
export interface CmsPasswordResetActiveIndex {
  /** Storage key of the active reset record / Ключ активной записи сброса в хранилище */
  storageKey: string
  /** SHA-256 hexadecimal digest of the active token or code / SHA-256 hex-хэш активного токена или кода */
  tokenHash: string
  /** Expiration timestamp in milliseconds / Временная метка истечения в миллисекундах */
  expiresAt: number
}

/** Context passed to custom email message builders / Контекст для пользовательского формирования email-сообщения */
export interface CmsPasswordResetEmailContext {
  /** Public user snapshot without `passwordHash` / Публичные данные пользователя без `passwordHash` */
  user: CmsUserPublic
  /** Raw opaque reset token intended strictly for outbound email delivery / Исходный непрозрачный токен сброса только для отправки в письме */
  token: string
  /** Optional generated password reset URL / Необязательная ссылка сброса пароля */
  resetUrl?: string
  /** Expiration date of the reset token / Дата истечения срока действия токена */
  expiresAt: Date
  /** Token lifetime in milliseconds / Срок действия токена в миллисекундах */
  expiresInMs: number
  /** Resolved locale code for localized formatting / Выбранный код локали для форматирования */
  locale?: string
}

/** Context passed to custom SMS message builders / Контекст для пользовательского формирования SMS-сообщения */
export interface CmsPasswordResetSmsContext {
  /** Public user snapshot without `passwordHash` / Публичные данные пользователя без `passwordHash` */
  user: CmsUserPublic
  /** Normalized E.164 digit-only phone number / Нормализованный номер телефона (цифры E.164) */
  phone: string
  /** Raw one-time numeric SMS code intended strictly for outbound SMS delivery / Исходный одноразовый SMS-код только для отправки */
  code: string
  /** Expiration date of the reset code / Дата истечения срока действия кода */
  expiresAt: Date
  /** Code lifetime in milliseconds / Срок действия кода в миллисекундах */
  expiresInMs: number
  /** Resolved locale code for localized formatting / Выбранный код локали для форматирования */
  locale?: string
}

/** Configuration options for `CmsAuthPasswordReset` / Параметры конфигурации `CmsAuthPasswordReset` */
export interface CmsPasswordResetConfig {
  /** Logical `CmsStorage` group for password reset records (defaults to `'auth:password-reset'`) / Логическая группа `CmsStorage` для записей сброса пароля (по умолчанию `'auth:password-reset'`) */
  storageGroup?: string
  /** Email reset token lifetime in milliseconds (defaults to 30 minutes) / Время жизни email-токена сброса в мс (по умолчанию 30 минут) */
  emailTokenTtlMs?: number
  /** SMS reset code lifetime in milliseconds (defaults to 10 minutes) / Время жизни SMS-кода сброса в мс (по умолчанию 10 минут) */
  smsCodeTtlMs?: number
  /** Random byte length for email opaque tokens, clamped between 16 and 128 (defaults to 32) / Длина случайных байтов email-токена от 16 до 128 (по умолчанию 32) */
  tokenByteLength?: number
  /** Digit length for SMS numeric codes, clamped between 4 and 10 (defaults to 6) / Длина цифрового SMS-кода от 4 до 10 (по умолчанию 6) */
  smsCodeLength?: number
  /** Maximum failed verification attempts per SMS code before invalidation (defaults to 5) / Максимум неудачных попыток ввода SMS-кода до аннулирования (по умолчанию 5) */
  maxCodeAttempts?: number
  /** Minimum delay in milliseconds between consecutive reset requests for the same identifier and channel (defaults to 30 seconds; `0` disables) / Минимальная пауза в мс между повторными запросами сброса (по умолчанию 30 секунд; `0` отключает) */
  resendCooldownMs?: number
  /** Minimum required length for the new password (defaults to 8) / Минимальная длина нового пароля (по умолчанию 8) */
  minPasswordLength?: number
  /** Whether to revoke all active user sessions after a successful password reset (defaults to `true`) / Отзывать ли все активные сессии пользователя после успешного сброса пароля (по умолчанию `true`) */
  revokeSessions?: boolean
  /** Whether to enable rate limiting on reset request, verify, and confirm operations (defaults to `true`) / Включить ли ограничение частоты запросов на этапах запроса, проверки и подтверждения сброса (по умолчанию `true`) */
  enableRateLimit?: boolean
  /** Optional rate-limit thresholds / Необязательные пороги ограничения попыток */
  rateLimitOptions?: CmsAuthRateLimitOptions
  /** Optional base URL used to build email reset links (`?token=...`) / Необязательный базовый URL для формирования ссылки сброса в email (`?token=...`) */
  resetUrl?: string
  /** Optional custom callback to build email reset links / Необязательный пользовательский генератор ссылки сброса для email */
  buildResetUrl?: (token: string, user: CmsUserPublic) => Promise<string> | string
  /** Optional custom email message builder overriding or patching the default template / Необязательный конструктор email-сообщения */
  buildEmailMessage?: (
    context: CmsPasswordResetEmailContext
  ) => Promise<Partial<CmsEmailMessage> | CmsEmailMessage> | Partial<CmsEmailMessage> | CmsEmailMessage
  /** Optional custom SMS message builder overriding or patching the default template / Необязательный конструктор SMS-сообщения */
  buildSmsMessage?: (
    context: CmsPasswordResetSmsContext
  ) => Promise<Partial<CmsSmsMessage> | CmsSmsMessage> | Partial<CmsSmsMessage> | CmsSmsMessage
  /** Optional custom password policy validator invoked before consuming the reset token/code / Необязательная функция проверки политики пароля до расходования токена или кода */
  validatePassword?: (password: string, user: CmsUserPublic) => Promise<boolean> | boolean
}

/** Input options for initiating a password reset via email or SMS / Входные параметры запроса сброса пароля через email или SMS */
export interface CmsPasswordResetRequestOptions {
  /** Reset delivery channel (`'email'` or `'sms'`) / Канал доставки сброса (`'email'` или `'sms'`) */
  channel: CmsPasswordResetChannelInput
  /** Target email address (for `'email'`) or phone number (for `'sms'`) / Email (для `'email'`) или номер телефона (для `'sms'`) */
  identifier: string
  /** Optional client IP address for rate limiting / Необязательный IP-адрес клиента для ограничения частоты запросов */
  ipAddress?: string | null
}

/** Verification input options for the email channel / Входные параметры проверки для канала email */
export interface CmsPasswordResetEmailVerifyOptions {
  /** Email reset channel / Канал сброса email */
  channel: CmsPasswordResetChannel.email | 'email'
  /** Raw opaque reset token received via email / Исходный непрозрачный токен сброса из email */
  token: string
  /** Optional client IP address for rate limiting / Необязательный IP-адрес клиента для ограничения частоты попыток */
  ipAddress?: string | null
}

/** Verification input options for the SMS channel / Входные параметры проверки для канала SMS */
export interface CmsPasswordResetSmsVerifyOptions {
  /** SMS reset channel / Канал сброса SMS */
  channel: CmsPasswordResetChannel.sms | 'sms'
  /** User phone number / Номер телефона пользователя */
  phone: string
  /** One-time numeric code received via SMS / Одноразовый цифровой код из SMS */
  code: string
  /** Optional client IP address for rate limiting / Необязательный IP-адрес клиента для ограничения частоты попыток */
  ipAddress?: string | null
}

/** Discriminated input union for verifying a password reset token or SMS code / Объединённый тип параметров проверки токена или SMS-кода */
export type CmsPasswordResetVerifyOptions =
  | CmsPasswordResetEmailVerifyOptions
  | CmsPasswordResetSmsVerifyOptions

/** Confirmation input options for the email channel / Входные параметры подтверждения сброса для канала email */
export interface CmsPasswordResetEmailConfirmOptions extends CmsPasswordResetEmailVerifyOptions {
  /** New plain-text password / Новый пароль в открытом виде */
  password: string
  /** Optional override for revoking all active user sessions after reset / Необязательное переопределение отзыва всех активных сессий пользователя */
  revokeSessions?: boolean
}

/** Confirmation input options for the SMS channel / Входные параметры подтверждения сброса для канала SMS */
export interface CmsPasswordResetSmsConfirmOptions extends CmsPasswordResetSmsVerifyOptions {
  /** New plain-text password / Новый пароль в открытом виде */
  password: string
  /** Optional override for revoking all active user sessions after reset / Необязательное переопределение отзыва всех активных сессий пользователя */
  revokeSessions?: boolean
}

/** Discriminated input union for confirming a password reset / Объединённый тип параметров подтверждения сброса пароля */
export type CmsPasswordResetConfirmOptions =
  | CmsPasswordResetEmailConfirmOptions
  | CmsPasswordResetSmsConfirmOptions

/** Response payload returned by `CmsAuthPasswordReset.request()` / Результат метода `CmsAuthPasswordReset.request()` */
export interface CmsPasswordResetRequestResult {
  /** Always `true` when accepted to prevent account enumeration / Всегда `true` при принятии запроса для защиты от перебора аккаунтов */
  accepted: true
  /** Delivery channel used / Использованный канал доставки */
  channel: CmsPasswordResetChannel
  /** Token or code lifetime in milliseconds / Время жизни токена или кода в миллисекундах */
  expiresInMs: number
  /** Delay before another request for the same identifier is accepted / Пауза до следующего запроса для того же получателя */
  resendAfterMs: number
}

/** Response payload returned by `CmsAuthPasswordReset.verify()` / Результат метода `CmsAuthPasswordReset.verify()` */
export interface CmsPasswordResetVerifyResult {
  /** Whether the token or code is currently valid / Действителен ли токен или код */
  valid: true
  /** Verified delivery channel / Проверенный канал доставки */
  channel: CmsPasswordResetChannel
  /** Expiration date of the reset token or code / Дата истечения срока действия токена или кода */
  expiresAt: Date
}

/** Response payload returned by `CmsAuthPasswordReset.confirm()` / Результат метода `CmsAuthPasswordReset.confirm()` */
export interface CmsPasswordResetConfirmResult {
  /** Whether the password was reset successfully / Был ли пароль успешно сброшен */
  reset: true
  /** Number of active user sessions revoked after reset / Количество отозванных активных сессий пользователя после сброса */
  revokedSessionsCount: number
}
