import { asc, desc, eq } from 'drizzle-orm'
import { pgTable, serial, text } from 'drizzle-orm/pg-core'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsDbItemAbstract } from '../CmsDbItemAbstract'
import { CmsDbListAbstract } from '../CmsDbListAbstract'
import type {
  CmsDb,
  CmsDbIdData,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const listTestTable = pgTable('test_list_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull()
})

interface ListTestRecord extends CmsDbIdData {
  name: string
  systemStatus: CmsSystemStatus
}

class TestListItem extends CmsDbItemAbstract<typeof listTestTable, ListTestRecord> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<ListTestRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(listTestTable, data, databaseInstance)
  }

  getName(): string | undefined {
    return this.data?.name
  }
}

class TestList extends CmsDbListAbstract<
  typeof listTestTable,
  ListTestRecord,
  TestListItem
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(databaseInstance?: CmsDbInstance) {
    super(listTestTable, databaseInstance)
  }

  protected wrapItem(record: ListTestRecord): TestListItem {
    return new TestListItem(record, this.databaseInstance)
  }
}

function makeRecord(overrides: Partial<ListTestRecord> = {}): ListTestRecord {
  return {
    id: 1,
    name: 'Item A',
    systemStatus: 'active' as CmsSystemStatus,
    ...overrides
  }
}

