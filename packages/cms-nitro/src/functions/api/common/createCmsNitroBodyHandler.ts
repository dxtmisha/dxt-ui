import {
  defineHandler,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import type {
  CmsApiResponse,
  CmsDbInstance
} from '@dxtmisha/cms-api'

import { readCmsNitroBody } from './readCmsNitroBody'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler that reads the JSON request body and delegates directly to `callback`.
 *
 * Создаёт обработчик маршрута Nitro / H3, который читает тело запроса JSON и напрямую делегирует выполнение в `callback`.
 * @param callback CMS API function accepting the request body / Функция CMS API, принимающая тело запроса
 * @param options Optional handler configuration / Необязательная конфигурация обработчика
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsNitroBodyHandler<TOptions extends object, TResponse>(
  callback: (options: TOptions, databaseInstance?: CmsDbInstance) => Promise<CmsApiResponse<TResponse>>,
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<TResponse>>> {
  return defineHandler(async (event: H3Event) => {
    const body = await readCmsNitroBody<TOptions>(event)

    return await callback(body as TOptions, options.databaseInstance)
  })
}
