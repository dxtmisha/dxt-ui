import { CmsAuth } from '../../../classes/auth/CmsAuth'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsAuthConfig,
  CmsAuthLoginOptions,
  CmsAuthSessionData
} from '../../../types/cmsAuthTypes'

/**
 * Authenticates an Admin UI user with identifier and password, creates a server-side session,
 * writes the `HttpOnly` session cookie via `CookieStorage`, and returns a standard `CmsApiResponse`.
 *
 * Аутентифицирует пользователя Admin UI по логину/email и паролю, создаёт серверную сессию,
 * записывает `HttpOnly` cookie сессии через `CookieStorage` и возвращает стандартный `CmsApiResponse`.
 * @param options Login credentials and client metadata / Учётные данные и метаданные клиента
 * @param authConfig Optional `CmsAuth` configuration overrides / Необязательные настройки `CmsAuth`
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response with public user and session data / Стандартный ответ CMS API с публичными данными пользователя и сессии
 */
export async function apiCmsAuthLogin(
  options: CmsAuthLoginOptions,
  authConfig?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsAuthSessionData>> {
  return await executeCmsApi<CmsAuthSessionData>(async () => {
    const auth = new CmsAuth(authConfig, databaseInstance)
    const result = await auth.login(options)

    return result.data
  })
}
