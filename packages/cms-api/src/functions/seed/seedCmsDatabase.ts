import { seedCmsAdminUser } from './seedCmsAdminUser'
import { seedCmsCreatedOrigins } from './seedCmsCreatedOrigins'
import { seedCmsPermissions } from './seedCmsPermissions'
import { seedCmsRoles } from './seedCmsRoles'
import type {
  CmsDbExecutor,
  CmsSeedOptions,
  CmsSeedResult
} from '../../types/cmsDbTypes'

/**
 * Seeds all default CMS records (created origins, permissions, roles, and administrator user) idempotently into the database,
 * optionally extending or overriding defaults via `CmsSeedOptions`.
 *
 * Идемпотентно добавляет все стандартные записи CMS (источники создания, права доступа, роли и администратора) в базу данных
 * с возможностью дополнения или переопределения через `CmsSeedOptions`.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @param options Optional custom seed overrides / Необязательные пользовательские параметры сидинга
 * @returns Seeded created origins, permissions, roles, and administrator user / Списки добавленных или существующих источников создания, прав доступа, ролей и запись администратора
 */
export async function seedCmsDatabase(
  database: CmsDbExecutor,
  options?: CmsSeedOptions
): Promise<CmsSeedResult> {
  const createdOrigins = await seedCmsCreatedOrigins(database, options?.createdOrigins)
  const permissions = await seedCmsPermissions(database, options?.permissions)
  const roles = await seedCmsRoles(database, options?.roles)
  const adminUser = await seedCmsAdminUser(database, options?.adminUser)

  return {
    createdOrigins,
    permissions,
    roles,
    adminUser
  }
}
