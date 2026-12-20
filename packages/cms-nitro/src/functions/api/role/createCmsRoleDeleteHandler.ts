import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsRoleDelete,
  type CmsApiResponse
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for soft-deleting a CMS role (`DELETE /roles/:id`).
 * Delegates validation and soft-deletion to `apiCmsRoleDelete`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для мягкого удаления роли CMS (`DELETE /roles/:id`).
 * Делегирует проверку данных и мягкое удаление функции `apiCmsRoleDelete`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsRoleDeleteHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<void>>> {
  return createCmsNitroBodyHandler(apiCmsRoleDelete, options)
}
