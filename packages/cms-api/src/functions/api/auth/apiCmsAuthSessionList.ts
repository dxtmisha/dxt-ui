import { CmsAuth } from '../../../classes/auth/CmsAuth'
import type { CmsDbInstance } from '../../../classes/CmsDbInstance'
import { executeCmsApi } from '../../executeCmsApi'
import type { CmsApiResponse } from '../../../types/cmsApiTypes'
import type {
  CmsAuthConfig,
  CmsAuthResolveOptions,
  CmsSessionPublicItem
} from '../../../types/cmsAuthTypes'

/**
 * Authenticates the caller and returns the list of active (non-revoked, non-expired) public sessions for the user,
 * marking the caller's current session with `isCurrent: true`.
 *
 * Аутентифицирует пользователя и возвращает список его активных (неотозванных и неистёкших) публичных сессий,
 * помечая текущую сессию флагом `isCurrent: true`.
 * @param options Optional explicit token / Необязательный явный токен
 * @param authConfig Optional `CmsAuth` configuration overrides / Необязательные настройки `CmsAuth`
 * @param databaseInstance Optional CMS database instance manager / Необязательный менеджер экземпляра базы данных CMS
 * @returns Standard CMS API response with active session list / Стандартный ответ CMS API со списком активных сессий
 */
export async function apiCmsAuthSessionList(
  options: CmsAuthResolveOptions = {},
  authConfig?: CmsAuthConfig,
  databaseInstance?: CmsDbInstance
): Promise<CmsApiResponse<CmsSessionPublicItem[]>> {
  return await executeCmsApi<CmsSessionPublicItem[]>(async () => {
    const auth = new CmsAuth(authConfig, databaseInstance)
    const authenticated = await auth.authenticate(options)

    return await auth.getActiveSessions(
      authenticated.data.user.id,
      authenticated.data.session.id
    )
  })
}
