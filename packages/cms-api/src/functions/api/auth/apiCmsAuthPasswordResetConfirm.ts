import { CmsAuth } from '../../../classes/auth/CmsAuth'
import { CmsAuthPasswordReset } from '../../../classes/auth/CmsAuthPasswordReset'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsPasswordResetConfirmOptions,
  CmsPasswordResetConfirmResult
} from '../../../types/cmsPasswordResetTypes'

/**
 * Confirms a password reset via email token or SMS code, updates the user's password hash,
 * revokes active sessions by default (and clears the current session cookie via `CookieStorage`),
 * and returns a standard `CmsApiResponse`.
 *
 * Подтверждает сброс пароля по email-токену или SMS-коду, обновляет хэш пароля пользователя,
 * по умолчанию отзывает активные сессии (и очищает текущую cookie сессии через `CookieStorage`)
 * и возвращает стандартный `CmsApiResponse`.
 * @param options Reset confirmation payload and new password / Данные подтверждения сброса и новый пароль
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response with reset status and revoked session count / Стандартный ответ CMS API со статусом сброса и числом отозванных сессий
 */
export async function apiCmsAuthPasswordResetConfirm(
  options: CmsPasswordResetConfirmOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsPasswordResetConfirmResult>> {
  return await executeCmsApi<CmsPasswordResetConfirmResult>(async () => {
    const passwordReset = new CmsAuthPasswordReset(undefined, databaseInstance)
    const result = await passwordReset.confirm(options)

    if (passwordReset.isSessionRevocationEnabled(options.revokeSessions)) {
      new CmsAuth(undefined, databaseInstance).clearSessionCookie()
    }

    return result
  })
}
