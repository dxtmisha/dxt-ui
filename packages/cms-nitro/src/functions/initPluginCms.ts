import type { NitroApp } from 'nitro/types'
import {
  ErrorCenter,
  isObjectNotArray
} from '@dxtmisha/functional-basic'

import { initPluginCmsCsrf } from './initPluginCmsCsrf'
import { seedCms } from './seedCms'
import type { CmsNitroInitResult, CmsNitroOptions } from '../types/cmsNitroTypes'

/**
 * Initialize CMS database plugin for Nitro, optionally register CSRF request protection, and seed default records on server startup.
 *
 * Инициализация плагина базы данных CMS для Nitro, опциональная регистрация CSRF-защиты запросов и заполнение стандартных записей при старте сервера.
 * @param nitro Nitro application instance / Экземпляр приложения Nitro
 * @param options Plugin configuration / Конфигурация плагина
 * @returns Seeded permissions and roles lists / Списки добавленных или обновлённых прав доступа и ролей
 */
export async function initPluginCms<N extends Pick<NitroApp, 'hooks'> = NitroApp>(
  nitro: N,
  options: CmsNitroOptions = {}
): Promise<CmsNitroInitResult> {
  try {
    if (options.csrf === true || isObjectNotArray(options.csrf)) {
      initPluginCmsCsrf(
        nitro,
        options.csrf === true ? {} : options.csrf
      )
    }

    return await seedCms(options)
  } catch (error) {
    ErrorCenter.on({
      group: 'cms',
      code: 'initPlugin',
      details: error
    })

    throw error
  }
}
