import {
  defineHandler,
  getQuery,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import type {
  CmsApiResponse,
  CmsAuthResolveOptions,
  CmsDbInstance
} from '@dxtmisha/cms-api'

import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler that extracts `CmsAuthResolveOptions` from query parameters (`skipTouch`) and delegates to `callback`.
 *
 * Создаёт обработчик маршрута Nitro / H3, который извлекает `CmsAuthResolveOptions` из query-параметров (`skipTouch`) и делегирует выполнение в `callback`.
 * @param callback CMS auth API function accepting resolve options / Функция API аутентификации CMS, принимающая параметры разрешения сессии
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsNitroAuthResolveHandler<TResponse>(
  callback: (
    resolveOptions: CmsAuthResolveOptions,
    databaseInstance?: CmsDbInstance
  ) => Promise<CmsApiResponse<TResponse>>,
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<TResponse>>> {
  return defineHandler(async (event: H3Event) => {
    const query = getQuery(event)
    const resolveOptions: CmsAuthResolveOptions = {
      ...(query.skipTouch === 'true' ? { skipTouch: true } : {})
    }

    return await callback(resolveOptions, options.databaseInstance)
  })
}
