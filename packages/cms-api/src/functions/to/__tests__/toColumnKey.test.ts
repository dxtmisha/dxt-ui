import { alias, integer, pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { permissions } from '../../../media/schema/permissions'
import { rolePermissions } from '../../../media/schema/rolePermissions'
import { roles } from '../../../media/schema/roles'
import { userRoles } from '../../../media/schema/userRoles'
import { toColumnKey } from '../toColumnKey'

describe('toColumnKey', () => {
  describe('Standard functional requirements (Column key resolution & type inference)', () => {
    it('resolves camelCase TypeScript property keys whose SQL column names are snake_case', () => {
      const roleKey = toColumnKey(rolePermissions, rolePermissions.roleId)
      const permissionKey = toColumnKey(rolePermissions, rolePermissions.permissionId)
      const systemStatusKey = toColumnKey(roles, roles.systemStatus)
      const createdAtKey = toColumnKey(permissions, permissions.createdAt)

      expectTypeOf(roleKey).toEqualTypeOf<string | undefined>()
      expect(roleKey).toBe('roleId')
      expect(permissionKey).toBe('permissionId')
      expect(systemStatusKey).toBe('systemStatus')
      expect(createdAtKey).toBe('createdAt')
    })

    it('resolves column keys on Drizzle aliased tables via SQL column name matching', () => {
      const aliasedRolePermissions = alias(rolePermissions, 'rp_alias')

      expect(toColumnKey(aliasedRolePermissions, aliasedRolePermissions.roleId)).toBe('roleId')
      expect(toColumnKey(aliasedRolePermissions, rolePermissions.permissionId)).toBe('permissionId')
      expect(toColumnKey(rolePermissions, aliasedRolePermissions.roleId)).toBe('roleId')
    })
  })

  describe('Fallback matching, missing columns & edge cases', () => {
    it('matches cloned column descriptors with identical SQL names', () => {
      const clonedColumn = {
        ...rolePermissions.permissionId,
        name: rolePermissions.permissionId.name
      } as typeof rolePermissions.permissionId

      expect(toColumnKey(rolePermissions, clonedColumn)).toBe('permissionId')
    })

    it('returns undefined when the column does not exist on the target table', () => {
      expect(toColumnKey(rolePermissions, userRoles.userId)).toBeUndefined()
      expect(toColumnKey(userRoles, rolePermissions.permissionId)).toBeUndefined()
    })

    it('handles tables with custom property mapping and empty tables safely', () => {
      const emptyTable = pgTable('empty_table', {})
      const customTable = pgTable('custom_table', {
        ownerIdentifier: integer('owner_id').notNull()
      })

      expect(toColumnKey(emptyTable, rolePermissions.roleId)).toBeUndefined()
      expect(toColumnKey(customTable, customTable.ownerIdentifier)).toBe('ownerIdentifier')
    })
  })

  describe('Determinism & immutability', () => {
    it('returns identical keys across repeated calls without mutating inputs', () => {
      const columnNameBefore = rolePermissions.roleId.name

      expect(toColumnKey(rolePermissions, rolePermissions.roleId)).toBe('roleId')
      expect(toColumnKey(rolePermissions, rolePermissions.roleId)).toBe('roleId')
      expect(rolePermissions.roleId.name).toBe(columnNameBefore)
    })
  })
})
