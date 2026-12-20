import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsCreatedOriginCreate,
  type CmsApiResponse,
  type CmsCreatedOrigin
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for creating a CMS created origin (`POST /created-origins`).
 * Delegates validation and persistence to `apiCmsCreatedOriginCreate`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для создания источника создания CMS (`POST /created-origins`).
 * Делегирует проверку данных и сохранение функции `apiCmsCreatedOriginCreate`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsCreatedOriginCreateHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsCreatedOrigin>>> {
  return createCmsNitroBodyHandler(apiCmsCreatedOriginCreate, options)
}
