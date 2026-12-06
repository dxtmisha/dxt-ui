import { createdOrigins } from './createdOrigins'
import { permissions } from './permissions'
import { rolePermissions } from './rolePermissions'
import { roles } from './roles'
import { sessions } from './sessions'
import { userRoles } from './userRoles'
import { users } from './users'

export {
  createdOrigins,
  permissions,
  rolePermissions,
  roles,
  sessions,
  userRoles,
  users
}

/**
 * Combined CMS database schema /
 * Объединённая схема базы данных CMS
 */
export const cmsSchema = {
  createdOrigins,
  permissions,
  roles,
  rolePermissions,
  sessions,
  users,
  userRoles
}
