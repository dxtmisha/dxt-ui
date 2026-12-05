import { eq } from 'drizzle-orm'
import { PgDialect, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsDbCreatedOriginAbstract } from '../CmsDbCreatedOriginAbstract'
import { CmsDbListCreatedOriginAbstract } from '../CmsDbListCreatedOriginAbstract'
import { CmsDbSystemStatusAbstract } from '../CmsDbSystemStatusAbstract'
import {
  type CmsDb,
  type CmsDbCreatedOriginData,
  type CmsDbItemData,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const originListTable = pgTable('test_origin_list_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdOrigin: text('created_origin').notNull().default('system'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

const tableWithoutOrigin = pgTable('test_no_origin_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

interface OriginListRecord extends CmsDbCreatedOriginData {
  name: string
}

interface NoOriginRecord extends CmsDbItemData {
  name: string
}

class TestCreatedOriginItem extends CmsDbCreatedOriginAbstract<typeof originListTable, OriginListRecord> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<OriginListRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(originListTable, data, databaseInstance)
  }
}

class TestCreatedOriginList extends CmsDbListCreatedOriginAbstract<
  typeof originListTable,
  OriginListRecord,
  TestCreatedOriginItem
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(databaseInstance?: CmsDbInstance) {
    super(originListTable, databaseInstance)
  }

  exposeCreatedOriginCondition() {
    return this.getCreatedOriginCondition()
  }

  protected override getSearchColumns() {
    return [originListTable.name]
  }

  protected wrapItem(record: OriginListRecord): TestCreatedOriginItem {
    return new TestCreatedOriginItem(record, this.databaseInstance)
  }
}

class TestNoOriginItem extends CmsDbSystemStatusAbstract<typeof tableWithoutOrigin, NoOriginRecord> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<NoOriginRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(tableWithoutOrigin, data, databaseInstance)
  }
}

class TestNoOriginList extends CmsDbListCreatedOriginAbstract<
  typeof tableWithoutOrigin,
  NoOriginRecord,
  TestNoOriginItem & CmsDbCreatedOriginAbstract<typeof tableWithoutOrigin, CmsDbCreatedOriginData>
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(databaseInstance?: CmsDbInstance) {
    super(tableWithoutOrigin, databaseInstance)
  }

  exposeCreatedOriginCondition() {
    return this.getCreatedOriginCondition()
  }

  protected wrapItem(record: NoOriginRecord) {
    return new TestNoOriginItem(record, this.databaseInstance) as TestNoOriginItem
      & CmsDbCreatedOriginAbstract<typeof tableWithoutOrigin, CmsDbCreatedOriginData>
  }
}

