import {
  defineMiddleware,
  type Middleware
} from 'nitro/h3'
import { CmsNitroCsrf } from '../classes/CmsNitroCsrf'
import type { CmsNitroCsrfOptions } from '../types/cmsNitroTypes'

/**
 * Creates a Nitro / H3 middleware enforcing `Origin`/`Referer`/`Sec-Fetch-Site` CSRF validation
 * on state-changing HTTP requests (`POST`, `PUT`, `PATCH`, `DELETE`).
 *
 * Создаёт middleware для Nitro / H3, выполняющий CSRF-проверку по `Origin`/`Referer`/`Sec-Fetch-Site`
 * для изменяющих HTTP-запросов (`POST`, `PUT`, `PATCH`, `DELETE`).
 * @param options Optional CSRF validation rules (`allowedOrigins`, `includePaths`, `excludePaths`, etc.) / Необязательные правила CSRF (`allowedOrigins`, `includePaths`, `excludePaths` и др.)
 * @returns H3 / Nitro middleware function / Функция middleware для H3 / Nitro
 */
export function createCmsCsrfMiddleware(
  options: CmsNitroCsrfOptions = {}
): Middleware {
  return defineMiddleware((event) => {
    CmsNitroCsrf.verify(event, options)
  })
}
