import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../media/schema/permissions'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsPermissionItem } from '../CmsPermissionItem'
import { CmsPermissionManager } from '../CmsPermissionManager'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  type CmsDbCreatedOriginJson,
  type CmsPermission,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 1,
    code: 'users:read',
    name: 'View users',
    description: 'Allows viewing users',
    systemStatus: CmsSystemStatus.active,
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

describe('CmsPermissionManager', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance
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
    dbInstance = new CmsDbInstance()
    vi.spyOn(dbInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Constructor, pagination, filtering & wrapping)', () => {
    it('defaults to useCmsDb().cmsDbInstance and accepts custom CmsDbInstance in constructor', async () => {
      const defaultDb = {} as CmsDb
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
      const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValue(4)

      const defaultManager = new CmsPermissionManager()
      expect(await defaultManager.getTotal()).toBe(4)
      expect(defaultGetSpy).toHaveBeenCalled()
      expect(countSpy).toHaveBeenCalledWith(defaultDb, permissions, undefined, CMS_PERMISSION_ERROR_GROUP)

      const customManager = new CmsPermissionManager(dbInstance)
      expect(await customManager.getTotal()).toBe(4)
      expect(countSpy).toHaveBeenLastCalledWith(mockDb, permissions, undefined, CMS_PERMISSION_ERROR_GROUP)
    })

    it('queries paginated lists, counts totals, and checks hasMore using limit, offset, select, and systemStatus', async () => {
      const permOne = makePermission({ id: 1, code: 'users:read' })
      const selectFields = { id: permissions.id, code: permissions.code }
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([permOne])
        .mockResolvedValueOnce([{ id: 2 }])
        .mockResolvedValueOnce([])
      const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(12)

      const manager = new CmsPermissionManager(dbInstance)
        .setLimit(500)
        .setOffset(-5)
        .setSelect(selectFields)
        .setSystemStatus(CmsSystemStatus.active)
        .addWhereCondition(eq(permissions.code, 'users:read'))

      expect(manager.getLimit()).toBe(200)
      expect(manager.getOffset()).toBe(0)
      expect(manager.getSelect()).toBe(selectFields)
      expect(manager.getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(manager.getWhereCondition()).toBeDefined()

      const items = await manager.getList()
      expectTypeOf(items).toEqualTypeOf<CmsPermissionItem[]>()
      expect(items).toHaveLength(1)
      expect(items[0]).toBeInstanceOf(CmsPermissionItem)
      expect(items[0]?.getCode()).toBe('users:read')
      expect(findSpy).toHaveBeenNthCalledWith(
        1,
        mockDb,
        permissions,
        expect.anything(),
        {
          select: selectFields,
          limit: 200,
          offset: 0
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      expect(await manager.getTotal()).toBe(12)
      expect(countSpy).toHaveBeenCalledWith(
        mockDb,
        permissions,
        expect.anything(),
        CMS_PERMISSION_ERROR_GROUP
      )

      expect(await manager.hasMore()).toBe(true)
      expect(findSpy).toHaveBeenNthCalledWith(
        2,
        mockDb,
        permissions,
        expect.anything(),
        {
          select: { id: permissions.id },
          limit: 1,
          offset: 200
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      expect(await manager.hasMore()).toBe(false)
    })
  })

  describe('Lookup by IDs & async JSON serialization', () => {
    it('loads permissions by valid IDs, propagates CmsDbInstance, and serializes with createdOriginData', async () => {
      const permOne = makePermission({ id: 1, code: 'users:read', createdOrigin: 'admin' })
      const permTwo = makePermission({ id: 2, code: 'users:create', createdOrigin: null })
      const adminOrigin = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin Panel' })
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([permOne, permTwo])
        .mockResolvedValueOnce([permOne, permTwo])
        .mockResolvedValueOnce([permOne, permTwo])
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockResolvedValueOnce(adminOrigin)
      const manager = new CmsPermissionManager(dbInstance)

      expect(await manager.getByIds(undefined)).toEqual([])
      expect(await manager.getByIds([])).toEqual([])
      expect(await manager.getByIds([0, -2])).toEqual([])
      expect(await manager.toJSONStringByIds([0, -2])).toBe('[]')
      expect(findSpy).not.toHaveBeenCalled()

      const items = await manager.getByIds([1, 2, 1])
      expect(items).toHaveLength(2)
      expect(items[0]).toBeInstanceOf(CmsPermissionItem)
      expect(items.map(item => item.getId())).toEqual([1, 2])
      expect(findSpy).toHaveBeenCalledWith(
        mockDb,
        permissions,
        expect.anything(),
        { select: undefined },
        CMS_PERMISSION_ERROR_GROUP
      )

      // Wrapped items inherit the manager's injected CmsDbInstance
      const hasSpy = vi.spyOn(CmsDbQuery, 'has').mockResolvedValueOnce(true)
      expect(await items[0]?.existsInDatabase()).toBe(true)
      expect(hasSpy).toHaveBeenCalledWith(
        mockDb,
        permissions,
        expect.anything(),
        CMS_PERMISSION_ERROR_GROUP
      )

      // toJSONByIds and toJSONStringByIds preserve CmsDbCreatedOriginJson type and include createdOriginData
      const expectedJson = [
        {
          ...permOne,
          createdOriginData: adminOrigin
        },
        permTwo
      ]
      const json = await manager.toJSONByIds([1, 2])
      expectTypeOf(json).toEqualTypeOf<CmsDbCreatedOriginJson<CmsPermission>[]>()
      expect(json).toEqual(expectedJson)
      expect(await manager.toJSONStringByIds([1, 2])).toBe(JSON.stringify(expectedJson))
    })

    it('serializes paginated lists via toJSON() and toJSONString(), preserving Unicode and handling empty results', async () => {
      const unicodePermission = makePermission({
        id: 7,
        code: 'posts:publish',
        name: 'Публикация / Xuất bản 🚀',
        description: 'Học tiếng Việt & кириллица',
        createdOrigin: 'admin'
      })
      const adminOrigin = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin' })
      vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([unicodePermission])
        .mockResolvedValueOnce([unicodePermission])
        .mockResolvedValueOnce([])
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockResolvedValueOnce(adminOrigin)

      const manager = new CmsPermissionManager(dbInstance)
      const expected = [{ ...unicodePermission, createdOriginData: adminOrigin }]

      const listJson = await manager.toJSON()
      expectTypeOf(listJson).toEqualTypeOf<CmsDbCreatedOriginJson<CmsPermission>[]>()
      expect(listJson).toEqual(expected)
      expect(await manager.toJSONString()).toBe(JSON.stringify(expected))
      expect(await manager.toJSONString()).toBe('[]')
    })
  })

  describe('Boundary values, filter resets, error routing & instance isolation', () => {
    it('resets filters safely on undefined or invalid values and preserves zero offset', () => {
      const manager = new CmsPermissionManager(dbInstance)
        .setLimit(0)
        .setOffset(0)
        .setSystemStatus(CmsSystemStatus.blocked)
        .setWhereCondition([undefined, eq(permissions.code, 'users:read')])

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

    it('routes database query failures through ErrorCenterError under CMS_PERMISSION_ERROR_GROUP', async () => {
      const dbError = new Error('permission list query failed')
      const whereMock = vi.fn().mockRejectedValue(dbError)
      const fromMock = vi.fn(() => ({ where: whereMock }))
      const selectMock = vi.fn(() => ({ from: fromMock }))
      vi.spyOn(dbInstance, 'get').mockReturnValue({ select: selectMock } as unknown as CmsDb)

      const manager = new CmsPermissionManager(dbInstance)
      await expect(manager.getTotal()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'count' }
      ])
    })

    it('isolates filter and pagination state across independent manager instances', () => {
      const first = new CmsPermissionManager(dbInstance)
      const second = new CmsPermissionManager(dbInstance)

      first.setLimit(5).setOffset(10).setSystemStatus(CmsSystemStatus.blocked)

      expect(second.getLimit()).toBe(20)
      expect(second.getOffset()).toBe(0)
      expect(second.getSystemStatus()).toBeUndefined()
      expect(second.getWhereCondition()).toBeUndefined()
    })

    it('supports search, createdOrigin filter, page pagination, toJSONList(), and reset()', async () => {
      const permOne = makePermission({ id: 1, code: 'users:read', createdOrigin: 'seed_admin' })
      vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(11)
      vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([permOne])
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)

      const manager = new CmsPermissionManager(dbInstance)
        .setSearch('  users:read  ')
        .setCreatedOrigin('  seed_admin  ')
        .setSystemStatus(CmsSystemStatus.active)
        .setPage(2, 10)

      expect(manager.getSearch()).toBe('users:read')
      expect(manager.getCreatedOrigin()).toBe('seed_admin')
      expect(manager.getPage()).toBe(2)
      expect(manager.getLimit()).toBe(10)
      expect(manager.getOffset()).toBe(10)
      expect(manager.getWhereCondition()).toBeDefined()

      const response = await manager.toJSONList()
      expect(response).toEqual({
        items: [permOne],
        meta: {
          limit: 10,
          offset: 10,
          page: 2,
          total: 11,
          totalPages: 2,
          hasMore: false
        }
      })

      expect(manager.reset()).toBe(manager)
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
