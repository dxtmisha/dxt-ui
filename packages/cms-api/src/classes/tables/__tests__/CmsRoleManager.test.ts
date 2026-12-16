import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_ROLE_ERROR_GROUP } from '../../../media/errors/cmsRoleErrorCauseList'
import { roles } from '../../../media/schema/roles'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsRoleItem } from '../CmsRoleItem'
import { CmsRoleManager } from '../CmsRoleManager'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  type CmsPermission,
  type CmsRole,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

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

describe('CmsRoleManager', () => {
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

  describe('Standard functional requirements (Constructor, pagination, filtering & wrapping)', () => {
    it('defaults to useCmsDb().cmsDbInstance and accepts custom CmsDbInstance in constructor', async () => {
      const defaultDb = {} as CmsDb
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
      const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValue(4)

      const defaultManager = new CmsRoleManager()
      expect(await defaultManager.getTotal()).toBe(4)
      expect(defaultGetSpy).toHaveBeenCalled()
      expect(countSpy).toHaveBeenCalledWith(defaultDb, roles, undefined, CMS_ROLE_ERROR_GROUP)

      const customManager = new CmsRoleManager(databaseInstance)
      expect(await customManager.getTotal()).toBe(4)
      expect(countSpy).toHaveBeenLastCalledWith(mockDb, roles, undefined, CMS_ROLE_ERROR_GROUP)
    })

    it('queries paginated lists, counts totals, and checks hasMore using limit, offset, select, and systemStatus', async () => {
      const roleOne = makeRole({ id: 2, code: 'admin' })
      const selectFields = { id: roles.id, code: roles.code }
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([roleOne])
        .mockResolvedValueOnce([{ id: 3 }])
        .mockResolvedValueOnce([])
      const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(12)

      const manager = new CmsRoleManager(databaseInstance)
        .setLimit(500)
        .setOffset(-5)
        .setSelect(selectFields)
        .setSystemStatus(CmsSystemStatus.active)
        .addWhereCondition(eq(roles.code, 'admin'))

      expect(manager.getLimit()).toBe(200)
      expect(manager.getOffset()).toBe(0)
      expect(manager.getSelect()).toBe(selectFields)
      expect(manager.getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(manager.getWhereCondition()).toBeDefined()

      const items = await manager.getList()
      expectTypeOf(items).toEqualTypeOf<CmsRoleItem[]>()
      expect(items).toHaveLength(1)
      expect(items[0]).toBeInstanceOf(CmsRoleItem)
      expect(items[0]?.getCode()).toBe('admin')
      expect(findSpy).toHaveBeenNthCalledWith(
        1,
        mockDb,
        roles,
        expect.anything(),
        {
          select: selectFields,
          limit: 200,
          offset: 0
        },
        CMS_ROLE_ERROR_GROUP
      )

      expect(await manager.getTotal()).toBe(12)
      expect(countSpy).toHaveBeenCalledWith(
        mockDb,
        roles,
        expect.anything(),
        CMS_ROLE_ERROR_GROUP
      )

      expect(await manager.hasMore()).toBe(true)
      expect(findSpy).toHaveBeenNthCalledWith(
        2,
        mockDb,
        roles,
        expect.anything(),
        {
          select: { id: roles.id },
          limit: 1,
          offset: 200
        },
        CMS_ROLE_ERROR_GROUP
      )

      expect(await manager.hasMore()).toBe(false)
    })
  })

  describe('Lookup by IDs & async JSON serialization', () => {
    it('loads roles by valid IDs, propagates CmsDbInstance, and serializes with createdOriginData and permissions', async () => {
      const roleOne = makeRole({ id: 2, code: 'admin', createdOrigin: 'admin' })
      const roleTwo = makeRole({ id: 3, code: 'viewer', createdOrigin: null })
      const adminOrigin = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin Panel' })
      const readPermission = makePermission({ id: 10, code: 'users:read' })
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([roleOne, roleTwo])
        .mockResolvedValueOnce([roleOne, roleTwo])
        .mockResolvedValueOnce([roleOne, roleTwo])
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockResolvedValueOnce(adminOrigin)
      vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockImplementation(async (_executor, options) => (
          options.sourceId === 2 ? [readPermission] : []
        ))
      const manager = new CmsRoleManager(databaseInstance)

      expect(await manager.getByIds(undefined)).toEqual([])
      expect(await manager.getByIds([])).toEqual([])
      expect(await manager.getByIds([0, -2])).toEqual([])
      expect(await manager.toJSONStringByIds([0, -2])).toBe('[]')
      expect(findSpy).not.toHaveBeenCalled()

      const items = await manager.getByIds([2, 3, 2])
      expect(items).toHaveLength(2)
      expect(items[0]).toBeInstanceOf(CmsRoleItem)
      expect(items.map(item => item.getId())).toEqual([2, 3])
      expect(findSpy).toHaveBeenCalledWith(
        mockDb,
        roles,
        expect.anything(),
        { select: undefined },
        CMS_ROLE_ERROR_GROUP
      )

      // Wrapped items inherit the manager's injected CmsDbInstance
      const hasSpy = vi.spyOn(CmsDbQuery, 'has').mockResolvedValueOnce(true)
      expect(await items[0]?.existsInDatabase()).toBe(true)
      expect(hasSpy).toHaveBeenCalledWith(
        mockDb,
        roles,
        expect.anything(),
        CMS_ROLE_ERROR_GROUP
      )

      // toJSONByIds and toJSONStringByIds preserve CmsRoleJson type and include createdOriginData and permissions
      const expectedJson: CmsRoleJson[] = [
        {
          ...roleOne,
          createdOriginData: adminOrigin,
          permissions: [readPermission.code],
          permissionsData: [readPermission]
        },
        {
          ...roleTwo,
          permissions: [],
          permissionsData: []
        }
      ]
      const json = await manager.toJSONByIds([2, 3])
      expectTypeOf(json).toEqualTypeOf<CmsRoleJson[]>()
      expect(json).toEqual(expectedJson)
      expect(await manager.toJSONStringByIds([2, 3])).toBe(JSON.stringify(expectedJson))
    })

    it('serializes paginated lists via toJSON() and toJSONString(), preserving Unicode and handling empty results', async () => {
      const unicodeRole = makeRole({
        id: 7,
        code: 'editor',
        name: 'Редактор / Biên tập viên 🚀',
        description: 'Học tiếng Việt & кириллица',
        createdOrigin: 'admin'
      })
      const adminOrigin = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin' })
      const readPermission = makePermission({ id: 10, code: 'posts:edit' })
      vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([unicodeRole])
        .mockResolvedValueOnce([unicodeRole])
        .mockResolvedValueOnce([])
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockResolvedValueOnce(adminOrigin)
      vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockResolvedValueOnce([readPermission])
        .mockResolvedValueOnce([readPermission])

      const manager = new CmsRoleManager(databaseInstance)
      const expected: CmsRoleJson[] = [{
        ...unicodeRole,
        createdOriginData: adminOrigin,
        permissions: [readPermission.code],
        permissionsData: [readPermission]
      }]

      const listJson = await manager.toJSON()
      expectTypeOf(listJson).toEqualTypeOf<CmsRoleJson[]>()
      expect(listJson).toEqual(expected)
      expect(await manager.toJSONString()).toBe(JSON.stringify(expected))
      expect(await manager.toJSONString()).toBe('[]')
    })
  })

  describe('Boundary values, filter resets, error routing & instance isolation', () => {
    it('resets filters safely on undefined or invalid values and preserves zero offset', () => {
      const manager = new CmsRoleManager(databaseInstance)
        .setLimit(0)
        .setOffset(0)
        .setSystemStatus(CmsSystemStatus.blocked)
        .setWhereCondition([undefined, eq(roles.code, 'admin')])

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

    it('routes database query failures through ErrorCenterError under CMS_ROLE_ERROR_GROUP', async () => {
      const dbError = new Error('role list query failed')
      const whereMock = vi.fn().mockRejectedValue(dbError)
      const fromMock = vi.fn(() => ({ where: whereMock }))
      const selectMock = vi.fn(() => ({ from: fromMock }))
      vi.spyOn(databaseInstance, 'get').mockReturnValue({ select: selectMock } as unknown as CmsDb)

      const manager = new CmsRoleManager(databaseInstance)
      await expect(manager.getTotal()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_ROLE_ERROR_GROUP, code: 'count' }
      ])
    })

    it('isolates filter and pagination state across independent manager instances', () => {
      const first = new CmsRoleManager(databaseInstance)
      const second = new CmsRoleManager(databaseInstance)

      first.setLimit(5).setOffset(10).setSystemStatus(CmsSystemStatus.blocked)

      expect(second.getLimit()).toBe(20)
      expect(second.getOffset()).toBe(0)
      expect(second.getSystemStatus()).toBeUndefined()
      expect(second.getWhereCondition()).toBeUndefined()
    })

    it('supports search, createdOrigin filter, page pagination, toJSONList(), and reset()', async () => {
      const roleOne = makeRole({ id: 2, code: 'editor', name: 'Editor', createdOrigin: 'seed_admin' })
      vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(12)
      vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([roleOne])
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)
      vi.spyOn(CmsDbQuery, 'findByRelation').mockResolvedValueOnce([])

      const manager = new CmsRoleManager(databaseInstance)
        .setSearch('  editor  ')
        .setCreatedOrigin('  seed_admin  ')
        .setSystemStatus(CmsSystemStatus.active)
        .setPage(2, 10)

      expect(manager.getSearch()).toBe('editor')
      expect(manager.getCreatedOrigin()).toBe('seed_admin')
      expect(manager.getPage()).toBe(2)
      expect(manager.getWhereCondition()).toBeDefined()

      const response = await manager.toJSONList()
      expect(response).toEqual({
        items: [{
          ...roleOne,
          permissions: [],
          permissionsData: []
        }],
        meta: {
          limit: 10,
          offset: 10,
          page: 2,
          total: 12,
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
