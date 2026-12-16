import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_USER_ERROR_GROUP } from '../../../media/errors/cmsUserErrorCauseList'
import { permissions } from '../../../media/schema/permissions'
import { rolePermissions } from '../../../media/schema/rolePermissions'
import { roles } from '../../../media/schema/roles'
import { userRoles } from '../../../media/schema/userRoles'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsRoleItem } from '../../tables/CmsRoleItem'
import { CmsDbUserRoleAbstract } from '../CmsDbUserRoleAbstract'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  type CmsDbCreatedOriginData,
  type CmsDbCreatedOriginJson,
  type CmsPermission,
  type CmsRole,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

const testUserRoleTable = pgTable('test_user_role_items', {
  id: serial('id').primaryKey(),
  createdOrigin: text('created_origin'),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

interface TestUserRoleRecord extends CmsDbCreatedOriginData {
  createdOrigin: string | null
}

class TestUserRoleEntity extends CmsDbUserRoleAbstract<
  typeof testUserRoleTable,
  TestUserRoleRecord
> {
  protected readonly errorGroup = CMS_USER_ERROR_GROUP

  constructor(
    data?: Partial<TestUserRoleRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(testUserRoleTable, data, databaseInstance)
  }
}

function makeRecord(overrides: Partial<TestUserRoleRecord> = {}): TestUserRoleRecord {
  const now = new Date('2026-12-01T10:00:00.000Z')
  return {
    id: 10,
    createdOrigin: null,
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makeRole(overrides: Partial<CmsRole> = {}): CmsRole {
  const now = new Date('2026-12-01T10:00:00.000Z')
  return {
    id: 2,
    code: 'admin',
    name: 'Administrator',
    description: 'Admin role',
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-12-01T10:00:00.000Z')
  return {
    id: 10,
    code: 'users:read',
    name: 'View users',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makeOrigin(overrides: Partial<CmsCreatedOrigin> = {}): CmsCreatedOrigin {
  const now = new Date('2026-12-01T10:00:00.000Z')
  return {
    id: 3,
    code: 'system',
    name: 'System',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('CmsDbUserRoleAbstract', () => {
  let mockDb: CmsDb
  let databaseInstance: CmsDbInstance
  let capturedErrors: Array<{ group?: string, code: string }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-01T10:00:00.000Z'))

    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance()
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)

    capturedErrors = []
    ErrorCenter.addCallback((cause) => {
      capturedErrors.push({
        group: cause.group,
        code: cause.code
      })
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Role loading, caching, checks & JSON serialization', () => {
    it('returns empty arrays, false, and undefined toJSON() without DB queries when ID is missing or roleCode is invalid', async () => {
      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
      const emptyEntity = new TestUserRoleEntity(undefined, databaseInstance)
      const persistedEntity = new TestUserRoleEntity(makeRecord({ id: 10 }), databaseInstance)

      expect(await emptyEntity.getRoleItems()).toEqual([])
      expect(await emptyEntity.getRoleData()).toEqual([])
      expect(await emptyEntity.hasRole('admin')).toBe(false)
      expect(await emptyEntity.toJSON()).toBeUndefined()

      expect(await persistedEntity.hasRole('')).toBe(false)
      expect(await persistedEntity.hasRole('   ')).toBe(false)
      expect(await persistedEntity.hasRole('bad role')).toBe(false)
      expect(findByRelationSpy).not.toHaveBeenCalled()
    })

    it('loads cached CmsRoleItem list, clones getRoleData(), checks hasRole(), and builds toJSON() with createdOriginData and roles', async () => {
      const originRecord = makeOrigin({ id: 3, code: 'system' })
      const adminRole = makeRole({ id: 2, code: 'admin', name: 'Админ / Quản trị 🚀' })
      const editorRole = makeRole({ id: 3, code: 'editor', name: 'Editor' })
      const readPermission = makePermission({ id: 10, code: 'users:read' })

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(originRecord)
      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockImplementation(async (_executor, options) => {
          if (options.relationTable === userRoles && options.sourceId === 10) {
            return [adminRole, editorRole]
          }

          if (options.relationTable === rolePermissions && options.sourceId === 2) {
            return [readPermission]
          }

          return []
        })

      const record = makeRecord({ id: 10, createdOrigin: 'system' })
      const entity = new TestUserRoleEntity(record, databaseInstance)

      const roleItems = await entity.getRoleItems()
      expect(roleItems).toHaveLength(2)
      expect(roleItems[0]).toBeInstanceOf(CmsRoleItem)
      expect(await entity.getRoleItems()).toHaveLength(2)

      // Mutating returned array does not affect internal cache
      roleItems.pop()
      expect(await entity.getRoleItems()).toHaveLength(2)

      // getRoleData() returns shallow clones
      const roleData = await entity.getRoleData()
      expect(roleData).toEqual([adminRole, editorRole])
      if (roleData[0]) {
        roleData[0].name = 'Mutated'
      }
      expect((await entity.getRoleData())[0]?.name).toBe('Админ / Quản trị 🚀')

      // hasRole() trims code and uses cache
      expect(await entity.hasRole('  admin  ')).toBe(true)
      expect(await entity.hasRole('editor')).toBe(true)
      expect(await entity.hasRole('guest')).toBe(false)
      expect(findByRelationSpy).toHaveBeenCalledTimes(1)
      expect(findByRelationSpy).toHaveBeenCalledWith(
        mockDb,
        {
          relationTable: userRoles,
          sourceColumn: userRoles.userId,
          sourceId: 10,
          targetColumn: userRoles.roleId,
          targetTable: roles,
          orderBy: undefined
        },
        CMS_USER_ERROR_GROUP
      )

      const json = await entity.toJSON()
      expectTypeOf(json).toEqualTypeOf<(CmsDbCreatedOriginJson<TestUserRoleRecord> & { roles: string[], rolesData: CmsRoleJson[] }) | undefined>()
      expect(json).toEqual({
        ...record,
        createdOriginData: originRecord,
        roles: [adminRole.code, editorRole.code],
        rolesData: [
          {
            ...adminRole,
            permissions: [readPermission.code],
            permissionsData: [readPermission]
          },
          {
            ...editorRole,
            permissions: [],
            permissionsData: []
          }
        ]
      })
      expect(findByRelationSpy).toHaveBeenCalledWith(
        mockDb,
        {
          relationTable: rolePermissions,
          sourceColumn: rolePermissions.roleId,
          sourceId: 2,
          targetColumn: rolePermissions.permissionId,
          targetTable: permissions,
          orderBy: undefined
        },
        'cms-role'
      )

      // Mutating json.rolesData does not mutate cached roleItem snapshots
      if (json?.rolesData[0]) {
        json.rolesData[0].name = 'Mutated JSON Role'
      }
      expect((await entity.toJSON())?.rolesData[0]?.name).toBe('Админ / Quản trị 🚀')

      // reload() and reset() clear role cache
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)
      await entity.reload()
      await entity.getRoleItems()
      expect(findByRelationSpy).toHaveBeenCalledTimes(4)

      entity.reset()
      expect(await entity.getRoleItems()).toEqual([])
      expect(findByRelationSpy).toHaveBeenCalledTimes(4)
    })

    it('propagates DB errors via ErrorCenterError and isolates state across instances', async () => {
      const orderBy = vi.fn().mockRejectedValueOnce(new Error('DB failure'))
      const where = vi.fn(() => ({ orderBy }))
      const innerJoin = vi.fn(() => ({ where }))
      const from = vi.fn(() => ({ innerJoin }))
      const select = vi.fn(() => ({ from }))
      vi.spyOn(databaseInstance, 'get').mockReturnValue({ select } as unknown as CmsDb)

      const first = new TestUserRoleEntity(makeRecord({ id: 10 }), databaseInstance)
      const second = new TestUserRoleEntity(makeRecord({ id: 20 }), databaseInstance)

      await expect(first.getRoleItems()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        expect.objectContaining({
          group: CMS_USER_ERROR_GROUP,
          code: 'read'
        })
      ])

      first.reset()
      expect(second.hasId()).toBe(true)
    })
  })
})
