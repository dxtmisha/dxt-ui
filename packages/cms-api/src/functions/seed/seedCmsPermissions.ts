import { CMS_DEFAULT_PERMISSIONS } from '../../media/defaults/cmsDefaultPermissions'
import { permissions } from '../../media/schema/permissions'
import { seedCmsByCode } from './seedCmsByCode'
import type {
  CmsDbExecutor,
  CmsNewPermission,
  CmsPermission
} from '../../types/cmsDbTypes'

/**
 * Seeds default permissions idempotently into the database, optionally merging custom items by code.
 *
 * Идемпотентно добавляет стандартные права доступа в базу данных с возможностью дополнения или переопределения по коду.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @param customPermissions Additional permissions merged by code on top of defaults / Дополнительные права доступа, объединяемые по коду поверх стандартных
 * @returns List of persisted permission records / Список сохранённых записей прав доступа
 */
export async function seedCmsPermissions(
  database: CmsDbExecutor,
  customPermissions?: readonly CmsNewPermission[]
): Promise<CmsPermission[]> {
  if (!customPermissions || customPermissions.length === 0) {
    return seedCmsByCode(database, permissions, CMS_DEFAULT_PERMISSIONS)
  }

  const mergedByCode = new Map<string, CmsNewPermission>()

  for (const item of CMS_DEFAULT_PERMISSIONS) {
    mergedByCode.set(item.code, item)
  }

  for (const item of customPermissions) {
    mergedByCode.set(item.code, item)
  }

  return seedCmsByCode(database, permissions, Array.from(mergedByCode.values()))
}
