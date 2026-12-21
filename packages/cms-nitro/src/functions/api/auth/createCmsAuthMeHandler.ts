import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsAuthMe,
  type CmsApiResponse,
  type CmsAuthSessionData
} from '@dxtmisha/cms-api'

import { createCmsNitroAuthResolveHandler } from '../common/createCmsNitroAuthResolveHandler'
import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for resolving the currently authenticated CMS user (`GET /auth/me`).
 * Delegates session resolution and sliding cookie refresh to `apiCmsAuthMe`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для получения текущего аутентифицированного пользователя CMS (`GET /auth/me`).
 * Делегирует разрешение сессии и скользящее продление cookie функции `apiCmsAuthMe`.
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsAuthMeHandler(
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsAuthSessionData>>> {
  return createCmsNitroAuthResolveHandler(apiCmsAuthMe, options)
}
