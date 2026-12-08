import { initCms, type CmsInitOptions } from '@dxtmisha/cms-api'

import { resolveCmsConnection } from './resolveCmsConnection'
import type { CmsNitroInitResult } from '../types/cmsNitroTypes'

/**
 * Normalizes CMS initialization options for Nitro (omitting empty/whitespace `connectionString`) and runs `initCms`.
 *
 * Нормализует параметры инициализации CMS для Nitro (исключая пустой/пробельный `connectionString`) и запускает `initCms`.
 * @param options CMS initialization configuration / Конфигурация инициализации CMS
 * @returns Seeded created origins, permissions, roles, and administrator user / Результаты инициализации записей базы данных CMS
 */
export async function initCmsNitro(
  options: CmsInitOptions = {}
): Promise<CmsNitroInitResult> {
  const { connectionString, ...initOptions } = options

  return await initCms({
    ...initOptions,
    ...resolveCmsConnection(connectionString)
  })
}
