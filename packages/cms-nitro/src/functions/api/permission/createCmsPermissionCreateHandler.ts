import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsPermissionCreate,
  type CmsApiResponse,
  type CmsDbCreatedOriginJson,
  type CmsPermission
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for creating a CMS permission (`POST /permissions`).
 * Delegates validation and persistence to `apiCmsPermissionCreate`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для создания права доступа CMS (`POST /permissions`).
 * Делегирует проверку данных и сохранение функции `apiCmsPermissionCreate`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsPermissionCreateHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>> {
  return createCmsNitroBodyHandler(apiCmsPermissionCreate, options)
}
