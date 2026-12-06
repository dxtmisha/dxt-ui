import { CmsAuth } from '../../../classes/auth/CmsAuth'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsAuthConfig,
  CmsAuthResolveOptions,
  CmsAuthSessionData
} from '../../../types/cmsAuthTypes'

/**
 * Resolves the currently authenticated Admin UI user and active session from `CookieStorage` (or explicit token),
 * refreshing the sliding session cookie when needed, and returns a standard `CmsApiResponse`.
 *
 * Определяет текущего аутентифицированного пользователя Admin UI и активную сессию из `CookieStorage` (или явного токена),
 * при необходимости продлевая скользящую cookie, и возвращает стандартный `CmsApiResponse`.
 * @param options Optional explicit token or touch settings / Необязательные явный токен или настройки продления
 * @param authConfig Optional `CmsAuth` configuration overrides / Необязательные настройки `CmsAuth`
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response with current user and session data / Стандартный ответ CMS API с данными пользователя и сессии
 */
export async function apiCmsAuthMe(
  options: CmsAuthResolveOptions = {},
  authConfig?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsAuthSessionData>> {
  return await executeCmsApi<CmsAuthSessionData>(async () => {
    const auth = new CmsAuth(authConfig, databaseInstance)
    const result = await auth.authenticate(options)

    return result.data
  })
}
