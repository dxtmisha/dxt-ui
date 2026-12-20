import {
  defineHandler,
  getQuery,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import {
  apiCmsAuthSessionList,
  type CmsApiResponse,
  type CmsAuthResolveOptions,
  type CmsSessionPublicItem
} from '@dxtmisha/cms-api'

import { executeCmsNitroAuth } from '../../common/executeCmsNitroAuth'
import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for listing active sessions of the authenticated CMS user (`GET /auth/sessions`).
 * Delegates authentication and session listing to `apiCmsAuthSessionList`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для получения списка активных сессий текущего пользователя CMS (`GET /auth/sessions`).
 * Делегирует аутентификацию и получение списка сессий функции `apiCmsAuthSessionList`.
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsAuthSessionListHandler(
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsSessionPublicItem[]>>> {
  return defineHandler(async (event: H3Event) => {
    const query = getQuery(event)
    const resolveOptions: CmsAuthResolveOptions = {
      ...(query.skipTouch === 'true' ? { skipTouch: true } : {})
    }

    return await executeCmsNitroAuth(
      event,
      () => apiCmsAuthSessionList(resolveOptions, options.authConfig, options.databaseInstance)
    )
  })
}
