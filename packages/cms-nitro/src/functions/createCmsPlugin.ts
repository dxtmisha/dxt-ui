import process from 'node:process'
import { definePlugin } from 'nitro'
import { useRuntimeConfig } from 'nitro/runtime-config'
import type { NitroAppPlugin } from 'nitro/types'
import { isObjectNotArray } from '@dxtmisha/functional-basic'

import { initPluginCmsNitro } from './initPluginCmsNitro'
import { resolveCmsConnection } from './resolveCmsConnection'

/**
 * Creates a Nitro runtime plugin that initializes the CMS database, seeds default records,
 * and optionally enables CSRF protection using `useRuntimeConfig().cms` and `DATABASE_URL`.
 *
 * Создаёт runtime-плагин Nitro для инициализации БД CMS, сидинга базовых записей
 * и опциональной CSRF-защиты на основе `useRuntimeConfig().cms` и `DATABASE_URL`.
 * @returns Nitro runtime plugin function / Функция runtime-плагина Nitro
 */
export function createCmsPlugin(): NitroAppPlugin {
  return definePlugin(async (nitroApp) => {
    const rawCmsConfig = useRuntimeConfig().cms
    const cmsConfig = isObjectNotArray(rawCmsConfig) ? rawCmsConfig : undefined

    await initPluginCmsNitro(nitroApp, {
      ...(cmsConfig?.baseUrl !== undefined ? { baseUrl: cmsConfig.baseUrl } : {}),
      connectionString: process.env.DATABASE_URL,
      ...resolveCmsConnection(cmsConfig?.connectionString),
      csrf: cmsConfig?.csrf
    })
  })
}
