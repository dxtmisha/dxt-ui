import { seedCmsDatabase, useCmsDb } from '@dxtmisha/cms-api'
import { isString } from '@dxtmisha/functional-basic'

import type { CmsNitroInitResult, CmsNitroOptions } from '../types/cmsNitroTypes'

/**
 * Configures the CMS database connection if provided and seeds default CMS records.
 *
 * Настраивает подключение к базе данных CMS при наличии строки подключения и заполняет стандартные записи CMS.
 * @param options Database connection configuration / Конфигурация подключения к БД
 * @returns Seeded created origins, permissions, and roles lists / Списки добавленных или существующих источников создания, прав доступа и ролей
 */
export async function seedCms(
  options: CmsNitroOptions = {}
): Promise<CmsNitroInitResult> {
  const { getCmsDb, setCmsDbConnectionString } = useCmsDb()

  if (isString(options.connectionString) && options.connectionString.trim().length > 0) {
    setCmsDbConnectionString(options.connectionString.trim())
  }

  return seedCmsDatabase(getCmsDb())
}
