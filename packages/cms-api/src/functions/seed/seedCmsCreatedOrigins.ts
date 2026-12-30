import { CMS_DEFAULT_CREATED_ORIGINS } from '../../media/defaults/cmsDefaultCreatedOrigins'
import { createdOrigins } from '../../media/schema/createdOrigins'
import { seedCmsByCode } from './seedCmsByCode'
import type {
  CmsCreatedOrigin,
  CmsDbExecutor,
  CmsNewCreatedOrigin
} from '../../types/cmsDbTypes'

/**
 * Seeds default created origins idempotently into the database, optionally merging custom items by code.
 *
 * Идемпотентно добавляет стандартные источники создания записей в базу данных с возможностью дополнения или переопределения по коду.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @param customOrigins Additional created origins merged by code on top of defaults / Дополнительные источники создания, объединяемые по коду поверх стандартных
 * @returns List of persisted created origin records / Список сохранённых записей источников создания
 */
export async function seedCmsCreatedOrigins(
  database: CmsDbExecutor,
  customOrigins?: readonly CmsNewCreatedOrigin[]
): Promise<CmsCreatedOrigin[]> {
  if (!customOrigins || customOrigins.length === 0) {
    return seedCmsByCode(database, createdOrigins, CMS_DEFAULT_CREATED_ORIGINS)
  }

  const mergedByCode = new Map<string, CmsNewCreatedOrigin>()

  for (const item of CMS_DEFAULT_CREATED_ORIGINS) {
    mergedByCode.set(item.code, item)
  }

  for (const item of customOrigins) {
    mergedByCode.set(item.code, item)
  }

  return seedCmsByCode(database, createdOrigins, Array.from(mergedByCode.values()))
}
