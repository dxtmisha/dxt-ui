import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsPermissionGet,
  type CmsApiResponse,
  type CmsDbCreatedOriginJson,
  type CmsPermission
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for fetching a single CMS permission (`GET /permissions/:id`).
 * Delegates lookup to `apiCmsPermissionGet` using the request body.
 *
 * Создаёт обработчик маршрута Nitro / H3 для получения одной записи права доступа CMS (`GET /permissions/:id`).
 * Делегирует поиск функции `apiCmsPermissionGet` по телу запроса.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsPermissionGetHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>> {
  return createCmsNitroBodyHandler(apiCmsPermissionGet, options)
}
