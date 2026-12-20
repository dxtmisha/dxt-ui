import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsRoleList,
  type CmsApiListResponse,
  type CmsApiResponse,
  type CmsRoleJson
} from '@dxtmisha/cms-api'

import { createCmsNitroListHandler } from '../../common/createCmsNitroListHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for listing CMS roles (`GET /roles`).
 * Delegates filtering, search, sorting, and pagination to `apiCmsRoleList`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для получения списка ролей CMS (`GET /roles`).
 * Делегирует фильтрацию, поиск, сортировку и пагинацию функции `apiCmsRoleList`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsRoleListHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsApiListResponse<CmsRoleJson>>>> {
  return createCmsNitroListHandler(apiCmsRoleList, options)
}
