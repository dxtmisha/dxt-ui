import { CmsAuth } from '../../../classes/auth/CmsAuth'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsAuthConfig,
  CmsAuthResolveOptions
} from '../../../types/cmsAuthTypes'

/** Input options for revoking a specific session owned by the authenticated user / Входные параметры для отзыва конкретной сессии текущего пользователя */
export interface ApiCmsAuthSessionRevokeOptions extends CmsAuthResolveOptions {
  /** Target session identifier to revoke / Идентификатор отзываемой сессии */
  sessionId: number
}

/** Response payload returned by `apiCmsAuthSessionRevoke` / Данные ответа функции `apiCmsAuthSessionRevoke` */
export interface ApiCmsAuthSessionRevokeData {
  /** Whether the target session was revoked / Была ли отозвана целевая сессия */
  revoked: boolean
}

/**
 * Authenticates the caller and revokes a specific session belonging to that user.
 * Automatically clears the session cookie via `CookieStorage` if the user revoked their own current session.
 *
 * Аутентифицирует пользователя и отзывает указанную сессию, принадлежащую этому пользователю.
 * Автоматически очищает cookie сессии через `CookieStorage`, если пользователь отозвал собственную текущую сессию.
 * @param options Session resolution inputs and `sessionId` / Источники сессии и `sessionId`
 * @param authConfig Optional `CmsAuth` configuration overrides / Необязательные настройки `CmsAuth`
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response with revocation status / Стандартный ответ CMS API со статусом отзыва
 */
export async function apiCmsAuthSessionRevoke(
  options: ApiCmsAuthSessionRevokeOptions,
  authConfig?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<ApiCmsAuthSessionRevokeData>> {
  return await executeCmsApi<ApiCmsAuthSessionRevokeData>(async () => {
    const auth = new CmsAuth(authConfig, databaseInstance)
    const authenticated = await auth.authenticate({
      ...options,
      skipTouch: true
    })
    const revoked = await auth.revokeSession(
      authenticated.data.user.id,
      options.sessionId
    )

    if (authenticated.data.session.id === options.sessionId) {
      auth.clearSessionCookie()
    }

    return {
      revoked
    }
  })
}
