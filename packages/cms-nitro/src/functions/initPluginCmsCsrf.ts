import type { NitroApp } from 'nitro/types'
import { CmsNitroCsrf } from '../classes/CmsNitroCsrf'
import type { CmsNitroCsrfOptions } from '../types/cmsNitroTypes'

/**
 * Registers a Nitro `request` lifecycle hook that enforces CSRF validation via `CmsNitroCsrf.verify()`
 * on all matching state-changing HTTP requests.
 *
 * Регистрирует хук `request` приложения Nitro для автоматической проверки CSRF через `CmsNitroCsrf.verify()`
 * на всех подходящих изменяющих HTTP-запросах.
 * @param nitro Nitro application instance / Экземпляр приложения Nitro
 * @param options Optional CSRF validation rules / Необязательные правила проверки CSRF
 */
export function initPluginCmsCsrf<N extends Pick<NitroApp, 'hooks'> = NitroApp>(
  nitro: N,
  options: CmsNitroCsrfOptions = {}
): void {
  nitro.hooks?.hook('request', (event) => {
    CmsNitroCsrf.verify(event, options)
  })
}
