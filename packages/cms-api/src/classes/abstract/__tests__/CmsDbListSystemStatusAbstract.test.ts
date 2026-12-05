import { eq } from 'drizzle-orm'
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsDbListSystemStatusAbstract } from '../CmsDbListSystemStatusAbstract'
import { CmsDbSystemStatusAbstract } from '../CmsDbSystemStatusAbstract'
import {
  type CmsDb,
  type CmsDbItemData,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const statusListTable = pgTable('test_status_list_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

interface StatusListRecord extends CmsDbItemData {
  name: string
}

class TestStatusListItem extends CmsDbSystemStatusAbstract<typeof statusListTable, StatusListRecord> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<StatusListRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(statusListTable, data, databaseInstance)
  }
}

class TestStatusList extends CmsDbListSystemStatusAbstract<
  typeof statusListTable,
  StatusListRecord,
  TestStatusListItem
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(databaseInstance?: CmsDbInstance) {
    super(statusListTable, databaseInstance)
  }

  exposeIsSystemStatus(value: unknown): value is CmsSystemStatus {
    return this.isSystemStatus(value)
  }

  exposeSystemStatusCondition() {
    return this.getSystemStatusCondition()
  }

  protected wrapItem(record: StatusListRecord): TestStatusListItem {
    return new TestStatusListItem(record, this.databaseInstance)
  }
}

function makeRecord(overrides: Partial<StatusListRecord> = {}): StatusListRecord {
  const now = new Date('2026-06-15T08:30:00.000Z')
  return {
    id: 1,
    name: 'Permission A',
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('CmsDbListSystemStatusAbstract', () => {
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

  describe('Standard functional requirements (Status filter, WHERE composition & queries)', () => {
    it('initializes unfiltered, sets all valid CmsSystemStatus values, and builds WHERE predicates', () => {
      const list = new TestStatusList(dbInstance)

      expect(list.getSystemStatus()).toBeUndefined()
      expect(list.exposeSystemStatusCondition()).toBeUndefined()
      expect(list.getWhereCondition()).toBeUndefined()

      for (const status of Object.values(CmsSystemStatus)) {
        expect(list.setSystemStatus(status)).toBe(list)
        expect(list.getSystemStatus()).toBe(status)
        expect(list.exposeSystemStatusCondition()).toBeDefined()
        expect(list.getWhereCondition()).toBeDefined()
      }

      list.setSystemStatus(undefined)
      expect(list.getSystemStatus()).toBeUndefined()
      expect(list.getWhereCondition()).toBeUndefined()
    })

    it('composes base whereConditions with systemStatus independently and applies to getList(), getTotal(), and hasMore()', async () => {
      const record = makeRecord({ id: 5, systemStatus: CmsSystemStatus.blocked })
      const findSpy = vi.spyOn(CmsDbQuery, 'find')
        .mockResolvedValueOnce([record])
        .mockResolvedValueOnce([{ id: 6 }])
      const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(4)

      const baseCond = eq(statusListTable.name, 'Permission A')
      const list = new TestStatusList(dbInstance)
        .setWhereCondition(baseCond)
        .setSystemStatus(CmsSystemStatus.blocked)

      const combinedWhere = list.getWhereCondition()
      expect(combinedWhere).toBeDefined()
      expect(combinedWhere).not.toBe(baseCond)

      const items = await list.getList()
      expectTypeOf(items).toEqualTypeOf<TestStatusListItem[]>()
      expect(items).toHaveLength(1)
      expect(items[0]).toBeInstanceOf(TestStatusListItem)
      expect(items[0]?.getSystemStatus()).toBe(CmsSystemStatus.blocked)
      expect(findSpy).toHaveBeenNthCalledWith(
        1,
        mockDb,
        statusListTable,
        expect.anything(),
        { select: undefined, limit: 20, offset: 0 },
        CMS_PERMISSION_ERROR_GROUP
      )

      expect(await list.getTotal()).toBe(4)
      expect(countSpy).toHaveBeenCalledWith(
        mockDb,
        statusListTable,
        expect.anything(),
        CMS_PERMISSION_ERROR_GROUP
      )

      expect(await list.hasMore()).toBe(true)

      // Clearing base whereConditions preserves active systemStatus filter
      list.setWhereCondition(undefined)
      expect(list.getSystemStatus()).toBe(CmsSystemStatus.blocked)
      expect(list.getWhereCondition()).toBeDefined()

      // Clearing systemStatus while base condition is set returns exact base condition
      list.setWhereCondition(baseCond).setSystemStatus(undefined)
      expect(list.getWhereCondition()).toBe(baseCond)
    })
  })

  describe('Validation, boundary values, and instance isolation', () => {
    it('validates enum values in isSystemStatus() and resets systemStatus on invalid inputs', () => {
      const list = new TestStatusList(dbInstance)

      for (const status of Object.values(CmsSystemStatus)) {
        expect(list.exposeIsSystemStatus(status)).toBe(true)
      }

      const invalidValues: unknown[] = ['', 'ACTIVE', 'archived', 0, false, null, undefined, {}]
      for (const invalidValue of invalidValues) {
        expect(list.exposeIsSystemStatus(invalidValue)).toBe(false)

        list.setSystemStatus(CmsSystemStatus.active)
        list.setSystemStatus(invalidValue as CmsSystemStatus)
        expect(list.getSystemStatus()).toBeUndefined()
        expect(list.getWhereCondition()).toBeUndefined()
      }
    })

    it('isolates systemStatus filter state across independent instances', () => {
      const first = new TestStatusList(dbInstance)
      const second = new TestStatusList(dbInstance)

      first.setSystemStatus(CmsSystemStatus.deleted)
      expect(first.getSystemStatus()).toBe(CmsSystemStatus.deleted)
      expect(second.getSystemStatus()).toBeUndefined()
      expect(second.getWhereCondition()).toBeUndefined()
    })

    it('reset() clears systemStatus together with inherited query state', () => {
      const list = new TestStatusList(dbInstance)
        .setLimit(10)
        .setOffset(20)
        .setSearch('permission')
        .setWhereCondition(eq(statusListTable.name, 'Permission A'))
        .setSystemStatus(CmsSystemStatus.blocked)

      expect(list.reset()).toBe(list)
      expect(list.getSystemStatus()).toBeUndefined()
      expect(list.getSearch()).toBeUndefined()
      expect(list.getLimit()).toBe(20)
      expect(list.getOffset()).toBe(0)
      expect(list.getWhereCondition()).toBeUndefined()
    })
  })
})
