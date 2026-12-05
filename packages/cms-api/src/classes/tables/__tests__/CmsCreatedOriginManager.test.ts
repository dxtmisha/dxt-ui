import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../../media/schema/createdOrigins'
import { CmsCreatedOriginItem } from '../CmsCreatedOriginItem'
import { CmsCreatedOriginManager } from '../CmsCreatedOriginManager'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

function makeCreatedOrigin(overrides: Partial<CmsCreatedOrigin> = {}): CmsCreatedOrigin {
  const now = new Date('2026-11-19T10:00:00.000Z')
  return {
    id: 1,
    code: 'admin',
    name: 'cms-created_origin-admin',
    description: 'cms-created_origin-admin_description',
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('CmsCreatedOriginManager', () => {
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
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValue(3)

    const defaultManager = new CmsCreatedOriginManager()
    expect(await defaultManager.getTotal()).toBe(3)
    expect(defaultGetSpy).toHaveBeenCalled()
    expect(countSpy).toHaveBeenCalledWith(defaultDb, createdOrigins, undefined, CMS_CREATED_ORIGIN_ERROR_GROUP)

    const customManager = new CmsCreatedOriginManager(dbInstance)
    expect(await customManager.getTotal()).toBe(3)
    expect(countSpy).toHaveBeenLastCalledWith(mockDb, createdOrigins, undefined, CMS_CREATED_ORIGIN_ERROR_GROUP)
  })

  it('queries paginated lists, counts totals, and checks hasMore using limit, offset, select, and systemStatus', async () => {
    const originOne = makeCreatedOrigin({ id: 1, code: 'system' })
    const selectFields = { id: createdOrigins.id, code: createdOrigins.code }
    const findSpy = vi.spyOn(CmsDbQuery, 'find')
      .mockResolvedValueOnce([originOne])
      .mockResolvedValueOnce([{ id: 2 }])
      .mockResolvedValueOnce([])
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(12)

    const manager = new CmsCreatedOriginManager(dbInstance)
      .setLimit(500)
      .setOffset(-5)
      .setSelect(selectFields)
      .setSystemStatus(CmsSystemStatus.active)
      .addWhereCondition(eq(createdOrigins.code, 'system'))

    expect(manager.getLimit()).toBe(200)
    expect(manager.getOffset()).toBe(0)
    expect(manager.getSelect()).toBe(selectFields)
    expect(manager.getSystemStatus()).toBe(CmsSystemStatus.active)
    expect(manager.getWhereCondition()).toBeDefined()

    const items = await manager.getList()
    expectTypeOf(items).toEqualTypeOf<CmsCreatedOriginItem[]>()
    expect(items).toHaveLength(1)
    expect(items[0]).toBeInstanceOf(CmsCreatedOriginItem)
    expect(items[0]?.getCode()).toBe('system')
    expect(findSpy).toHaveBeenNthCalledWith(
      1,
      mockDb,
      createdOrigins,
      expect.anything(),
      {
        select: selectFields,
        limit: 200,
        offset: 0
      },
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )

    expect(await manager.getTotal()).toBe(12)
    expect(countSpy).toHaveBeenCalledWith(
      mockDb,
      createdOrigins,
      expect.anything(),
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )

    expect(await manager.hasMore()).toBe(true)
    expect(findSpy).toHaveBeenNthCalledWith(
      2,
      mockDb,
      createdOrigins,
      expect.anything(),
      {
        select: { id: createdOrigins.id },
        limit: 1,
        offset: 200
      },
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )

    expect(await manager.hasMore()).toBe(false)
  })

  it('loads created origins by valid IDs and skips querying on empty/invalid IDs', async () => {
    const originOne = makeCreatedOrigin({ id: 1, code: 'system' })
    const originTwo = makeCreatedOrigin({ id: 2, code: 'api' })
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([originOne, originTwo])
    const manager = new CmsCreatedOriginManager(dbInstance)

    expect(await manager.getByIds([0, -2])).toEqual([])
    expect(findSpy).not.toHaveBeenCalled()

    const items = await manager.getByIds([1, 2, 1])
    expect(items).toHaveLength(2)
    expect(items[0]).toBeInstanceOf(CmsCreatedOriginItem)
    expect(items.map(item => item.getId())).toEqual([1, 2])
    expect(findSpy).toHaveBeenCalledWith(
      mockDb,
      createdOrigins,
      expect.anything(),
      { select: undefined },
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )

    // Wrapped items inherit the manager's injected CmsDbInstance
    const hasSpy = vi.spyOn(CmsDbQuery, 'has').mockResolvedValueOnce(true)
    expect(await items[0]?.existsInDatabase()).toBe(true)
    expect(hasSpy).toHaveBeenCalledWith(
      mockDb,
      createdOrigins,
      expect.anything(),
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )
  })

  it('isolates filter and pagination state across independent manager instances', () => {
    const first = new CmsCreatedOriginManager(dbInstance)
    const second = new CmsCreatedOriginManager(dbInstance)

    first.setLimit(5).setOffset(10).setSystemStatus(CmsSystemStatus.blocked)

    expect(second.getLimit()).toBe(20)
    expect(second.getOffset()).toBe(0)
    expect(second.getSystemStatus()).toBeUndefined()
    expect(second.getWhereCondition()).toBeUndefined()
  })

  it('supports search, page pagination, toJSONList(), and reset() on CmsCreatedOriginManager', async () => {
    const originOne = makeCreatedOrigin({ id: 1, code: 'api', name: 'API Import' })
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(1)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([originOne])

    const manager = new CmsCreatedOriginManager(dbInstance)
      .setSearch('  API  ')
      .setPage(2, 10)
      .setSystemStatus(CmsSystemStatus.active)

    expect(manager.getSearch()).toBe('API')
    expect(manager.getPage()).toBe(2)
    expect(manager.getLimit()).toBe(10)
    expect(manager.getOffset()).toBe(10)
    expect(manager.getWhereCondition()).toBeDefined()

    // Offset >= total short-circuits data query cleanly, so use total = 15 for page 2
    countSpy.mockReset().mockResolvedValueOnce(15)
    const response = await manager.toJSONList()
    expect(response).toEqual({
      items: [originOne],
      meta: {
        limit: 10,
        offset: 10,
        page: 2,
        total: 15,
        totalPages: 2,
        hasMore: false
      }
    })
    expect(findSpy).toHaveBeenCalledTimes(1)

    expect(manager.reset()).toBe(manager)
    expect(manager.getSearch()).toBeUndefined()
    expect(manager.getSystemStatus()).toBeUndefined()
    expect(manager.getLimit()).toBe(20)
    expect(manager.getOffset()).toBe(0)
    expect(manager.getPage()).toBe(1)
    expect(manager.getWhereCondition()).toBeUndefined()
  })
})
