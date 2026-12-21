import {
  defineHandler,
  getQuery,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import type {
  CmsApiResponse,
  CmsDbInstance
} from '@dxtmisha/cms-api'

import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 list handler that reads the query string parameters and delegates directly to `callback`.
 *
 * Создаёт обработчик списка Nitro / H3, который читает параметры query и напрямую делегирует выполнение в `callback`.
 * @param callback CMS API list function / Функция списка CMS API
 * @param options Optional handler configuration / Необязательная конфигурация обработчика
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsNitroListHandler<TOptions extends object, TResponse>(
  callback: (options: TOptions, databaseInstance?: CmsDbInstance) => Promise<CmsApiResponse<TResponse>>,
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<TResponse>>> {
  return defineHandler(async (event: H3Event) => {
    return await callback(getQuery(event) as TOptions, options.databaseInstance)
  })
}
