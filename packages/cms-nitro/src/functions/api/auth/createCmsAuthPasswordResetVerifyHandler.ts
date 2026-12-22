import {
  defineHandler,
  getRequestIP,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import {
  apiCmsAuthPasswordResetVerify,
  type CmsApiResponse,
  type CmsPasswordResetVerifyOptions,
  type CmsPasswordResetVerifyResult
} from '@dxtmisha/cms-api'

import { readCmsNitroBody } from '../common/readCmsNitroBody'
import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for verifying a CMS password reset email token or SMS code (`POST /auth/password-reset/verify`).
 * Delegates validation, rate limiting, and SMS attempt tracking to `apiCmsAuthPasswordResetVerify`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для проверки email-токена или SMS-кода сброса пароля CMS (`POST /auth/password-reset/verify`).
 * Делегирует проверку, ограничение частоты и учёт попыток SMS-кода функции `apiCmsAuthPasswordResetVerify`.
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsAuthPasswordResetVerifyHandler(
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsPasswordResetVerifyResult>>> {
  return defineHandler(async (event: H3Event) => {
    const body = await readCmsNitroBody<CmsPasswordResetVerifyOptions>(event)
    const ipAddress = getRequestIP(event, { xForwardedFor: true }) ?? null
    const verifyOptions = (body.channel === 'sms'
      ? {
          channel: 'sms',
          phone: body.phone,
          code: body.code,
          ipAddress
        }
      : {
          channel: body.channel,
          token: 'token' in body ? body.token : undefined,
          ipAddress
        }
    ) as CmsPasswordResetVerifyOptions

    return await apiCmsAuthPasswordResetVerify(verifyOptions, options.databaseInstance)
  })
}
