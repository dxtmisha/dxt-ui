import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsRoleGet,
  type CmsApiResponse,
  type CmsRoleJson
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for fetching a single CMS role (`GET /roles/:id`).
 * Delegates lookup to `apiCmsRoleGet` using the request body.
 *
 * Создаёт обработчик маршрута Nitro / H3 для получения одной записи роли CMS (`GET /roles/:id`).
 * Делегирует поиск функции `apiCmsRoleGet` по телу запроса.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsRoleGetHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsRoleJson>>> {
  return createCmsNitroBodyHandler(apiCmsRoleGet, options)
}
