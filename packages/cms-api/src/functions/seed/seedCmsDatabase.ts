import { seedCmsAdminUser } from './seedCmsAdminUser'
import { seedCmsCreatedOrigins } from './seedCmsCreatedOrigins'
import { seedCmsPermissions } from './seedCmsPermissions'
import { seedCmsRoles } from './seedCmsRoles'
import type { CmsDbExecutor, CmsSeedResult } from '../../types/cmsDbTypes'

/**
 * Seeds all default CMS records (created origins, permissions, roles, and administrator user) idempotently into the database.
 *
 * Идемпотентно добавляет все стандартные записи CMS (источники создания, права доступа, роли и администратора) в базу данных.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @returns Seeded created origins, permissions, roles, and administrator user / Списки добавленных или существующих источников создания, прав доступа, ролей и запись администратора
 */
export async function seedCmsDatabase(
  database: CmsDbExecutor
): Promise<CmsSeedResult> {
  const createdOrigins = await seedCmsCreatedOrigins(database)
  const permissions = await seedCmsPermissions(database)
  const roles = await seedCmsRoles(database)
  const adminUser = await seedCmsAdminUser(database)

  return {
    createdOrigins,
    permissions,
    roles,
    adminUser
  }
}
