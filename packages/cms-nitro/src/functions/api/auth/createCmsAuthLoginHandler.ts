import {
  defineHandler,
  getRequestHeader,
  getRequestIP,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import {
  apiCmsAuthLogin,
  type CmsApiResponse,
  type CmsAuthLoginOptions,
  type CmsAuthSessionData
} from '@dxtmisha/cms-api'

import {
  executeCmsNitroAuth,
  readCmsNitroAuthBody
} from './executeCmsNitroAuth'
import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for CMS user login (`POST /auth/login`).
 * Delegates credential verification, session creation, and `HttpOnly` cookie writing to `apiCmsAuthLogin`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для входа пользователя в CMS (`POST /auth/login`).
 * Делегирует проверку учётных данных, создание сессии и запись `HttpOnly` cookie функции `apiCmsAuthLogin`.
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsAuthLoginHandler(
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsAuthSessionData>>> {
  return defineHandler(async (event: H3Event) => {
    const body = await readCmsNitroAuthBody<CmsAuthLoginOptions>(event)
    const loginOptions: CmsAuthLoginOptions = {
      identifier: typeof body.identifier === 'string' ? body.identifier : '',
      password: typeof body.password === 'string' ? body.password : '',
      ipAddress: body.ipAddress ?? getRequestIP(event, { xForwardedFor: true }) ?? null,
      userAgent: body.userAgent ?? getRequestHeader(event, 'user-agent') ?? null,
      ...(body.metadata !== undefined ? { metadata: body.metadata } : {})
    }

    return await executeCmsNitroAuth(
      event,
      () => apiCmsAuthLogin(loginOptions, options.authConfig, options.databaseInstance)
    )
  })
}
