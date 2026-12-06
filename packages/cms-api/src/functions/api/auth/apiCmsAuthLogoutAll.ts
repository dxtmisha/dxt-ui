import { CmsAuth } from '../../../classes/auth/CmsAuth'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsAuthConfig,
  CmsAuthResolveOptions
} from '../../../types/cmsAuthTypes'

/** Input options for revoking all active sessions of the authenticated user / Входные параметры для отзыва всех активных сессий текущего пользователя */
export interface ApiCmsAuthLogoutAllOptions extends CmsAuthResolveOptions {
  /** Whether to keep the caller's current session active (defaults to `false`) / Оставить ли текущую сессию пользователя активной (по умолчанию `false`) */
  keepCurrent?: boolean
}

/** Response payload returned by `apiCmsAuthLogoutAll` / Данные ответа функции `apiCmsAuthLogoutAll` */
export interface ApiCmsAuthLogoutAllData {
  /** Number of active sessions revoked / Количество отозванных активных сессий */
  revokedCount: number
}

/**
 * Authenticates the caller and revokes all active sessions belonging to that user (sign out from all or all other devices),
 * clearing the session cookie via `CookieStorage` unless `keepCurrent` is true.
 *
 * Аутентифицирует пользователя и отзывает все его активные сессии (выход со всех или со всех остальных устройств),
 * очищая cookie сессии через `CookieStorage`, если `keepCurrent` не равен `true`.
 * @param options Session resolution inputs and `keepCurrent` flag / Источники сессии и флаг `keepCurrent`
 * @param authConfig Optional `CmsAuth` configuration overrides / Необязательные настройки `CmsAuth`
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response with count of revoked sessions / Стандартный ответ CMS API с количеством отозванных сессий
 */
export async function apiCmsAuthLogoutAll(
  options: ApiCmsAuthLogoutAllOptions = {},
  authConfig?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>> {
  return await executeCmsApi<ApiCmsAuthLogoutAllData>(async () => {
    const auth = new CmsAuth(authConfig, databaseInstance)
    const authenticated = await auth.authenticate({
      ...options,
      skipTouch: true
    })
    const currentSessionId = authenticated.data.session.id
    const result = await auth.logoutAll(
      authenticated.data.user.id,
      options.keepCurrent ? currentSessionId : undefined
    )

    return {
      revokedCount: result.revokedCount
    }
  })
}
