import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsRoleUpdate,
  type CmsApiResponse,
  type CmsRoleJson
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for updating a CMS role (`PUT /roles/:id`, `PATCH /roles/:id`).
 * Delegates validation and partial updates to `apiCmsRoleUpdate`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для обновления роли CMS (`PUT /roles/:id`, `PATCH /roles/:id`).
 * Делегирует проверку данных и частичное обновление функции `apiCmsRoleUpdate`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsRoleUpdateHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsRoleJson>>> {
  return createCmsNitroBodyHandler(apiCmsRoleUpdate, options)
}
