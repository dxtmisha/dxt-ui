import { CMS_DEFAULT_ROLES } from '../../media/defaults/cmsDefaultRoles'
import { permissions } from '../../media/schema/permissions'
import { rolePermissions } from '../../media/schema/rolePermissions'
import { roles } from '../../media/schema/roles'
import { seedCmsByCode } from './seedCmsByCode'
import { seedCmsRelationByCode } from './seedCmsRelationByCode'
import type {
  CmsDbExecutor,
  CmsNewRole,
  CmsRole,
  CmsRoleSeed
} from '../../types/cmsDbTypes'

/**
 * Seeds default roles and their permission links idempotently into the database, optionally merging custom roles by code.
 *
 * Идемпотентно добавляет стандартные роли и их связи с правами доступа в базу данных с возможностью дополнения или переопределения по коду.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @param customRoles Additional roles merged by code on top of defaults / Дополнительные роли, объединяемые по коду поверх стандартных
 * @returns List of persisted role records / Список сохранённых записей ролей
 */
export async function seedCmsRoles(
  database: CmsDbExecutor,
  customRoles?: readonly CmsRoleSeed[]
): Promise<CmsRole[]> {
  const mergedRoles: readonly CmsRoleSeed[] = customRoles && customRoles.length > 0
    ? Array.from(
        new Map<string, CmsRoleSeed>([
          ...CMS_DEFAULT_ROLES.map(item => [item.code, item] as const),
          ...customRoles.map(item => [item.code, item] as const)
        ]).values()
      )
    : CMS_DEFAULT_ROLES

  if (mergedRoles.length === 0) {
    return []
  }

  const rolePayloads: CmsNewRole[] = mergedRoles.map(item => ({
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
    links: mergedRoles.flatMap((item) => {
      const roleId = roleIdByCode.get(item.code)

      return roleId !== undefined
        ? [{ sourceId: roleId, targetCodes: item.permissions }]
        : []
    })
  })

  return persistedRoles
}
