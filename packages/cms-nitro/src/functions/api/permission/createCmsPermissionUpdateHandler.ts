import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsPermissionUpdate,
  type CmsApiResponse,
  type CmsDbCreatedOriginJson,
  type CmsPermission
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for updating a CMS permission (`PUT /permissions/:id`, `PATCH /permissions/:id`).
 * Delegates validation and partial updates to `apiCmsPermissionUpdate`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для обновления права доступа CMS (`PUT /permissions/:id`, `PATCH /permissions/:id`).
 * Делегирует проверку данных и частичное обновление функции `apiCmsPermissionUpdate`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsPermissionUpdateHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>> {
  return createCmsNitroBodyHandler(apiCmsPermissionUpdate, options)
}
