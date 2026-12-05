import { CMS_DEFAULT_ROLES } from '../../media/defaults/cmsDefaultRoles'
import { permissions } from '../../media/schema/permissions'
import { rolePermissions } from '../../media/schema/rolePermissions'
import { roles } from '../../media/schema/roles'
import { seedCmsByCode } from './seedCmsByCode'
import { seedCmsRelationByCode } from './seedCmsRelationByCode'
import type {
  CmsDbExecutor,
  CmsNewRole,
  CmsRole
} from '../../types/cmsDbTypes'

/**
 * Seeds default roles and their permission links idempotently into the database.
 *
 * Идемпотентно добавляет стандартные роли и их связи с правами доступа в базу данных.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @returns List of persisted role records / Список сохранённых записей ролей
 */
export async function seedCmsRoles(
  database: CmsDbExecutor
): Promise<CmsRole[]> {
  if (CMS_DEFAULT_ROLES.length === 0) {
    return []
  }

  const rolePayloads: CmsNewRole[] = CMS_DEFAULT_ROLES.map(item => ({
    code: item.code,
    name: item.name,
    description: item.description,
    createdOrigin: item.createdOrigin
  }))
  const persistedRoles = await seedCmsByCode(database, roles, rolePayloads)
  const roleIdByCode = new Map(persistedRoles.map(role => [role.code, role.id]))

  await seedCmsRelationByCode(database, {
    relationTable: rolePermissions,
    sourceColumn: rolePermissions.roleId,
    targetColumn: rolePermissions.permissionId,
    targetTable: permissions,
    links: CMS_DEFAULT_ROLES.flatMap((item) => {
      const roleId = roleIdByCode.get(item.code)

      return roleId !== undefined
        ? [{ sourceId: roleId, targetCodes: item.permissions }]
        : []
    })
  })

  return persistedRoles
}
