import {
  defineHandler,
  type EventHandlerRequest,
  type EventHandlerWithFetch
} from 'nitro/h3'
import {
  executeCmsApi,
  type CmsApiResponse
} from '@dxtmisha/cms-api'

import { resolveCmsBasePath } from '../resolveCmsBasePath'
import type {
  CmsNitroBasePathConfig,
  CmsNitroTestData
} from '../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for the CMS plugin test endpoint.
 *
 * Создаёт обработчик маршрута Nitro / H3 для тестовой точки API плагина CMS.
 * @param options Optional handler configuration / Необязательная конфигурация обработчика
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsTestHandler(
  options: CmsNitroBasePathConfig = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsNitroTestData>>> {
  const normalizedBasePath = resolveCmsBasePath(options.basePath)
  const basePath = normalizedBasePath.length > 0 ? normalizedBasePath : '/'

  return defineHandler(() => executeCmsApi<CmsNitroTestData>(() => ({
    message: 'CMS Nitro plugin API works!',
    basePath,
    timestamp: new Date().toISOString()
  })))
}
