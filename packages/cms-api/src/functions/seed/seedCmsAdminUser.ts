import { eq, getTableColumns } from 'drizzle-orm'

import { CMS_DEFAULT_ADMIN_USER } from '../../media/defaults/cmsDefaultAdminUser'
import { roles } from '../../media/schema/roles'
import { userRoles } from '../../media/schema/userRoles'
import { users } from '../../media/schema/users'
import { seedCmsRelationByCode } from './seedCmsRelationByCode'
import type { CmsDbExecutor } from '../../types/cmsDbTypes'
import type { CmsUserPublic } from '../../types/cmsUserTypes'

/** Public user table columns excluding password hash / Публичные колонки таблицы пользователей без хэша пароля */
const { passwordHash: _passwordHash, ...USER_PUBLIC_COLUMNS } = /* #__PURE__ */ getTableColumns(users)

/**
 * Seeds the default administrator user idempotently into the database and links the assigned roles.
 *
 * Идемпотентно добавляет стандартного администратора в базу данных и связывает его с назначенными ролями.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @returns Public record of the persisted or existing administrator user, or undefined / Публичная запись сохранённого или существующего администратора без хэша пароля, или undefined
 */
export async function seedCmsAdminUser(
  database: CmsDbExecutor
): Promise<CmsUserPublic | undefined> {
  const { roles: roleCodes, ...userPayload } = CMS_DEFAULT_ADMIN_USER

  await database
    .insert(users)
    .values(userPayload)
    .onConflictDoNothing({ target: users.email })

  const [adminUser] = await database
    .select(USER_PUBLIC_COLUMNS)
    .from(users)
    .where(eq(users.email, userPayload.email))
    .limit(1)

  if (adminUser && roleCodes.length > 0) {
    await seedCmsRelationByCode(database, {
      relationTable: userRoles,
      sourceColumn: userRoles.userId,
      targetColumn: userRoles.roleId,
      targetTable: roles,
      links: [{
        sourceId: adminUser.id,
        targetCodes: roleCodes
      }]
    })
  }

  return adminUser
}
