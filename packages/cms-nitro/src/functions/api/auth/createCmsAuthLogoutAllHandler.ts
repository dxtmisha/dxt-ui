import {
  defineHandler,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import {
  apiCmsAuthLogoutAll,
  type ApiCmsAuthLogoutAllData,
  type ApiCmsAuthLogoutAllOptions,
  type CmsApiResponse
} from '@dxtmisha/cms-api'

import {
  executeCmsNitroAuth,
  readCmsNitroAuthBody
} from './executeCmsNitroAuth'
import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for revoking all active CMS user sessions (`POST /auth/logout-all`).
 * Delegates session revocation and cookie cleanup to `apiCmsAuthLogoutAll`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для отзыва всех активных сессий пользователя CMS (`POST /auth/logout-all`).
 * Делегирует отзыв сессий и очистку cookie функции `apiCmsAuthLogoutAll`.
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsAuthLogoutAllHandler(
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>>> {
  return defineHandler(async (event: H3Event) => {
    const body = await readCmsNitroAuthBody<ApiCmsAuthLogoutAllOptions>(event)
    const logoutAllOptions: ApiCmsAuthLogoutAllOptions = {
      ...(body.keepCurrent !== undefined ? { keepCurrent: body.keepCurrent } : {}),
      ...(body.token !== undefined ? { token: body.token } : {}),
      ...(body.skipTouch !== undefined ? { skipTouch: body.skipTouch } : {})
    }

    return await executeCmsNitroAuth(
      event,
      () => apiCmsAuthLogoutAll(logoutAllOptions, options.authConfig, options.databaseInstance)
    )
  })
}
