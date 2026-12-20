import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsCreatedOriginList,
  type CmsApiListResponse,
  type CmsApiResponse,
  type CmsCreatedOrigin
} from '@dxtmisha/cms-api'

import { createCmsNitroListHandler } from '../../common/createCmsNitroListHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for listing CMS created origins (`GET /created-origins`).
 * Delegates filtering, search, sorting, and pagination to `apiCmsCreatedOriginList`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для получения списка источников создания CMS (`GET /created-origins`).
 * Делегирует фильтрацию, поиск, сортировку и пагинацию функции `apiCmsCreatedOriginList`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsCreatedOriginListHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsApiListResponse<CmsCreatedOrigin>>>> {
  return createCmsNitroListHandler(apiCmsCreatedOriginList, options)
}
