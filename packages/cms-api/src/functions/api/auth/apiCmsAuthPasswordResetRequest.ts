import { CmsAuthPasswordReset } from '../../../classes/auth/CmsAuthPasswordReset'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsPasswordResetRequestOptions,
  CmsPasswordResetRequestResult
} from '../../../types/cmsPasswordResetTypes'

/**
 * Initiates a password reset flow via email (opaque token/link) or SMS (one-time numeric code)
 * and returns a standard `CmsApiResponse` with an anti-enumeration payload.
 *
 * Инициирует процесс сброса пароля через email (непрозрачный токен/ссылка) или SMS (одноразовый цифровой код)
 * и возвращает стандартный `CmsApiResponse` без раскрытия существования аккаунта.
 * @param options Reset channel, target identifier, and optional client IP / Канал сброса, идентификатор получателя и необязательный IP клиента
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response with acceptance metadata / Стандартный ответ CMS API с данными о принятии запроса
 */
export async function apiCmsAuthPasswordResetRequest(
  options: CmsPasswordResetRequestOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsPasswordResetRequestResult>> {
  return await executeCmsApi<CmsPasswordResetRequestResult>(async () => {
    const passwordReset = new CmsAuthPasswordReset(undefined, databaseInstance)

    return await passwordReset.request(options)
  })
}