describe('CmsDbListAbstract', () => {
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

  describe('Standard functional requirements (Defaults, chaining, queries)', () => {
    it('initializes with default pagination/filter values and chains setters cleanly', () => {
      const list = new TestList(dbInstance)

      expect(list.getLimit()).toBe(20)
      expect(list.getOffset()).toBe(0)
      expect(list.getOrderBy()).toBeUndefined()
      expect(list.getSelect()).toBeUndefined()
      expect(list.getWhereCondition()).toBeUndefined()

      const selectMap = { id: listTestTable.id, name: listTestTable.name }
      const condOne = eq(listTestTable.name, 'Alpha')
      const condTwo = eq(listTestTable.id, 1)
      const orderOne = desc(listTestTable.name)
      const orderTwo = asc(listTestTable.id)

      expect(list.setLimit(50)).toBe(list)
      expect(list.setOffset(10)).toBe(list)
      expect(list.setOrderBy(orderOne)).toBe(list)
      expect(list.addOrderBy(orderTwo)).toBe(list)
      expect(list.setSelect(selectMap)).toBe(list)
      expect(list.setWhereCondition(condOne)).toBe(list)
      expect(list.addWhereCondition(condTwo)).toBe(list)

      expect(list.getLimit()).toBe(50)
      expect(list.getOffset()).toBe(10)
      expect(list.getOrderBy()).toEqual([orderOne, orderTwo])
      expect(list.getSelect()).toBe(selectMap)
      expect(list.getWhereCondition()).toBeDefined()
    })

    it('forwards active orderBy to CmsDbQuery.find in getList(), hasMore(), and getByIds()', async () => {
      const records = [makeRecord({ id: 2, name: 'Second' }), makeRecord({ id: 1, name: 'First' })]
      const orderOne = desc(listTestTable.name)
      const orderTwo = asc(listTestTable.id)
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce(records)
        .mockResolvedValueOnce([{ id: 3 }])
        .mockResolvedValueOnce(records)

      const list = new TestList(dbInstance)
        .setLimit(2)
        .setOffset(0)
        .setOrderBy([orderOne, orderTwo])

      await list.getList()
      expect(findSpy).toHaveBeenNthCalledWith(
        1,
        mockDb,
        listTestTable,
        undefined,
        {
          select: undefined,
          orderBy: [orderOne, orderTwo],
          limit: 2,
          offset: 0
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      expect(await list.hasMore()).toBe(true)
      expect(findSpy).toHaveBeenNthCalledWith(
        2,
        mockDb,
        listTestTable,
        undefined,
        {
          select: { id: listTestTable.id },
          orderBy: [orderOne, orderTwo],
          limit: 1,
          offset: 2
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      await list.getByIds([2, 1])
      expect(findSpy).toHaveBeenNthCalledWith(
        3,
        mockDb,
        listTestTable,
        expect.anything(),
        {
          select: undefined,
          orderBy: [orderOne, orderTwo]
        },
        CMS_PERMISSION_ERROR_GROUP
      )
    })

    it('queries paginated lists via getList(), counts via getTotal(), and probes next row via hasMore()', async () => {
      const records = [makeRecord({ id: 1, name: 'First' }), makeRecord({ id: 2, name: 'Second' })]
      const selectMap = { id: listTestTable.id, name: listTestTable.name }
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce(records)
        .mockResolvedValueOnce([{ id: 3 }])
        .mockResolvedValueOnce([])
      const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(15)

      const list = new TestList(dbInstance)
        .setLimit(2)
        .setOffset(4)
        .setSelect(selectMap)
        .setWhereCondition(eq(listTestTable.name, 'First'))

      const items = await list.getList()
      expectTypeOf(items).toEqualTypeOf<TestListItem[]>()
      expect(items).toHaveLength(2)
      expect(items[0]).toBeInstanceOf(TestListItem)
      expect(items[0]?.getName()).toBe('First')
      expect(findSpy).toHaveBeenNthCalledWith(
        1,
        mockDb,
        listTestTable,
        list.getWhereCondition(),
        {
          select: selectMap,
          limit: 2,
          offset: 4
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      expect(await list.getTotal()).toBe(15)
      expect(countSpy).toHaveBeenCalledWith(
        mockDb,
        listTestTable,
        list.getWhereCondition(),
        CMS_PERMISSION_ERROR_GROUP
      )

      expect(await list.hasMore()).toBe(true)
      expect(findSpy).toHaveBeenNthCalledWith(
        2,
        mockDb,
        listTestTable,
        list.getWhereCondition(),
        {
          select: { id: listTestTable.id },
          limit: 1,
          offset: 6
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      expect(await list.hasMore()).toBe(false)
    })

    it('loads items by deduplicated positive IDs via getByIds() and respects select projection', async () => {
      const selectMap = { id: listTestTable.id, name: listTestTable.name }
      const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([
        makeRecord({ id: 5, name: 'Five' }),
        makeRecord({ id: 8, name: 'Eight' })
      ])
      const list = new TestList(dbInstance).setSelect(selectMap)

      const items = await list.getByIds([5, 8, 5, 0, -1, Number.NaN])
      expect(items.map(item => item.getId())).toEqual([5, 8])
      expect(findSpy).toHaveBeenCalledWith(
        mockDb,
        listTestTable,
        expect.anything(),
        { select: selectMap },
        CMS_PERMISSION_ERROR_GROUP
      )
    })

    it('serializes getList() and getByIds() results via toJSON/toJSONByIds and toJSONString/toJSONStringByIds', async () => {
      const records = [makeRecord({ id: 1, name: 'First' }), makeRecord({ id: 2, name: 'Second' })]
      vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce(records)
        .mockResolvedValueOnce(records)
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce(records)
        .mockResolvedValueOnce(records)

      const list = new TestList(dbInstance)

      const json = await list.toJSON()
      expectTypeOf(json).toEqualTypeOf<ListTestRecord[]>()
      expect(json).toEqual(records)
      expect(json[0]).not.toBe(records[0])

      expect(await list.toJSONString()).toBe(JSON.stringify(records))
      expect(await list.toJSON()).toEqual([])
      expect(await list.toJSONString()).toBe('[]')

      const byIdsJson = await list.toJSONByIds([1, 2, 1])
      expectTypeOf(byIdsJson).toEqualTypeOf<ListTestRecord[]>()
      expect(byIdsJson).toEqual(records)
      expect(byIdsJson[0]).not.toBe(records[0])

      expect(await list.toJSONStringByIds([1, 2])).toBe(JSON.stringify(records))
    })

    it('omits items with undefined snapshots and preserves Unicode values and custom wrapItems() hydration during JSON serialization', async () => {
      class CustomHydratedList extends TestList {
        protected override async wrapItems(rows: readonly ListTestRecord[]): Promise<TestListItem[]> {
          return [
            ...rows.map(row => this.wrapItem({
              ...row,
              name: `${row.name} (hydrated)`
            })),
            new TestListItem(undefined, this.databaseInstance)
          ]
        }
      }

      const unicodeRecord = makeRecord({ id: 7, name: 'Привет / Tiếng Việt / 你好 🚀' })
      const selectMap = { id: listTestTable.id, name: listTestTable.name }
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([unicodeRecord])
        .mockResolvedValueOnce([unicodeRecord])

      const readonlyIds = [7, 7] as const
      const list = new CustomHydratedList(dbInstance).setSelect(selectMap)

      const fromList = await list.toJSON()
      const fromByIds = await list.toJSONByIds(readonlyIds)

      expect(fromList).toEqual([{ ...unicodeRecord, name: 'Привет / Tiếng Việt / 你好 🚀 (hydrated)' }])
      expect(fromByIds).toEqual([{ ...unicodeRecord, name: 'Привет / Tiếng Việt / 你好 🚀 (hydrated)' }])
      expect(readonlyIds).toEqual([7, 7])
      expect(findSpy).toHaveBeenNthCalledWith(
        2,
        mockDb,
        listTestTable,
        expect.anything(),
        { select: selectMap },
        CMS_PERMISSION_ERROR_GROUP
      )
    })

    it('propagates query failures from CmsDbQuery across list, lookup, count, and serialization methods', async () => {
      vi.spyOn(CmsDbQuery, 'find').mockRejectedValue(new Error('Query failed'))
      vi.spyOn(CmsDbQuery, 'count').mockRejectedValue(new Error('Count failed'))

      const list = new TestList(dbInstance)

      await expect(list.getList()).rejects.toThrow('Query failed')
      await expect(list.getByIds([1])).rejects.toThrow('Query failed')
      await expect(list.hasMore()).rejects.toThrow('Query failed')
      await expect(list.toJSON()).rejects.toThrow('Query failed')
      await expect(list.toJSONByIds([1])).rejects.toThrow('Query failed')
      await expect(list.toJSONString()).rejects.toThrow('Query failed')
      await expect(list.toJSONStringByIds([1])).rejects.toThrow('Query failed')
      await expect(list.getTotal()).rejects.toThrow('Count failed')
    })
  })

  describe('Boundary values, immutability, and instance isolation', () => {
    it('clamps boundary limit/offset values and skips DB query on empty or invalid getByIds()', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
      const list = new TestList(unconfiguredDb)

      list.setLimit(0)
      expect(list.getLimit()).toBe(1)
      list.setLimit(-10)
      expect(list.getLimit()).toBe(1)
      list.setLimit(999)
      expect(list.getLimit()).toBe(200)
      list.setLimit(Number.NaN)
      expect(list.getLimit()).toBe(20)
      list.setLimit(undefined)
      expect(list.getLimit()).toBe(20)

      list.setOffset(-5)
      expect(list.getOffset()).toBe(0)
      list.setOffset(Number.POSITIVE_INFINITY)
      expect(list.getOffset()).toBe(0)
      list.setOffset(12.9)
      expect(list.getOffset()).toBe(12)
      list.setOffset(undefined)
      expect(list.getOffset()).toBe(0)

      expect(await list.getByIds()).toEqual([])
      expect(await list.getByIds([])).toEqual([])
      expect(await list.getByIds([0, -3, 1.5, Number.NaN])).toEqual([])
      expect(await list.toJSONByIds()).toEqual([])
      expect(await list.toJSONByIds([0, -3])).toEqual([])
      expect(await list.toJSONStringByIds()).toBe('[]')
      expect(await list.toJSONStringByIds([])).toBe('[]')
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(findSpy).not.toHaveBeenCalled()
    })

    it('handles undefined/array where and orderBy conditions without mutating caller arrays and resets state', () => {
      const condOne = eq(listTestTable.id, 1)
      const condTwo = eq(listTestTable.name, 'Two')
      const orderOne = desc(listTestTable.name)
      const orderTwo = asc(listTestTable.id)
      const frozenConditions = Object.freeze([condOne, undefined])
      const frozenOrderBy = Object.freeze([orderOne, undefined])
      const list = new TestList(dbInstance)

      list.setWhereCondition(frozenConditions)
      list.addWhereCondition(undefined)
      list.addWhereCondition(condTwo)

      expect(frozenConditions).toHaveLength(2)
      expect(list.getWhereCondition()).toBeDefined()

      list.setOrderBy(frozenOrderBy)
      list.addOrderBy(undefined)
      list.addOrderBy(orderTwo)

      expect(frozenOrderBy).toHaveLength(2)
      const resolvedOrderBy = list.getOrderBy()
      expect(resolvedOrderBy).toEqual([orderOne, orderTwo])

      // Mutating the array returned by getOrderBy() does not affect internal state
      ;(resolvedOrderBy as unknown[]).push(condOne)
      expect(list.getOrderBy()).toEqual([orderOne, orderTwo])

      list.setOrderBy([undefined])
      expect(list.getOrderBy()).toBeUndefined()

      list.setOrderBy(orderOne)
      expect(list.getOrderBy()).toEqual([orderOne])

      list.setOrderBy(undefined)
      expect(list.getOrderBy()).toBeUndefined()

      list.setWhereCondition([undefined])
      expect(list.getWhereCondition()).toBeUndefined()

      list.setWhereCondition(condOne)
      expect(list.getWhereCondition()).toBe(condOne)

      list.setWhereCondition(undefined)
      expect(list.getWhereCondition()).toBeUndefined()

      list.setSelect({ id: listTestTable.id })
      expect(list.getSelect()).toBeDefined()
      list.setSelect(undefined)
      expect(list.getSelect()).toBeUndefined()
    })

    it('isolates pagination, select, orderBy, and filter state across independent instances', () => {
      const first = new TestList(dbInstance)
      const second = new TestList(dbInstance)

      first
        .setLimit(10)
        .setOffset(30)
        .setOrderBy(desc(listTestTable.id))
        .setSelect({ id: listTestTable.id })
        .addWhereCondition(eq(listTestTable.id, 1))

      expect(second.getLimit()).toBe(20)
      expect(second.getOffset()).toBe(0)
      expect(second.getOrderBy()).toBeUndefined()
      expect(second.getSelect()).toBeUndefined()
      expect(second.getWhereCondition()).toBeUndefined()
    })

    it('defaults to useCmsDb().cmsDbInstance when databaseInstance is omitted', async () => {
      const defaultDb = {} as CmsDb
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
      const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([makeRecord({ id: 3 })])

      const list = new TestList()
      const json = await list.toJSONByIds([3])

      expect(defaultGetSpy).toHaveBeenCalledTimes(1)
      expect(findSpy).toHaveBeenCalledWith(
        defaultDb,
        listTestTable,
        expect.anything(),
        { select: undefined },
        CMS_PERMISSION_ERROR_GROUP
      )
      expect(json).toEqual([makeRecord({ id: 3 })])
    })

    it('builds unified toJSONList() envelopes, skips data query when offset >= total, and resets full query state', async () => {
      const record = makeRecord({ id: 12, name: 'Paged Item' })
      const countSpy = vi.spyOn(CmsDbQuery, 'count')
        .mockResolvedValueOnce(25)
        .mockResolvedValueOnce(0)
        .mockResolvedValueOnce(10)
      const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([record])

      const list = new TestList(dbInstance).setPage(2, 10)
      const pageResponse = await list.toJSONList()
      expect(pageResponse).toEqual({
        items: [record],
        meta: {
          limit: 10,
          offset: 10,
          page: 2,
          total: 25,
          totalPages: 3,
          hasMore: true
        }
      })
      expect(countSpy).toHaveBeenCalledTimes(1)
      expect(findSpy).toHaveBeenCalledTimes(1)

      const emptyResponse = await list.toJSONList()
      expect(emptyResponse).toEqual({
        items: [],
        meta: {
          limit: 10,
          offset: 10,
          page: 2,
          total: 0,
          totalPages: 0,
          hasMore: false
        }
      })

      list.setPage(2, 10)
      const beyondResponse = await list.toJSONList()
      expect(beyondResponse).toEqual({
        items: [],
        meta: {
          limit: 10,
          offset: 10,
          page: 2,
          total: 10,
          totalPages: 1,
          hasMore: false
        }
      })
      // find() was still called only once because empty/beyond-total queries short-circuit
      expect(findSpy).toHaveBeenCalledTimes(1)

      list
        .setSelect({ id: listTestTable.id })
        .setOrderBy(desc(listTestTable.id))
        .setWhereCondition(eq(listTestTable.id, 1))
        .setSearch('Paged')

      expect(list.reset()).toBe(list)
      expect(list.getSelect()).toBeUndefined()
      expect(list.getLimit()).toBe(20)
      expect(list.getOffset()).toBe(0)
      expect(list.getPage()).toBe(1)
      expect(list.getOrderBy()).toBeUndefined()
      expect(list.getWhereCondition()).toBeUndefined()
      expect(list.getSearch()).toBeUndefined()
    })
  })
})
