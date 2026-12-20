import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsCreatedOriginDelete,
  type CmsApiResponse
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for soft-deleting a CMS created origin (`DELETE /created-origins/:id`).
 * Delegates validation and soft-deletion to `apiCmsCreatedOriginDelete`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для мягкого удаления источника создания CMS (`DELETE /created-origins/:id`).
 * Делегирует проверку данных и мягкое удаление функции `apiCmsCreatedOriginDelete`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsCreatedOriginDeleteHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<void>>> {
  return createCmsNitroBodyHandler(apiCmsCreatedOriginDelete, options)
}
