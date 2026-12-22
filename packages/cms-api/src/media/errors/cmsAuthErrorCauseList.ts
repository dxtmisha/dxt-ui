import type { ErrorCenterCauseList } from '@dxtmisha/functional-basic'

/** Error group name for CMS authentication and session operations / Имя группы ошибок для операций аутентификации и сессий CMS */
export const CMS_AUTH_ERROR_GROUP = 'cms-auth'

/**
 * Error cause definitions for CMS authentication and session operations.
 *
 * Список описаний причин ошибок для операций аутентификации и сессий CMS.
 */
export const cmsAuthErrorCauseList: ErrorCenterCauseList = [
  // Inactive, blocked, suspended, or unactivated user account / Неактивная, заблокированная, приостановленная или неактивированная учётная запись
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'accountInactive',
    label: 'Account Inactive',
    message: 'User account is not active.'
  },
  // Web Crypto API unavailable for opaque token generation or hashing / Web Crypto API недоступен для генерации или хэширования токенов
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'cryptoUnavailable',
    label: 'Auth Crypto Unavailable',
    message: 'Web Crypto API (crypto.subtle and crypto.getRandomValues) is unavailable.'
  },
  // Forbidden action or resource ownership mismatch / Запрещённое действие или отсутствие прав на ресурс
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'forbidden',
    label: 'Access Forbidden',
    message: 'You do not have permission to perform this action.'
  },
  // Invalid login identifier or password / Некорректный логин или пароль
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'invalidCredentials',
    label: 'Invalid Credentials',
    message: 'Invalid identifier or password.'
  },
  // Too many failed authentication attempts / Превышено количество неудачных попыток входа
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'rateLimited',
    label: 'Too Many Attempts',
    message: 'Too many authentication attempts. Please try again later.'
  },
  // Session create error / Ошибка создания сессии
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'create',
    label: 'Session Create Error',
    message: 'Failed to create CMS session.'
  },
  // Session delete error / Ошибка удаления сессии
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'delete',
    label: 'Session Delete Error',
    message: 'Failed to delete CMS session.'
  },
  // Session not found / Сессия не найдена
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'notFound',
    label: 'Session Not Found',
    message: 'Requested CMS session was not found.'
  },
  // Session update error / Ошибка обновления сессии
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'update',
    label: 'Session Update Error',
    message: 'Failed to update CMS session.'
  },
  // Missing, invalid, expired, or revoked session / Отсутствующая, недействительная, истёкшая или отозванная сессия
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'unauthorized',
    label: 'Unauthorized',
    message: 'Authentication is required.'
  },
  // Unsupported password reset channel / Неподдерживаемый канал сброса пароля
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'invalidResetChannel',
    label: 'Invalid Password Reset Channel',
    message: 'Password reset channel must be either "email" or "sms".'
  },
  // Invalid, expired, superseded, or exhausted password reset token or code / Недействительный, истёкший, заменённый или исчерпанный токен или код сброса пароля
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'invalidResetToken',
    label: 'Invalid Password Reset Token',
    message: 'Password reset token or code is invalid or expired.'
  },
  // Requested password reset delivery provider is not configured / Провайдер доставки для выбранного канала сброса пароля не настроен
  {
    group: CMS_AUTH_ERROR_GROUP,
    code: 'resetChannelUnavailable',
    label: 'Password Reset Channel Unavailable',
    message: 'Password reset delivery channel is not configured.'
  }
]
