import { CmsAuthPasswordReset } from '../../../classes/auth/CmsAuthPasswordReset'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsPasswordResetVerifyOptions,
  CmsPasswordResetVerifyResult
} from '../../../types/cmsPasswordResetTypes'

/**
 * Verifies that an email reset token or SMS reset code is currently valid without consuming it
 * and returns a standard `CmsApiResponse`.
 *
 * Проверяет действительность email-токена или SMS-кода сброса пароля без его расходования
 * и возвращает стандартный `CmsApiResponse`.
 * @param options Channel token or phone+code verification input / Параметры проверки токена или телефона с кодом
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response with verification status / Стандартный ответ CMS API со статусом проверки
 */
export async function apiCmsAuthPasswordResetVerify(
  options: CmsPasswordResetVerifyOptions,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsPasswordResetVerifyResult>> {
  return await executeCmsApi<CmsPasswordResetVerifyResult>(async () => {
    const passwordReset = new CmsAuthPasswordReset(undefined, databaseInstance)

    return await passwordReset.verify(options)
  })
}
