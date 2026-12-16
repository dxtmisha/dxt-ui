import {
  defineHandler,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import {
  apiCmsAuthLogout,
  type ApiCmsAuthLogoutData,
  type CmsApiResponse,
  type CmsAuthResolveOptions
} from '@dxtmisha/cms-api'

import {
  executeCmsNitroAuth,
  readCmsNitroAuthBody
} from './executeCmsNitroAuth'
import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for revoking the current CMS user session (`POST /auth/logout`).
 * Delegates session revocation and `HttpOnly` cookie cleanup to `apiCmsAuthLogout`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для выхода из текущей сессии CMS (`POST /auth/logout`).
 * Делегирует отзыв сессии и очистку `HttpOnly` cookie функции `apiCmsAuthLogout`.
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsAuthLogoutHandler(
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<ApiCmsAuthLogoutData>>> {
  return defineHandler(async (event: H3Event) => {
    const body = await readCmsNitroAuthBody<CmsAuthResolveOptions>(event)
    const resolveOptions: CmsAuthResolveOptions = {
      ...(body.token !== undefined ? { token: body.token } : {}),
      ...(body.skipTouch !== undefined ? { skipTouch: body.skipTouch } : {})
    }

    return await executeCmsNitroAuth(
      event,
      () => apiCmsAuthLogout(resolveOptions, options.authConfig, options.databaseInstance)
    )
  })
}
