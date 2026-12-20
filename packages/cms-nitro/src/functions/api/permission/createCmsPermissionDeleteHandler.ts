import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsPermissionDelete,
  type CmsApiResponse
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for soft-deleting a CMS permission (`DELETE /permissions/:id`).
 * Delegates validation and soft-deletion to `apiCmsPermissionDelete`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для мягкого удаления права доступа CMS (`DELETE /permissions/:id`).
 * Делегирует проверку данных и мягкое удаление функции `apiCmsPermissionDelete`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsPermissionDeleteHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<void>>> {
  return createCmsNitroBodyHandler(apiCmsPermissionDelete, options)
}
