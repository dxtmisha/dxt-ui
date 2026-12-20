import type {
  EventHandlerRequest,
  EventHandlerWithFetch
} from 'nitro/h3'
import {
  apiCmsCreatedOriginUpdate,
  type CmsApiResponse,
  type CmsCreatedOrigin
} from '@dxtmisha/cms-api'

import { createCmsNitroBodyHandler } from '../../common/createCmsNitroBodyHandler'
import type { CmsNitroHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for updating a CMS created origin (`PUT /created-origins/:id`, `PATCH /created-origins/:id`).
 * Delegates validation and partial updates to `apiCmsCreatedOriginUpdate`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для обновления источника создания CMS (`PUT /created-origins/:id`, `PATCH /created-origins/:id`).
 * Делегирует проверку данных и частичное обновление функции `apiCmsCreatedOriginUpdate`.
 * @param options Optional database configuration / Необязательная конфигурация базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsCreatedOriginUpdateHandler(
  options: CmsNitroHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsCreatedOrigin>>> {
  return createCmsNitroBodyHandler(apiCmsCreatedOriginUpdate, options)
}
