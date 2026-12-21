import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsAuthLogout,
  type ApiCmsAuthLogoutData,
  type CmsApiResponse
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../common/createCmsNitroBodyHandler'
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
  return createCmsNitroBodyHandler(apiCmsAuthLogout, options)
}
