import { CMS_DEFAULT_CREATED_ORIGINS } from '../../media/defaults/cmsDefaultCreatedOrigins'
import { createdOrigins } from '../../media/schema/createdOrigins'
import { seedCmsByCode } from './seedCmsByCode'
import type {
  CmsCreatedOrigin,
  CmsDbExecutor
} from '../../types/cmsDbTypes'

/**
 * Seeds default created origins idempotently into the database.
 *
 * Идемпотентно добавляет стандартные источники создания записей в базу данных.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @returns List of persisted created origin records / Список сохранённых записей источников создания
 */
export async function seedCmsCreatedOrigins(
  database: CmsDbExecutor
): Promise<CmsCreatedOrigin[]> {
  return seedCmsByCode(database, createdOrigins, CMS_DEFAULT_CREATED_ORIGINS)
}
