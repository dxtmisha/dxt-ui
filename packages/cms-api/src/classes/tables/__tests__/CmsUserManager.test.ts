import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_USER_ERROR_GROUP } from '../../../media/errors/cmsUserErrorCauseList'
import { rolePermissions } from '../../../media/schema/rolePermissions'
import { userRoles } from '../../../media/schema/userRoles'
import { users } from '../../../media/schema/users'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsUserItem } from '../CmsUserItem'
import { CmsUserManager } from '../CmsUserManager'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  type CmsPermission,
  type CmsRole,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'
import {
  type CmsUserJson,
  type CmsUserPublic,
  CmsUserStatus
} from '../../../types/cmsUserTypes'

function makePublicUser(overrides: Partial<CmsUserPublic> = {}): CmsUserPublic {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 10,
    username: 'tung',
    email: 'tung@example.com',
    phone: '84901234567',
    firstName: 'Tung',
    lastName: 'Nguyen',
    middleName: null,
    avatar: null,
    bio: null,
    status: CmsUserStatus.active,
    systemStatus: CmsSystemStatus.active,
    emailVerifiedAt: null,
    phoneVerifiedAt: null,
    twoFactorEnabled: false,
    lastLoginAt: null,
    metadata: {},
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makeCreatedOrigin(overrides: Partial<CmsCreatedOrigin> = {}): CmsCreatedOrigin {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 3,
    code: 'admin',
    name: 'Admin',
    description: 'Admin panel',
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makeRole(overrides: Partial<CmsRole> = {}): CmsRole {
  const now = new Date('2026-11-16T10:00:00.000Z')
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
  const now = new Date('2026-11-16T10:00:00.000Z')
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

describe('CmsUserManager', () => {
  let mockDb: CmsDb
  let databaseInstance: CmsDbInstance
  let capturedErrors: Array<{ group?: string, code: string }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    capturedErrors = []
    ErrorCenter.addCallback((cause) => {
      capturedErrors.push({
        group: cause.group,
        code: cause.code
      })
    })

    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance()
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Constructor, public column default, pagination & filtering)', () => {
    it('defaults to useCmsDb().cmsDbInstance, accepts custom CmsDbInstance, and excludes passwordHash from default select', async () => {
      const defaultDb = {} as CmsDb
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
      const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValue(5)

      const defaultManager = new CmsUserManager()
      const defaultSelect = defaultManager.getSelect()

      expect(defaultSelect).toBeDefined()
      expect(defaultSelect && 'passwordHash' in defaultSelect).toBe(false)
      expect(defaultSelect && 'email' in defaultSelect).toBe(true)
      expect(await defaultManager.getTotal()).toBe(5)
      expect(defaultGetSpy).toHaveBeenCalled()
      expect(countSpy).toHaveBeenCalledWith(defaultDb, users, undefined, CMS_USER_ERROR_GROUP)

      const customManager = new CmsUserManager(databaseInstance)
      expect(await customManager.getTotal()).toBe(5)
      expect(countSpy).toHaveBeenLastCalledWith(mockDb, users, undefined, CMS_USER_ERROR_GROUP)
    })

    it('queries paginated lists, counts totals, and checks hasMore using limit, offset, select, and systemStatus', async () => {
      const userOne = makePublicUser({ id: 10, email: 'tung@example.com' })
      const selectFields = { id: users.id, email: users.email }
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([userOne])
        .mockResolvedValueOnce([{ id: 11 }])
        .mockResolvedValueOnce([])
      const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(12)

      const manager = new CmsUserManager(databaseInstance)
        .setLimit(500)
        .setOffset(-5)
        .setSelect(selectFields)
        .setSystemStatus(CmsSystemStatus.active)
        .addWhereCondition(eq(users.email, 'tung@example.com'))

      expect(manager.getLimit()).toBe(200)
      expect(manager.getOffset()).toBe(0)
      expect(manager.getSelect()).toBe(selectFields)
      expect(manager.getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(manager.getWhereCondition()).toBeDefined()

      const items = await manager.getList()
      expectTypeOf(items).toEqualTypeOf<CmsUserItem[]>()
      expect(items).toHaveLength(1)
      expect(items[0]).toBeInstanceOf(CmsUserItem)
      expect(items[0]?.getEmail()).toBe('tung@example.com')
      expect(findSpy).toHaveBeenNthCalledWith(
        1,
        mockDb,
        users,
        expect.anything(),
        {
          select: selectFields,
          limit: 200,
          offset: 0
        },
        CMS_USER_ERROR_GROUP
      )

      expect(await manager.getTotal()).toBe(12)
      expect(countSpy).toHaveBeenCalledWith(
        mockDb,
        users,
        expect.anything(),
        CMS_USER_ERROR_GROUP
      )

      expect(await manager.hasMore()).toBe(true)
      expect(findSpy).toHaveBeenNthCalledWith(
        2,
        mockDb,
        users,
        expect.anything(),
        {
          select: { id: users.id },
          limit: 1,
          offset: 200
        },
        CMS_USER_ERROR_GROUP
      )

      expect(await manager.hasMore()).toBe(false)
    })

    it('restores public column selection without passwordHash when setSelect(undefined) is called', async () => {
      const userWithSecret = {
        ...makePublicUser({ id: 10 }),
        passwordHash: 'secret-argon2-hash'
      }
      const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([userWithSecret])
      const customSelect = { id: users.id, email: users.email }

      const manager = new CmsUserManager(databaseInstance)
        .setSelect(customSelect)
      expect(manager.getSelect()).toBe(customSelect)

      manager.setSelect(undefined)
      const restoredSelect = manager.getSelect()
      expect(restoredSelect).toBeDefined()
      expect(restoredSelect && 'passwordHash' in restoredSelect).toBe(false)
      expect(restoredSelect && 'id' in restoredSelect && 'email' in restoredSelect).toBe(true)

      const items = await manager.getList()
      expect(findSpy).toHaveBeenCalledWith(
        mockDb,
        users,
        undefined,
        {
          select: restoredSelect,
          limit: 20,
          offset: 0
        },
        CMS_USER_ERROR_GROUP
      )

      const dataSnapshot = items[0]?.getData()
      expect(dataSnapshot && 'passwordHash' in dataSnapshot).toBe(false)
    })
  })

  describe('Lookup by IDs & async JSON serialization', () => {
    it('loads users by valid IDs, propagates CmsDbInstance, and serializes with createdOriginData and roles/permissions without passwordHash', async () => {
      const userOne = makePublicUser({ id: 10, email: 'tung@example.com', createdOrigin: 'admin' })
      const userTwo = makePublicUser({ id: 11, email: 'guest@example.com', createdOrigin: null })
      const adminOrigin = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin Panel' })
      const adminRole = makeRole({ id: 2, code: 'admin' })
      const readPermission = makePermission({ id: 10, code: 'users:read' })

      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([userOne, userTwo])
        .mockResolvedValueOnce([userOne, userTwo])
        .mockResolvedValueOnce([userOne, userTwo])
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockResolvedValueOnce(adminOrigin)
      vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockImplementation(async (_executor, options) => {
          if (options.relationTable === userRoles && options.sourceId === 10) {
            return [adminRole]
          }
          if (options.relationTable === rolePermissions && options.sourceId === 2) {
            return [readPermission]
          }
          return []
        })

      const manager = new CmsUserManager(databaseInstance)
      const defaultSelect = manager.getSelect()

      expect(await manager.getByIds(undefined)).toEqual([])
      expect(await manager.getByIds([])).toEqual([])
      expect(await manager.getByIds([0, -2])).toEqual([])
      expect(await manager.toJSONStringByIds([0, -2])).toBe('[]')
      expect(findSpy).not.toHaveBeenCalled()

      const items = await manager.getByIds([10, 11, 10])
      expect(items).toHaveLength(2)
      expect(items[0]).toBeInstanceOf(CmsUserItem)
      expect(items.map(item => item.getId())).toEqual([10, 11])
      expect(findSpy).toHaveBeenCalledWith(
        mockDb,
        users,
        expect.anything(),
        { select: defaultSelect },
        CMS_USER_ERROR_GROUP
      )

      // Wrapped items inherit the manager's injected CmsDbInstance
      const hasSpy = vi.spyOn(CmsDbQuery, 'has').mockResolvedValueOnce(true)
      expect(await items[0]?.existsInDatabase()).toBe(true)
      expect(hasSpy).toHaveBeenCalledWith(
        mockDb,
        users,
        expect.anything(),
        CMS_USER_ERROR_GROUP
      )

      const expectedJson: CmsUserJson[] = [
        {
          ...userOne,
          createdOriginData: adminOrigin,
          roles: [adminRole.code],
          rolesData: [
            {
              ...adminRole,
              permissions: [readPermission.code],
              permissionsData: [readPermission]
            }
          ]
        },
        {
          ...userTwo,
          roles: [],
          rolesData: []
        }
      ]
      const json = await manager.toJSONByIds([10, 11])
      expectTypeOf(json).toEqualTypeOf<CmsUserJson[]>()
      expect(json).toEqual(expectedJson)

      const serializedByIds = await manager.toJSONStringByIds([10, 11])
      expect(serializedByIds).toBe(JSON.stringify(expectedJson))
      expect(serializedByIds).not.toContain('passwordHash')
    })

    it('serializes paginated lists via toJSON() and toJSONString(), preserving Unicode and handling empty results', async () => {
      const unicodeUser = makePublicUser({
        id: 7,
        firstName: 'Тунг',
        lastName: 'Nguyễn 🚀',
        bio: 'Học tiếng Việt & кириллица',
        createdOrigin: 'admin'
      })
      const adminOrigin = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin' })
      const adminRole = makeRole({ id: 2, code: 'admin' })
      const readPermission = makePermission({ id: 10, code: 'users:read' })

      vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([unicodeUser])
        .mockResolvedValueOnce([unicodeUser])
        .mockResolvedValueOnce([])
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockResolvedValueOnce(adminOrigin)
      vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockImplementation(async (_executor, options) => {
          if (options.relationTable === userRoles && options.sourceId === 7) {
            return [adminRole]
          }
          if (options.relationTable === rolePermissions && options.sourceId === 2) {
            return [readPermission]
          }
          return []
        })

      const manager = new CmsUserManager(databaseInstance)
      const expected: CmsUserJson[] = [{
        ...unicodeUser,
        createdOriginData: adminOrigin,
        roles: [adminRole.code],
        rolesData: [
          {
            ...adminRole,
            permissions: [readPermission.code],
            permissionsData: [readPermission]
          }
        ]
      }]

      const listJson = await manager.toJSON()
      expectTypeOf(listJson).toEqualTypeOf<CmsUserJson[]>()
      expect(listJson).toEqual(expected)
      expect(await manager.toJSONString()).toBe(JSON.stringify(expected))
      expect(await manager.toJSONString()).toBe('[]')
    })
  })

  describe('Boundary values, filter resets, error routing & instance isolation', () => {
    it('resets filters safely on undefined or invalid values and preserves zero offset', () => {
      const manager = new CmsUserManager(databaseInstance)
        .setLimit(0)
        .setOffset(0)
        .setSystemStatus(CmsSystemStatus.blocked)
        .setWhereCondition([undefined, eq(users.email, 'tung@example.com')])

      expect(manager.getLimit()).toBeGreaterThan(0)
      expect(manager.getOffset()).toBe(0)
      expect(manager.getSystemStatus()).toBe(CmsSystemStatus.blocked)
      expect(manager.getWhereCondition()).toBeDefined()

      manager
        .setSystemStatus('invalid' as CmsSystemStatus)
        .setWhereCondition(undefined)

      expect(manager.getSystemStatus()).toBeUndefined()
      expect(manager.getWhereCondition()).toBeUndefined()
    })

    it('routes database query failures through ErrorCenterError under CMS_USER_ERROR_GROUP', async () => {
      const dbError = new Error('user list query failed')
      const whereMock = vi.fn().mockRejectedValue(dbError)
      const fromMock = vi.fn(() => ({ where: whereMock }))
      const selectMock = vi.fn(() => ({ from: fromMock }))
      vi.spyOn(databaseInstance, 'get').mockReturnValue({ select: selectMock } as unknown as CmsDb)

      const manager = new CmsUserManager(databaseInstance)
      await expect(manager.getTotal()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_USER_ERROR_GROUP, code: 'count' }
      ])
    })

    it('isolates filter, select, and pagination state across independent manager instances', () => {
      const first = new CmsUserManager(databaseInstance)
      const second = new CmsUserManager(databaseInstance)

      first
        .setLimit(5)
        .setOffset(10)
        .setSelect({ id: users.id })
        .setSystemStatus(CmsSystemStatus.blocked)

      expect(second.getLimit()).toBe(20)
      expect(second.getOffset()).toBe(0)
      expect(second.getSelect()).not.toEqual({ id: users.id })
      expect(second.getSystemStatus()).toBeUndefined()
      expect(second.getWhereCondition()).toBeUndefined()
    })

    it('supports search, createdOrigin filter, page pagination, toJSONList(), and reset() preserving USER_PUBLIC_COLUMNS', async () => {
      const userOne = makePublicUser({ id: 10, email: 'tung@example.com', createdOrigin: 'seed_admin' })
      vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(15)
      vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([userOne])
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)
      vi.spyOn(CmsDbQuery, 'findByRelation').mockResolvedValueOnce([])

      const manager = new CmsUserManager(databaseInstance)
      const publicSelect = manager.getSelect()

      manager
        .setSelect({ id: users.id })
        .setSearch('  tung@example.com  ')
        .setCreatedOrigin('  seed_admin  ')
        .setSystemStatus(CmsSystemStatus.active)
        .setPage(2, 10)

      expect(manager.getSearch()).toBe('tung@example.com')
      expect(manager.getCreatedOrigin()).toBe('seed_admin')
      expect(manager.getPage()).toBe(2)
      expect(manager.getWhereCondition()).toBeDefined()

      const response = await manager.toJSONList()
      expect(response).toEqual({
        items: [{
          ...userOne,
          roles: [],
          rolesData: []
        }],
        meta: {
          limit: 10,
          offset: 10,
          page: 2,
          total: 15,
          totalPages: 2,
          hasMore: false
        }
      })

      expect(manager.reset()).toBe(manager)
      expect(manager.getSelect()).toEqual(publicSelect)
      expect(manager.getSearch()).toBeUndefined()
      expect(manager.getCreatedOrigin()).toBeUndefined()
      expect(manager.getSystemStatus()).toBeUndefined()
      expect(manager.getLimit()).toBe(20)
      expect(manager.getOffset()).toBe(0)
      expect(manager.getPage()).toBe(1)
      expect(manager.getWhereCondition()).toBeUndefined()
    })
  })
})
