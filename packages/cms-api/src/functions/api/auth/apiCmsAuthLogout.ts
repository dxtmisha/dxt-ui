import { CmsAuth } from '../../../classes/auth/CmsAuth'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsAuthConfig,
  CmsAuthResolveOptions
} from '../../../types/cmsAuthTypes'

/** Response payload returned by `apiCmsAuthLogout` / Данные ответа функции `apiCmsAuthLogout` */
export interface ApiCmsAuthLogoutData {
  /** Whether an active session was found and revoked / Была ли найдена и отозвана активная сессия */
  revoked: boolean
}

/**
 * Revokes the caller's current server-side session, clears the session cookie via `CookieStorage`,
 * and returns a standard `CmsApiResponse`.
 *
 * Отзывает текущую серверную сессию пользователя, очищает cookie сессии через `CookieStorage`
 * и возвращает стандартный `CmsApiResponse`.
 * @param options Optional explicit token / Необязательный явный токен
 * @param authConfig Optional `CmsAuth` configuration overrides / Необязательные настройки `CmsAuth`
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response with revocation status / Стандартный ответ CMS API со статусом отзыва
 */
export async function apiCmsAuthLogout(
  options: CmsAuthResolveOptions = {},
  authConfig?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<ApiCmsAuthLogoutData>> {
  return await executeCmsApi<ApiCmsAuthLogoutData>(async () => {
    const auth = new CmsAuth(authConfig, databaseInstance)
    const result = await auth.logout(options)

    return {
      revoked: result.revoked
    }
  })
}
