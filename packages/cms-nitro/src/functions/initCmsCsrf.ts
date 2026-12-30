import type { CmsApiInitOptions } from '@dxtmisha/cms-api'
import type { NitroApp } from 'nitro/types'
import { isObjectNotArray } from '@dxtmisha/functional-basic'

import { CmsNitroCsrf } from '../classes/CmsNitroCsrf'
import type { CmsNitroOptions } from '../types/cmsNitroTypes'

/**
 * Conditionally registers a Nitro `request` lifecycle hook that enforces CSRF validation via `CmsNitroCsrf.verify()`
 * and returns the remaining `CmsApiInitOptions` without `csrf`.
 * Skips registration unless `options.csrf` is `true` or a `CmsNitroCsrfOptions` configuration object.
 *
 * Условно регистрирует хук `request` приложения Nitro для проверки CSRF через `CmsNitroCsrf.verify()`
 * и возвращает оставшиеся `CmsApiInitOptions` без поля `csrf`.
 * Пропускает регистрацию, если `options.csrf` не равен `true` и не является объектом конфигурации `CmsNitroCsrfOptions`.
 * @param nitro Nitro application instance / Экземпляр приложения Nitro
 * @param options Plugin configuration containing optional `csrf` rules / Конфигурация плагина с необязательными настройками `csrf`
 * @returns CMS initialization options without `csrf` / Параметры инициализации CMS без `csrf`
 */
export function initCmsCsrf<N extends Pick<NitroApp, 'hooks'> = NitroApp>(
  nitro: N,
  options: CmsNitroOptions = {}
): CmsApiInitOptions {
  const { csrf, ...initOptions } = options

  if (
    csrf === true
    || isObjectNotArray(csrf)
  ) {
    const csrfOptions = csrf === true ? {} : csrf

    nitro.hooks?.hook('request', (event) => {
      CmsNitroCsrf.verify(event, csrfOptions)
    })
  }

  return initOptions
}
