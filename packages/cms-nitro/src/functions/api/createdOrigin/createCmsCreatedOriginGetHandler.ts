import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsCreatedOriginGet,
  type CmsApiResponse,
  type CmsCreatedOrigin
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for fetching a single CMS created origin (`GET /created-origins/:id`).
 * Delegates lookup to `apiCmsCreatedOriginGet` using the request body.
 *
 * Создаёт обработчик маршрута Nitro / H3 для получения одной записи источника создания CMS (`GET /created-origins/:id`).
 * Делегирует поиск функции `apiCmsCreatedOriginGet` по телу запроса.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsCreatedOriginGetHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsCreatedOrigin>>> {
  return createCmsNitroBodyHandler(apiCmsCreatedOriginGet, options)
}
