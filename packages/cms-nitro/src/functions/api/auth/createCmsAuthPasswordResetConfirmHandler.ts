import {
  defineHandler,
  getRequestIP,
  type EventHandlerRequest,
  type EventHandlerWithFetch,
  type H3Event
} from 'nitro/h3'
import {
  apiCmsAuthPasswordResetConfirm,
  type CmsApiResponse,
  type CmsPasswordResetConfirmOptions,
  type CmsPasswordResetConfirmResult
} from '@dxtmisha/cms-api'

import { readCmsNitroBody } from '../common/readCmsNitroBody'
import type { CmsNitroAuthHandlerOptions } from '../../../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 route handler for confirming a CMS password reset via email token or SMS code (`POST /auth/password-reset/confirm`).
 * Delegates password validation, hash update, token invalidation, session revocation, and cookie clearing to `apiCmsAuthPasswordResetConfirm`.
 *
 * Создаёт обработчик маршрута Nitro / H3 для подтверждения сброса пароля CMS по email-токену или SMS-коду (`POST /auth/password-reset/confirm`).
 * Делегирует проверку пароля, обновление хэша, аннулирование токенов, отзыв сессий и очистку cookie функции `apiCmsAuthPasswordResetConfirm`.
 * @param options Optional authentication and database configuration / Необязательная конфигурация аутентификации и базы данных
 * @returns Nitro / H3 event handler / Обработчик событий Nitro / H3
 */
export function createCmsAuthPasswordResetConfirmHandler(
  options: CmsNitroAuthHandlerOptions = {}
): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsPasswordResetConfirmResult>>> {
  return defineHandler(async (event: H3Event) => {
    const body = await readCmsNitroBody<CmsPasswordResetConfirmOptions>(event)
    const ipAddress = getRequestIP(event, { xForwardedFor: true }) ?? null
    const confirmOptions = (body.channel === 'sms'
      ? {
          channel: 'sms',
          phone: body.phone,
          code: body.code,
          password: body.password,
          ipAddress
        }
      : {
          channel: body.channel,
          token: 'token' in body ? body.token : undefined,
          password: body.password,
          ipAddress
        }
    ) as CmsPasswordResetConfirmOptions

    return await apiCmsAuthPasswordResetConfirm(confirmOptions, options.databaseInstance)
  })
}
