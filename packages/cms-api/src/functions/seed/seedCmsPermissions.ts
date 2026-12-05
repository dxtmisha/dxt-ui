import { CMS_DEFAULT_PERMISSIONS } from '../../media/defaults/cmsDefaultPermissions'
import { permissions } from '../../media/schema/permissions'
import { seedCmsByCode } from './seedCmsByCode'
import type {
  CmsDbExecutor,
  CmsPermission
} from '../../types/cmsDbTypes'

/**
 * Seeds default permissions idempotently into the database.
 *
 * Идемпотентно добавляет стандартные права доступа в базу данных.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @returns List of persisted permission records / Список сохранённых записей прав доступа
 */
export async function seedCmsPermissions(
  database: CmsDbExecutor
): Promise<CmsPermission[]> {
  return seedCmsByCode(database, permissions, CMS_DEFAULT_PERMISSIONS)
}
