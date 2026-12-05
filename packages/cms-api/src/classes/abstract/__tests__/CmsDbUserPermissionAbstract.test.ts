import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_USER_ERROR_GROUP } from '../../../media/errors/cmsUserErrorCauseList'
import { rolePermissions } from '../../../media/schema/rolePermissions'
import { userRoles } from '../../../media/schema/userRoles'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsPermissionItem } from '../../tables/CmsPermissionItem'
import { CmsDbUserPermissionAbstract } from '../CmsDbUserPermissionAbstract'
import {
  type CmsDb,
  type CmsDbCreatedOriginData,
  type CmsPermission,
  type CmsRole,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const testUserPermissionTable = pgTable('test_user_permission_items', {
  id: serial('id').primaryKey(),
  createdOrigin: text('created_origin'),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

interface TestUserPermissionRecord extends CmsDbCreatedOriginData {
  createdOrigin: string | null
}

class TestUserPermissionEntity extends CmsDbUserPermissionAbstract<
  typeof testUserPermissionTable,
  TestUserPermissionRecord
> {
  protected readonly errorGroup = CMS_USER_ERROR_GROUP

  constructor(
    data?: Partial<TestUserPermissionRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(testUserPermissionTable, data, databaseInstance)
  }
}

function makeRecord(overrides: Partial<TestUserPermissionRecord> = {}): TestUserPermissionRecord {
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
    description: null,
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

describe('CmsDbUserPermissionAbstract', () => {
  let mockDb: CmsDb
  let databaseInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-01T10:00:00.000Z'))

    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance()
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    vi.useRealTimers()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Aggregated permissions & RBAC checks', () => {
    it('returns empty arrays and safe booleans without querying DB when no roles or invalid/empty codes are provided', async () => {
      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
      const emptyEntity = new TestUserPermissionEntity(undefined, databaseInstance)
      const persistedEntity = new TestUserPermissionEntity(makeRecord({ id: 10 }), databaseInstance)

      expect(await emptyEntity.getPermissionItems()).toEqual([])
      expect(await emptyEntity.getPermissionData()).toEqual([])
      expect(await emptyEntity.hasPermission('users:read')).toBe(false)
      expect(await emptyEntity.hasAnyPermission(['users:read'])).toBe(false)
      expect(await emptyEntity.hasAllPermissions([])).toBe(true)

      expect(await persistedEntity.hasPermission('')).toBe(false)
      expect(await persistedEntity.hasPermission('   ')).toBe(false)
      expect(await persistedEntity.hasPermission('bad code')).toBe(false)
      expect(await persistedEntity.hasAnyPermission([])).toBe(false)
      expect(await persistedEntity.hasAnyPermission(['   ', 'bad code'])).toBe(false)
      expect(await persistedEntity.hasAllPermissions([])).toBe(true)
      expect(await persistedEntity.hasAllPermissions(['users:read', '   '])).toBe(false)
      expect(findByRelationSpy).not.toHaveBeenCalled()
    })

    it('deduplicates and sorts permissions across assigned roles, clones getPermissionData(), and reuses role caches', async () => {
      const adminRole = makeRole({ id: 2, code: 'admin' })
      const editorRole = makeRole({ id: 3, code: 'editor' })
      const permRead = makePermission({ id: 10, code: 'users:read', name: 'Чтение / Đọc 🔐' })
      const permShared = makePermission({ id: 11, code: 'media:upload', name: 'Media Upload' })
      const permWrite = makePermission({ id: 12, code: 'posts:write', name: 'Posts Write' })

      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockImplementation(async (_executor, options) => {
          if (options.relationTable === userRoles && options.sourceId === 10) {
            return [adminRole, editorRole]
          }

          if (options.relationTable === rolePermissions && options.sourceId === 2) {
            return [permWrite, permShared]
          }

          if (options.relationTable === rolePermissions && options.sourceId === 3) {
            return [permShared, permRead]
          }

          return []
        })

      const entity = new TestUserPermissionEntity(makeRecord({ id: 10 }), databaseInstance)

      const permissionItems = await entity.getPermissionItems()
      expectTypeOf(permissionItems).toEqualTypeOf<CmsPermissionItem[]>()
      expect(permissionItems).toHaveLength(3)
      expect(permissionItems[0]).toBeInstanceOf(CmsPermissionItem)
      expect(permissionItems.map(item => item.getId())).toEqual([10, 11, 12])

      const permissionData = await entity.getPermissionData()
      expect(permissionData.map(item => item.code)).toEqual([
        'users:read',
        'media:upload',
        'posts:write'
      ])
      if (permissionData[0]) {
        permissionData[0].name = 'Mutated'
      }
      expect((await entity.getPermissionData())[0]?.name).toBe('Чтение / Đọc 🔐')

      // Check RBAC methods with trimmed and frozen arrays without mutation
      const requiredList = Object.freeze(['  users:read  ', 'posts:write'] as const)
      const anyList = Object.freeze(['missing:perm', '  media:upload  '] as const)

      expect(await entity.hasPermission('  users:read  ')).toBe(true)
      expect(await entity.hasPermission('users:delete')).toBe(false)
      expect(await entity.hasAnyPermission(anyList)).toBe(true)
      expect(await entity.hasAnyPermission(['users:delete', 'roles:delete'])).toBe(false)
      expect(await entity.hasAllPermissions(requiredList)).toBe(true)
      expect(await entity.hasAllPermissions(['users:read', 'users:delete'])).toBe(false)
      expect(requiredList).toEqual(['  users:read  ', 'posts:write'])
      expect(anyList).toEqual(['missing:perm', '  media:upload  '])

      // Reused caches: only 1 userRoles query + 2 rolePermissions queries
      expect(findByRelationSpy).toHaveBeenCalledTimes(3)

      // Inherited role method works on the same cached role list without extra DB calls
      expect(await entity.hasRole('admin')).toBe(true)
      expect(findByRelationSpy).toHaveBeenCalledTimes(3)

      // Empty roles array short-circuits getPermissionItems without rolePermissions queries
      entity.reset()
      expect(await entity.getPermissionItems()).toEqual([])
      expect(findByRelationSpy).toHaveBeenCalledTimes(3)
    })

    it('propagates DB errors from role permission queries cleanly without caching failed states', async () => {
      const adminRole = makeRole({ id: 2, code: 'admin' })
      const permRead = makePermission({ id: 10, code: 'users:read' })
      let permissionCallCount = 0

      vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockImplementation(async (_executor, options) => {
          if (options.relationTable === userRoles) {
            return [adminRole]
          }

          if (options.relationTable === rolePermissions) {
            permissionCallCount += 1
            if (permissionCallCount === 1) {
              throw new Error('role_permissions query failed')
            }

            return [permRead]
          }

          return []
        })

      const entity = new TestUserPermissionEntity(makeRecord({ id: 10 }), databaseInstance)

      await expect(entity.getPermissionItems()).rejects.toThrow('role_permissions query failed')
      expect(await entity.hasPermission('users:read')).toBe(true)
    })
  })
})
