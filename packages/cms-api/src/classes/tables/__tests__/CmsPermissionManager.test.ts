import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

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

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)

    mockDb = {} as CmsDb
    dbInstance = new CmsDbInstance()
    vi.spyOn(dbInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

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

  it('loads permissions by valid IDs, serializes with createdOriginData, and skips querying on empty/invalid IDs', async () => {
    const permOne = makePermission({ id: 1, code: 'users:read', createdOrigin: 'admin' })
    const permTwo = makePermission({ id: 2, code: 'users:create', createdOrigin: null })
    const adminOrigin = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin Panel' })
    const findSpy = vi.spyOn(CmsDbQuery, 'find')
      .mockResolvedValueOnce([permOne, permTwo])
      .mockResolvedValueOnce([permOne, permTwo])
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(adminOrigin)
    const manager = new CmsPermissionManager(dbInstance)

    expect(await manager.getByIds([0, -2])).toEqual([])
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

    // toJSONByIds preserves CmsDbCreatedOriginJson type and includes createdOriginData
    const json = await manager.toJSONByIds([1, 2])
    expectTypeOf(json).toEqualTypeOf<CmsDbCreatedOriginJson<CmsPermission>[]>()
    expect(json).toEqual([
      {
        ...permOne,
        createdOriginData: adminOrigin
      },
      permTwo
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
})
