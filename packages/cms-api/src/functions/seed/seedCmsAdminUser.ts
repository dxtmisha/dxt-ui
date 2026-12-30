import { eq, getTableColumns } from 'drizzle-orm'

import { CMS_DEFAULT_ADMIN_USER } from '../../media/defaults/cmsDefaultAdminUser'
import { roles } from '../../media/schema/roles'
import { userRoles } from '../../media/schema/userRoles'
import { users } from '../../media/schema/users'
import { seedCmsRelationByCode } from './seedCmsRelationByCode'
import type { CmsAdminUserSeed, CmsDbExecutor } from '../../types/cmsDbTypes'
import type { CmsUserPublic } from '../../types/cmsUserTypes'

/** Public user table columns excluding password hash / Публичные колонки таблицы пользователей без хэша пароля */
const { passwordHash: _passwordHash, ...USER_PUBLIC_COLUMNS } = /* #__PURE__ */ getTableColumns(users)

/**
 * Seeds the administrator user idempotently into the database and links the assigned roles.
 * Pass `false` to skip administrator seeding.
 *
 * Идемпотентно добавляет администратора в базу данных и связывает его с назначенными ролями.
 * Передайте `false`, чтобы пропустить создание администратора.
 * @param database Typed Drizzle database or transaction executor / Типизированный экземпляр или транзакция базы данных Drizzle
 * @param customAdminUser Optional custom administrator seed payload, or `false` to skip / Необязательные данные администратора или `false` для пропуска
 * @returns Public record of the persisted or existing administrator user, or undefined / Публичная запись сохранённого или существующего администратора без хэша пароля, или undefined
 */
export async function seedCmsAdminUser(
  database: CmsDbExecutor,
  customAdminUser?: CmsAdminUserSeed | false
): Promise<CmsUserPublic | undefined> {
  if (customAdminUser === false) {
    return undefined
  }

  const { roles: roleCodes, ...userPayload } = customAdminUser ?? CMS_DEFAULT_ADMIN_USER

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
