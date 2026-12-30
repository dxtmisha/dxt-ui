import type { NitroApp } from 'nitro/types'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { initCmsCsrf } from './initCmsCsrf'
import { initCmsNitro } from './initCmsNitro'
import type { CmsNitroInitResult, CmsNitroOptions } from '../types/cmsNitroTypes'

/**
 * Initializes the CMS plugin for Nitro, optionally registers CSRF request protection via `initCmsCsrf()`, and runs `initCmsNitro()` on server startup.
 *
 * Инициализирует плагин CMS для Nitro, опционально регистрирует CSRF-защиту запросов через `initCmsCsrf()` и запускает `initCmsNitro()` при старте сервера.
 * @param nitro Nitro application instance / Экземпляр приложения Nitro
 * @param options Plugin configuration / Конфигурация плагина
 * @returns Seeded created origins, permissions, roles, and administrator user / Результаты инициализации записей базы данных CMS
 */
export async function initPluginCmsNitro<N extends Pick<NitroApp, 'hooks'> = NitroApp>(
  nitro: N,
  options: CmsNitroOptions = {}
): Promise<CmsNitroInitResult> {
  try {
    const initOptions = initCmsCsrf(nitro, options)

    return await initCmsNitro(initOptions)
  } catch (error) {
    ErrorCenter.on({
      group: 'cms',
      code: 'initPlugin',
      details: error
    })

    throw error
  }
}
