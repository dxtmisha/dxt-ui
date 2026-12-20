import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsRoleCreate,
  type CmsApiResponse,
  type CmsRoleJson
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for creating a CMS role (`POST /roles`).
 * Delegates validation and persistence to `apiCmsRoleCreate`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для создания роли CMS (`POST /roles`).
 * Делегирует проверку данных и сохранение функции `apiCmsRoleCreate`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsRoleCreateHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsRoleJson>>> {
  return createCmsNitroBodyHandler(apiCmsRoleCreate, options)
}
