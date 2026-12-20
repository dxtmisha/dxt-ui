import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsPermissionList,
  type CmsApiListResponse,
  type CmsApiResponse,
  type CmsDbCreatedOriginJson,
  type CmsPermission
} from '@dxtmisha/cms-api'

import { createCmsNitroListHandler } from '../../common/createCmsNitroListHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for listing CMS permissions (`GET /permissions`).
 * Delegates filtering, search, sorting, and pagination to `apiCmsPermissionList`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для получения списка прав доступа CMS (`GET /permissions`).
 * Делегирует фильтрацию, поиск, сортировку и пагинацию функции `apiCmsPermissionList`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsPermissionListHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>>> {
  return createCmsNitroListHandler(apiCmsPermissionList, options)
}
