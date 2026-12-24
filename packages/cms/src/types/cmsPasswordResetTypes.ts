/** Supported delivery channels for CMS password reset / Поддерживаемые каналы доставки сброса пароля CMS */
export enum CmsPasswordResetChannel {
  /** Email delivery channel / Канал доставки email */
  email = 'email',
  /** SMS delivery channel / Канал доставки SMS */
  sms = 'sms'
}

/** Request payload for initiating a password reset (`POST /auth/password-reset/request`) / Данные запроса для инициации сброса пароля (`POST /auth/password-reset/request`) */
export interface CmsPasswordResetRequestPayload {
  /** Reset delivery channel (`'email'` or `'sms'`) / Канал доставки сброса (`'email'` или `'sms'`) */
  channel: CmsPasswordResetChannel
  /** Target email address or phone number / Email или номер телефона получателя */
  identifier: string
}

/** Response data returned by `POST /auth/password-reset/request` / Данные ответа от `POST /auth/password-reset/request` */
export interface CmsPasswordResetRequestData {
  /** Always `true` when accepted (prevents account enumeration) / Всегда `true` при принятии запроса (защита от перебора аккаунтов) */
  accepted: true
  /** Delivery channel used / Использованный канал доставки */
  channel: CmsPasswordResetChannel
  /** Token or code lifetime in milliseconds / Время жизни токена или кода в миллисекундах */
  expiresInMs: number
  /** Delay before another send is accepted / Пауза до следующей отправки */
  resendAfterMs?: number
  /** Delay before retrying after a rate-limited rejection / Пауза перед повторной попыткой при отклонении */
  retryAfterMs?: number
}

/** Email verification payload (`POST /auth/password-reset/verify`) / Данные проверки для канала email (`POST /auth/password-reset/verify`) */
export interface CmsPasswordResetEmailVerifyPayload {
  /** Email reset channel / Канал сброса email */
  channel: CmsPasswordResetChannel.email
  /** Raw opaque reset token received via email / Непрозрачный токен сброса из email */
  token: string
}

/** SMS verification payload (`POST /auth/password-reset/verify`) / Данные проверки для канала SMS (`POST /auth/password-reset/verify`) */
export interface CmsPasswordResetSmsVerifyPayload {
  /** SMS reset channel / Канал сброса SMS */
  channel: CmsPasswordResetChannel.sms
  /** User phone number / Номер телефона пользователя */
  phone: string
  /** One-time numeric code received via SMS / Одноразовый цифровой код из SMS */
  code: string
}

/** Verification payload union for `POST /auth/password-reset/verify` / Объединённый тип данных проверки для `POST /auth/password-reset/verify` */
export type CmsPasswordResetVerifyPayload =
  | CmsPasswordResetEmailVerifyPayload
  | CmsPasswordResetSmsVerifyPayload

/** Response data returned by `POST /auth/password-reset/verify` / Данные ответа от `POST /auth/password-reset/verify` */
export interface CmsPasswordResetVerifyData {
  /** Whether the token or code is currently valid / Действителен ли токен или код */
  valid: true
  /** Verified delivery channel / Проверенный канал доставки */
  channel: CmsPasswordResetChannel
  /** Expiration timestamp (ISO string in JSON) / Время истечения (ISO-строка в JSON) */
  expiresAt: string
}

/** Email confirmation payload (`POST /auth/password-reset/confirm`) / Данные подтверждения для канала email (`POST /auth/password-reset/confirm`) */
export interface CmsPasswordResetEmailConfirmPayload extends CmsPasswordResetEmailVerifyPayload {
  /** New plain-text password / Новый пароль */
  password: string
}

/** SMS confirmation payload (`POST /auth/password-reset/confirm`) / Данные подтверждения для канала SMS (`POST /auth/password-reset/confirm`) */
export interface CmsPasswordResetSmsConfirmPayload extends CmsPasswordResetSmsVerifyPayload {
  /** New plain-text password / Новый пароль */
  password: string
}

/** Confirmation payload union for `POST /auth/password-reset/confirm` / Объединённый тип данных подтверждения для `POST /auth/password-reset/confirm` */
export type CmsPasswordResetConfirmPayload =
  | CmsPasswordResetEmailConfirmPayload
  | CmsPasswordResetSmsConfirmPayload

/** Response data returned by `POST /auth/password-reset/confirm` / Данные ответа от `POST /auth/password-reset/confirm` */
export interface CmsPasswordResetConfirmData {
  /** Whether the password was reset successfully / Был ли пароль успешно сброшен */
  reset: true
  /** Number of active user sessions revoked after reset / Количество отозванных активных сессий пользователя после сброса */
  revokedSessionsCount: number
}
