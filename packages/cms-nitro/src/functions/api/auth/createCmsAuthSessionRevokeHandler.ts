import {
  defineHandler,
  getRouterParam,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import {
  apiCmsAuthSessionRevoke,
  type ApiCmsAuthSessionRevokeData,
  type ApiCmsAuthSessionRevokeOptions,
  type CmsApiResponse
} from '@dxtmisha/cms-api'

import {
  executeCmsNitroAuth,
  readCmsNitroAuthBody
} from './executeCmsNitroAuth'
import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for revoking a specific CMS user session (`POST /auth/sessions/revoke` or `DELETE /auth/sessions/:sessionId`).
 * Delegates session ownership verification, revocation, and cookie cleanup to `apiCmsAuthSessionRevoke`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для отзыва конкретной сессии пользователя CMS (`POST /auth/sessions/revoke` или `DELETE /auth/sessions/:sessionId`).
 * Делегирует проверку владельца, отзыв сессии и очистку cookie функции `apiCmsAuthSessionRevoke`.
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsAuthSessionRevokeHandler(
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<ApiCmsAuthSessionRevokeData>>> {
  return defineHandler(async (event: H3Event) => {
    const body = await readCmsNitroAuthBody<ApiCmsAuthSessionRevokeOptions>(event)
    const routeSessionId = getRouterParam(event, 'sessionId')
    const sessionId = routeSessionId !== undefined
      ? Number(routeSessionId)
      : Number(body.sessionId)

    const revokeOptions: ApiCmsAuthSessionRevokeOptions = {
      sessionId,
      ...(body.token !== undefined ? { token: body.token } : {}),
      ...(body.skipTouch !== undefined ? { skipTouch: body.skipTouch } : {})
    }

    return await executeCmsNitroAuth(
      event,
      () => apiCmsAuthSessionRevoke(revokeOptions, options.authConfig, options.databaseInstance)
    )
  })
}
