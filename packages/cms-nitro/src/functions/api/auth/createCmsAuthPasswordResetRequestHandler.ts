import {
  defineHandler,
  getRequestIP,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import {
  apiCmsAuthPasswordResetRequest,
  type CmsApiResponse,
  type CmsPasswordResetRequestOptions,
  type CmsPasswordResetRequestResult
} from '@dxtmisha/cms-api'

import { readCmsNitroBody } from '../common/readCmsNitroBody'
import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for requesting a CMS password reset via email or SMS (`POST /auth/password-reset/request`).
 * Delegates provider availability checks, anti-enumeration handling, rate limiting, and delivery to `apiCmsAuthPasswordResetRequest`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для запроса сброса пароля CMS через email или SMS (`POST /auth/password-reset/request`).
 * Делегирует проверку провайдера, защиту от перебора аккаунтов, ограничение частоты и отправку функции `apiCmsAuthPasswordResetRequest`.
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsAuthPasswordResetRequestHandler(
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsPasswordResetRequestResult>>> {
  return defineHandler(async (event: H3Event) => {
    const body = await readCmsNitroBody<CmsPasswordResetRequestOptions>(event)
    const requestOptions = {
      channel: body.channel,
      identifier: body.identifier,
      ipAddress: getRequestIP(event, { xForwardedFor: true }) ?? null
    } as CmsPasswordResetRequestOptions

    return await apiCmsAuthPasswordResetRequest(requestOptions, options.databaseInstance)
  })
}
