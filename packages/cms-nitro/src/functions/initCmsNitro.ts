import { initCmsApi, type CmsApiInitOptions } from '@dxtmisha/cms-api'

import { resolveCmsConnection } from './resolveCmsConnection'
import type { CmsNitroInitResult } from '../types/cmsNitroTypes'

/**
 * Normalizes CMS initialization options for Nitro (omitting empty/whitespace `connectionString`) and runs `initCmsApi`.
 *
 * Нормализует параметры инициализации CMS для Nitro (исключая пустой/пробельный `connectionString`) и запускает `initCmsApi`.
 * @param options CMS initialization configuration / Конфигурация инициализации CMS
 * @returns Seeded created origins, permissions, roles, and administrator user / Результаты инициализации записей базы данных CMS
 */
export async function initCmsNitro(
  options: CmsApiInitOptions = {}
): Promise<CmsNitroInitResult> {
  const { connectionString, ...initOptions } = options

  return await initCmsApi({
    ...initOptions,
    ...resolveCmsConnection(connectionString)
  })
}
