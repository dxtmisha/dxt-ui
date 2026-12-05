import type { ErrorCenterCauseList } from '@dxtmisha/functional-basic'

/** Error group name for CMS password operations / Имя группы ошибок для операций с паролями CMS */
export const CMS_PASSWORD_ERROR_GROUP = 'cms-password'

/**
 * Error cause definitions for CMS password operations.
 *
 * Список описаний причин ошибок для операций с паролями CMS.
 */
export const cmsPasswordErrorCauseList: ErrorCenterCauseList = [
  // Empty or invalid password input / Пустой или некорректный пароль
  {
    group: CMS_PASSWORD_ERROR_GROUP,
    code: 'invalidPassword',
    label: 'Invalid Password',
    message: 'Password must be a non-empty string.'
  },
  // Web Crypto API is unavailable in the runtime environment / Web Crypto API недоступен в текущем окружении выполнения
  {
    group: CMS_PASSWORD_ERROR_GROUP,
    code: 'unavailable',
    label: 'Password Crypto Unavailable',
    message: 'Web Crypto API (crypto.subtle) is unavailable and no custom password listener is configured.'
  }
]
