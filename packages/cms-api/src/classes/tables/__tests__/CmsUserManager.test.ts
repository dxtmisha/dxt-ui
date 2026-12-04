import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_ROLE_ERROR_GROUP } from '../../../media/errors/cmsRoleErrorCauseList'
import { CMS_USER_ERROR_GROUP } from '../../../media/errors/cmsUserErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsPermissionManager } from '../CmsPermissionManager'
import { CmsRoleManager } from '../CmsRoleManager'
import { CmsUserItem } from '../temp/CmsUserItem'
import { CmsUserManager } from '../CmsUserManager'
import {
  type CmsDb,
  type CmsListResult,
  type CmsPermission,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'
import type { CmsRoleWithPermissions } from '../../../types/cmsRoleTypes'
import type { CmsUserPublic } from '../../../types/cmsUserTypes'

interface MockQueryChain {
  from: ReturnType<typeof vi.fn>
  innerJoin: ReturnType<typeof vi.fn>
  where: ReturnType<typeof vi.fn>
  orderBy: ReturnType<typeof vi.fn>
  limit: ReturnType<typeof vi.fn>
  offset: ReturnType<typeof vi.fn>
  values: ReturnType<typeof vi.fn>
  set: ReturnType<typeof vi.fn>
  returning: ReturnType<typeof vi.fn>
  onConflictDoNothing: ReturnType<typeof vi.fn>
  then: (onFulfilled: (value: unknown) => unknown, onRejected?: (reason: unknown) => unknown) => Promise<unknown>
}

interface MockDatabasePlan {
  selectQueue?: unknown[][]
  insertQueue?: unknown[][]
  updateQueue?: unknown[][]
  deleteQueue?: unknown[][]
}

function createChain(resolveNext: () => unknown): MockQueryChain {
  let resolved = false
  let cachedValue: unknown

  const chain: MockQueryChain = {
    from: vi.fn(() => chain),
    innerJoin: vi.fn(() => chain),
    where: vi.fn(() => chain),
    orderBy: vi.fn(() => chain),
    limit: vi.fn(() => chain),
    offset: vi.fn(() => chain),
    values: vi.fn(() => chain),
    set: vi.fn(() => chain),
    returning: vi.fn(() => chain),
    onConflictDoNothing: vi.fn(() => chain),
    then: (onFulfilled, onRejected) => {
      if (!resolved) {
        resolved = true
        cachedValue = resolveNext()
      }

      return Promise.resolve(cachedValue).then(onFulfilled, onRejected)
    }
  }

  return chain
}

function createMockDb(plan: MockDatabasePlan = {}) {
  const selectQueue = [...(plan.selectQueue ?? [])]
  const insertQueue = [...(plan.insertQueue ?? [])]
  const updateQueue = [...(plan.updateQueue ?? [])]
  const deleteQueue = [...(plan.deleteQueue ?? [])]

  const selectChains: MockQueryChain[] = []
  const insertChains: MockQueryChain[] = []
  const updateChains: MockQueryChain[] = []
  const deleteChains: MockQueryChain[] = []

  const db = {
    select: vi.fn(() => {
      const chain = createChain(() => selectQueue.shift() ?? [])
      selectChains.push(chain)
      return chain
    }),
    insert: vi.fn(() => {
      const chain = createChain(() => insertQueue.shift() ?? [])
      insertChains.push(chain)
      return chain
    }),
    update: vi.fn(() => {
      const chain = createChain(() => updateQueue.shift() ?? [])
      updateChains.push(chain)
      return chain
    }),
    delete: vi.fn(() => {
      const chain = createChain(() => deleteQueue.shift() ?? [])
      deleteChains.push(chain)
      return chain
    }),
    transaction: vi.fn(async (callback: (transaction: unknown) => Promise<unknown>) => callback(db))
  }

  const dbInstance = new CmsDbInstance()
  vi.spyOn(dbInstance, 'get').mockReturnValue(db as unknown as CmsDb)

  return {
    dbInstance,
    db: db as unknown as CmsDb,
    raw: db,
    selectChains,
    insertChains,
    updateChains,
    deleteChains
  }
}

function makeUser(overrides: Partial<CmsUserPublic> = {}): CmsUserPublic {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 1,
    username: 'alex',
    email: 'alex@example.com',
    phone: 79991234567,
    firstName: 'Alex',
    lastName: 'Ivanov',
    middleName: null,
    avatar: null,
    bio: null,
    status: 'active',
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

function makeRole(overrides: Partial<CmsRoleWithPermissions> = {}): CmsRoleWithPermissions {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 2,
    code: 'admin',
    name: 'cms-role-admin',
    description: 'cms-role-admin_description',
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    permissions: [],
    ...overrides
  }
}

describe('CmsUserManager', () => {
  let capturedErrors: Array<{ group?: string, code: string, message?: string }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    capturedErrors = []
    ErrorCenter.addCallback((cause) => {
      capturedErrors.push({
        group: cause.group,
        code: cause.code,
        message: cause.message
      })
    })
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Database configuration & integrated managers', () => {
    it('defaults to useCmsDb().cmsDbInstance and provides synchronized role/permission managers', async () => {
      const defaultMock = createMockDb({ selectQueue: [[{ id: 1 }]] })
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultMock.db)
      const defaultManager = new CmsUserManager()

      expect(await defaultManager.hasById(1)).toBe(true)
      expect(defaultGetSpy).toHaveBeenCalledTimes(1)

      const mock = createMockDb({
        selectQueue: [
          [{ id: 2 }],
          [{ id: 3 }],
          [{ id: 4 }]
        ]
      })
      const manager = new CmsUserManager(mock.dbInstance)

      const roleManager = manager.getRoleManager()
      const permissionManager = manager.getPermissionManager()
      expect(roleManager).toBeInstanceOf(CmsRoleManager)
      expect(permissionManager).toBeInstanceOf(CmsPermissionManager)
      expect(manager.getRoleManager()).toBe(roleManager)
      expect(manager.getPermissionManager()).toBe(permissionManager)

      expect(await manager.hasById(2)).toBe(true)
      expect(await roleManager.hasMore()).toBe(true)
      expect(await permissionManager.hasMore()).toBe(true)
      expect(mock.dbInstance.get).toHaveBeenCalledTimes(3)
    })
  })

  describe('create', () => {
    it('normalizes input, sanitizes metadata, creates user, and returns wrapped CmsUserItem with role permissions', async () => {
      const createdUser = makeUser({
        id: 10,
        email: 'user@example.com',
        username: null,
        firstName: 'Tung',
        metadata: { locale: 'vi' }
      })
      const readPerm = makePermission({ id: 10, code: 'users:read' })
      const editPerm = makePermission({ id: 11, code: 'content:update' })
      const editorRole = makeRole({ id: 3, code: 'editor', permissions: [editPerm] })
      const adminRole = makeRole({ id: 2, code: 'admin', permissions: [readPerm] })

      const mock = createMockDb({
        insertQueue: [
          [createdUser],
          []
        ],
        selectQueue: [
          [{ id: 2 }],
          [{ id: 3, code: 'editor' }],
          [{ role: adminRole }, { role: editorRole }],
          [{ roleId: 2, permission: readPerm }, { roleId: 3, permission: editPerm }]
        ]
      })

      const manager = new CmsUserManager(mock.dbInstance)
      const dirtyMetadata = JSON.parse('{"locale":"vi","__proto__":{"polluted":true}}') as Record<string, unknown>

      const result = await manager.create({
        email: '  USER@Example.COM ',
        firstName: '  Tung  ',
        username: '   ',
        phone: 84901234567,
        metadata: dirtyMetadata,
        roleIds: [2],
        roleCodes: [' editor ']
      })

      expectTypeOf(result).toEqualTypeOf<CmsUserItem>()
      expect(result).toBeInstanceOf(CmsUserItem)
      expect(result.getEmail()).toBe('user@example.com')
      expect(result.getRoles()).toEqual([adminRole, editorRole])
      expect(result.hasPermission('content:update')).toBe(true)
      expect(mock.insertChains[0]?.values).toHaveBeenCalledWith(expect.objectContaining({
        email: 'user@example.com',
        firstName: 'Tung',
        username: null,
        phone: 84901234567,
        status: 'active',
        twoFactorEnabled: false,
        metadata: { locale: 'vi' }
      }))
      expect(({} as { polluted?: boolean }).polluted).toBeUndefined()
      expect(mock.deleteChains[0]).toBeDefined()
      expect(mock.insertChains[1]?.values).toHaveBeenCalledWith([
        { userId: 10, roleId: 2 },
        { userId: 10, roleId: 3 }
      ])
    })

    it('rejects invalid email, empty firstName, and invalid phone via ErrorCenter', async () => {
      const mock = createMockDb()
      const manager = new CmsUserManager(mock.dbInstance)

      await expect(manager.create({ email: 'invalid-email', firstName: 'Alex' })).rejects.toThrow('Valid user email is required.')
      await expect(manager.create({ email: 'a@', firstName: 'Alex' })).rejects.toThrow('Valid user email is required.')
      await expect(manager.create({ email: 'alex@example.com', firstName: '   ' })).rejects.toThrow('User firstName is required.')
      await expect(manager.create({ email: 'alex@example.com', firstName: 'Alex', phone: 0 })).rejects.toThrow('Phone must be a positive integer')
      await expect(manager.create({ email: 'alex@example.com', firstName: 'Alex', phone: -5 })).rejects.toThrow('Phone must be a positive integer')
      await expect(manager.create({ email: 'alex@example.com', firstName: 'Alex', phone: 12.5 })).rejects.toThrow('Phone must be a positive integer')

      expect(capturedErrors.map(item => `${item.group}:${item.code}`)).toEqual([
        'cms-user:invalidEmail',
        'cms-user:invalidEmail',
        'cms-user:invalidFirstName',
        'cms-user:invalidPhone',
        'cms-user:invalidPhone',
        'cms-user:invalidPhone'
      ])
      expect(mock.raw.insert).not.toHaveBeenCalled()
    })

    it('throws and reports roleNotFound when assigning unknown role IDs or codes', async () => {
      const createdUser = makeUser({ id: 7 })
      const mock = createMockDb({
        insertQueue: [[createdUser]],
        selectQueue: [[]]
      })
      const manager = new CmsUserManager(mock.dbInstance)

      await expect(manager.create({
        email: 'alex@example.com',
        firstName: 'Alex',
        roleIds: [999]
      })).rejects.toThrow('Requested CMS role was not found.')

      expect(capturedErrors[0]).toMatchObject({
        group: CMS_ROLE_ERROR_GROUP,
        code: 'notFound'
      })
    })
  })

  describe('Reading & listing wrapped CmsUserItem records', () => {
    it('returns undefined / false immediately for invalid IDs and blank identifiers', async () => {
      const mock = createMockDb()
      const manager = new CmsUserManager(mock.dbInstance)

      expect(await manager.getById(0)).toBeUndefined()
      expect(await manager.getById(-3)).toBeUndefined()
      expect(await manager.getById(1.5)).toBeUndefined()
      expect(await manager.hasById(0)).toBe(false)
      expect(await manager.hasByEmail('   ')).toBe(false)
      expect(await manager.getByEmail('   ')).toBeUndefined()
      expect(await manager.getByUsername('   ')).toBeUndefined()
      expect(mock.raw.select).not.toHaveBeenCalled()
    })

    it('finds user by ID, email, and username wrapped in CmsUserItem with permissions', async () => {
      const user = makeUser({ id: 5, email: 'alex@example.com', username: 'alex' })
      const perm = makePermission({ id: 10, code: 'admin:access' })
      const role = makeRole({ id: 1, code: 'super_admin', permissions: [perm] })
      const mock = createMockDb({
        selectQueue: [
          [user],
          [{ role }],
          [{ roleId: 1, permission: perm }],
          [user],
          [{ role }],
          [{ roleId: 1, permission: perm }],
          [user],
          [{ role }],
          [{ roleId: 1, permission: perm }]
        ]
      })
      const manager = new CmsUserManager(mock.dbInstance)

      const byId = await manager.getById(5)
      const byEmail = await manager.getByEmail(' ALEX@Example.com ')
      const byUsername = await manager.getByUsername(' alex ')

      expect(byId).toBeInstanceOf(CmsUserItem)
      expect(byEmail).toBeInstanceOf(CmsUserItem)
      expect(byUsername).toBeInstanceOf(CmsUserItem)
      expect(byId?.getData()).toEqual({ ...user, roles: [role] })
      expect(byEmail?.getData()).toEqual({ ...user, roles: [role] })
      expect(byUsername?.getData()).toEqual({ ...user, roles: [role] })
      expect(byId?.hasPermission('admin:access')).toBe(true)
    })

    it('lists paginated users wrapped in CmsUserItem instances, filters by permission, and clamps limit/offset', async () => {
      const userOne = makeUser({ id: 1, email: 'one@example.com' })
      const userTwo = makeUser({ id: 2, email: 'two@example.com' })
      const readPerm = makePermission({ id: 10, code: 'users:read' })
      const editPerm = makePermission({ id: 11, code: 'content:update' })
      const adminRole = makeRole({ id: 2, code: 'admin', permissions: [readPerm] })
      const editorRole = makeRole({ id: 3, code: 'editor', permissions: [editPerm] })

      const mock = createMockDb({
        selectQueue: [
          [{ count: 2 }],
          [userTwo, userOne],
          [
            { userId: 2, role: adminRole },
            { userId: 1, role: editorRole }
          ],
          [
            { roleId: 2, permission: readPerm },
            { roleId: 3, permission: editPerm }
          ]
        ]
      })
      const manager = new CmsUserManager(mock.dbInstance)

      const listResult = await manager.getList({
        search: '100%_test\\',
        status: ['active', 'invited'],
        roleCode: 'admin',
        permissionCode: 'users:read',
        limit: 500,
        offset: -10
      })

      expectTypeOf(listResult).toEqualTypeOf<CmsListResult<CmsUserItem>>()
      expect(listResult.total).toBe(2)
      expect(listResult.limit).toBe(200)
      expect(listResult.offset).toBe(0)
      expect(listResult.items).toHaveLength(2)
      expect(listResult.items[0]).toBeInstanceOf(CmsUserItem)
      expect(listResult.items[1]).toBeInstanceOf(CmsUserItem)
      expect(listResult.items[0]?.getData()).toEqual({ ...userTwo, roles: [adminRole] })
      expect(listResult.items[1]?.getData()).toEqual({ ...userOne, roles: [editorRole] })
      expect(listResult.items[0]?.hasPermission('users:read')).toBe(true)
      expect(listResult.items[1]?.hasPermission('content:update')).toBe(true)
      expect(mock.selectChains[3]?.limit).toHaveBeenCalledWith(200)
      expect(mock.selectChains[3]?.offset).toHaveBeenCalledWith(0)
    })

    it('returns empty list immediately when total count is 0', async () => {
      const mock = createMockDb({
        selectQueue: [[{ count: 0 }]]
      })
      const manager = new CmsUserManager(mock.dbInstance)

      const listResult = await manager.getList({ limit: 0 })

      expect(listResult).toEqual({
        items: [],
        total: 0,
        limit: 1,
        offset: 0,
        hasMore: false
      })
      expect(mock.raw.select).toHaveBeenCalledTimes(1)
    })
  })

  describe('update, delete, restore delegation', () => {
    it('delegates update(id, input) through CmsUserItem and returns updated instance', async () => {
      const existing = makeUser({ id: 4, firstName: 'Old' })
      const updated = makeUser({ id: 4, firstName: 'Updated' })
      const perm = makePermission({ id: 10, code: 'content:update' })
      const role = makeRole({ id: 3, code: 'editor', permissions: [perm] })

      const mock = createMockDb({
        selectQueue: [
          [existing],
          [{ role }],
          [{ roleId: 3, permission: perm }],
          [existing],
          [{ role }],
          [{ roleId: 3, permission: perm }]
        ],
        updateQueue: [[updated]]
      })
      const manager = new CmsUserManager(mock.dbInstance)

      const result = await manager.update(4, { firstName: ' Updated ' })
      expect(result).toBeInstanceOf(CmsUserItem)
      expect(result?.getFirstName()).toBe('Updated')
      expect(result?.hasPermission('content:update')).toBe(true)
    })

    it('returns undefined when updating a non-existent or invalid user ID', async () => {
      const mock = createMockDb({ selectQueue: [[]] })
      const manager = new CmsUserManager(mock.dbInstance)

      expect(await manager.update(0, { firstName: 'Test' })).toBeUndefined()
      expect(await manager.update(999, { firstName: 'Test' })).toBeUndefined()
    })

    it('delegates soft/hard delete and restore by ID', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-11-16T12:00:00.000Z'))

      const activeUser = makeUser({ id: 12, metadata: { locale: 'ru' } })
      const softDeletedUser = makeUser({
        id: 12,
        metadata: { locale: 'ru', deletedAt: '2026-11-16T12:00:00.000Z' }
      })
      const restoredUser = makeUser({ id: 12, metadata: { locale: 'ru' } })

      const mock = createMockDb({
        selectQueue: [
          [activeUser],
          [],
          [{ id: 12, metadata: { locale: 'ru' } }],
          [softDeletedUser],
          [],
          [softDeletedUser],
          []
        ],
        updateQueue: [
          [],
          [restoredUser]
        ]
      })
      const manager = new CmsUserManager(mock.dbInstance)

      expect(await manager.delete(12)).toBe(true)
      const restored = await manager.restore(12)
      expect(restored).toBeInstanceOf(CmsUserItem)
      expect(restored?.isDeleted()).toBe(false)
    })

    it('performs hard delete by ID when options.hard is true', async () => {
      const user = makeUser({ id: 15 })
      const mock = createMockDb({
        selectQueue: [
          [user],
          [],
          []
        ],
        deleteQueue: [[{ id: 15 }]]
      })
      const manager = new CmsUserManager(mock.dbInstance)

      expect(await manager.delete(0, { hard: true })).toBe(false)
      expect(await manager.delete(15, { hard: true })).toBe(true)
      expect(await manager.delete(999, { hard: true })).toBe(false)
    })

    it('routes unexpected transaction errors through ErrorCenter', async () => {
      const mock = createMockDb()
      vi.spyOn(mock.raw, 'transaction').mockRejectedValue(new Error('DB connection lost'))
      const manager = new CmsUserManager(mock.dbInstance)

      await expect(manager.create({
        email: 'alex@example.com',
        firstName: 'Alex'
      })).rejects.toThrow('Failed to create CMS user.')

      expect(capturedErrors[0]).toMatchObject({
        group: CMS_USER_ERROR_GROUP,
        code: 'create'
      })
    })
  })
})