function makeRecord(overrides: Partial<OriginListRecord> = {}): OriginListRecord {
  const now = new Date('2026-06-15T08:30:00.000Z')
  return {
    id: 1,
    name: 'Permission A',
    systemStatus: CmsSystemStatus.active,
    createdOrigin: 'seed-admin',
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('CmsDbListCreatedOriginAbstract', () => {
  const dialect = new PgDialect()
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

  describe('Standard functional requirements (CreatedOrigin filter & query integration)', () => {
    it('initializes unfiltered, normalizes createdOrigin via CmsVerification.normalizeCode(), and builds WHERE predicates', async () => {
      const record = makeRecord({ id: 7, createdOrigin: 'seed-admin' })
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([record])
        .mockResolvedValueOnce([record])
      const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(1)
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(undefined)

      const list = new TestCreatedOriginList(dbInstance)

      expect(list.getCreatedOrigin()).toBeUndefined()
      expect(list.exposeCreatedOriginCondition()).toBeUndefined()
      expect(list.getWhereCondition()).toBeUndefined()

      expect(list.setCreatedOrigin('  seed-admin  ')).toBe(list)
      expect(list.getCreatedOrigin()).toBe('seed-admin')

      const condition = list.exposeCreatedOriginCondition()
      expect(condition).toBeDefined()
      if (!condition) {
        throw new Error('Expected createdOrigin SQL predicate')
      }

      const compiled = dialect.sqlToQuery(condition)
      expect(compiled.params).toEqual(['seed-admin'])

      const items = await list.getList()
      expectTypeOf(items).toEqualTypeOf<TestCreatedOriginItem[]>()
      expect(items).toHaveLength(1)
      expect(items[0]).toBeInstanceOf(TestCreatedOriginItem)
      expect(items[0]?.getCreatedOrigin()).toBe('seed-admin')
      expect(findSpy).toHaveBeenCalledWith(
        mockDb,
        originListTable,
        expect.anything(),
        { select: undefined, limit: 20, offset: 0 },
        CMS_PERMISSION_ERROR_GROUP
      )

      const response = await list.toJSONList()
      expect(response.items).toHaveLength(1)
      expect(response.meta.total).toBe(1)
      expect(countSpy).toHaveBeenCalledTimes(1)
    })

    it('composes base whereConditions, search, systemStatus, and createdOrigin independently', () => {
      const baseCond = eq(originListTable.name, 'Permission A')
      const list = new TestCreatedOriginList(dbInstance)
        .setWhereCondition(baseCond)
        .setSearch('Permission')
        .setSystemStatus(CmsSystemStatus.active)
        .setCreatedOrigin('migration')

      const combinedWhere = list.getWhereCondition()
      expect(combinedWhere).toBeDefined()
      expect(combinedWhere).not.toBe(baseCond)

      const compiled = dialect.sqlToQuery(combinedWhere!)
      expect(compiled.params).toEqual(['Permission A', '%Permission%', 'active', 'migration'])

      list.setCreatedOrigin(undefined)
      expect(list.getCreatedOrigin()).toBeUndefined()
      expect(list.getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(list.getSearch()).toBe('Permission')
      expect(list.getWhereCondition()).toBeDefined()
    })
  })

  describe('Validation, missing column guard, reset, and instance isolation', () => {
    it('clears createdOrigin on empty, whitespace-containing, or non-string inputs and guards tables without createdOrigin', () => {
      const list = new TestCreatedOriginList(dbInstance)
      const invalidValues: unknown[] = ['', '   ', 'seed admin', undefined, null, 123]

      for (const invalidValue of invalidValues) {
        list.setCreatedOrigin('seed')
        list.setCreatedOrigin(invalidValue as string | undefined)
        expect(list.getCreatedOrigin()).toBeUndefined()
        expect(list.exposeCreatedOriginCondition()).toBeUndefined()
      }

      const noOriginList = new TestNoOriginList(dbInstance).setCreatedOrigin('seed')
      expect(noOriginList.getCreatedOrigin()).toBe('seed')
      expect(noOriginList.exposeCreatedOriginCondition()).toBeUndefined()
    })

    it('reset() clears createdOrigin alongside inherited filters and pagination', () => {
      const list = new TestCreatedOriginList(dbInstance)
        .setPage(2, 15)
        .setSearch('admin')
        .setSystemStatus(CmsSystemStatus.blocked)
        .setCreatedOrigin('migration')
        .setWhereCondition(eq(originListTable.name, 'Admin'))

      expect(list.reset()).toBe(list)
      expect(list.getCreatedOrigin()).toBeUndefined()
      expect(list.getSystemStatus()).toBeUndefined()
      expect(list.getSearch()).toBeUndefined()
      expect(list.getWhereCondition()).toBeUndefined()
      expect(list.getLimit()).toBe(20)
      expect(list.getOffset()).toBe(0)
      expect(list.getPage()).toBe(1)
    })

    it('isolates createdOrigin state across independent instances', () => {
      const first = new TestCreatedOriginList(dbInstance)
      const second = new TestCreatedOriginList(dbInstance)

      first.setCreatedOrigin('system')
      expect(first.getCreatedOrigin()).toBe('system')
      expect(second.getCreatedOrigin()).toBeUndefined()
      expect(second.getWhereCondition()).toBeUndefined()
    })
  })
})
