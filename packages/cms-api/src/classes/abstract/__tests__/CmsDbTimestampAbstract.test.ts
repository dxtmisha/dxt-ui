import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsDbTimestampAbstract } from '../CmsDbTimestampAbstract'
import {
  type CmsDb,
  type CmsDbTimestampData,
  type CmsDbUpdateValidator,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const fullTimestampTable = pgTable('test_timestamp_full', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

const createdOnlyTable = pgTable('test_timestamp_created_only', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow()
})

const updatedOnlyTable = pgTable('test_timestamp_updated_only', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

const noTimestampTable = pgTable('test_timestamp_none', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)
})

interface FullTimestampRecord extends CmsDbTimestampData {
  name: string
  systemStatus: CmsSystemStatus
}

interface FullTimestampFilled {
  getName(): string
}

class TestFullTimestampItem extends CmsDbTimestampAbstract<
  typeof fullTimestampTable,
  FullTimestampRecord,
  FullTimestampFilled
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<FullTimestampRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(fullTimestampTable, data, databaseInstance)
  }

  getName(): string | undefined {
    return this.data?.name
  }

  exposeCreatedAtValue(date?: Date): Partial<typeof fullTimestampTable.$inferInsert> {
    return this.getCreatedAtValue(date)
  }

  exposeUpdatedAtValue(date?: Date): Partial<typeof fullTimestampTable.$inferInsert> {
    return this.getUpdatedAtValue(date)
  }

  exposeForbiddenColumns(): readonly string[] {
    return this.getForbiddenColumns()
  }

  protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getUpdateValidators(),
      name: value => (value === 'REJECT' ? undefined : value)
    }
  }
}

class TestCreatedOnlyItem extends CmsDbTimestampAbstract<
  typeof createdOnlyTable,
  FullTimestampRecord
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<FullTimestampRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(createdOnlyTable, data, databaseInstance)
  }
}

class TestUpdatedOnlyItem extends CmsDbTimestampAbstract<
  typeof updatedOnlyTable,
  FullTimestampRecord
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<FullTimestampRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(updatedOnlyTable, data, databaseInstance)
  }
}

class TestNoTimestampItem extends CmsDbTimestampAbstract<
  typeof noTimestampTable,
  FullTimestampRecord
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<FullTimestampRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(noTimestampTable, data, databaseInstance)
  }
}

function makeRecord(overrides: Partial<FullTimestampRecord> = {}): FullTimestampRecord {
  return {
    id: 10,
    name: 'Initial',
    systemStatus: CmsSystemStatus.active,
    createdAt: new Date('2026-01-01T10:00:00.000Z'),
    updatedAt: new Date('2026-01-02T12:00:00.000Z'),
    ...overrides
  }
}

describe('CmsDbTimestampAbstract', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-06-15T08:30:00.000Z'))

    mockDb = {} as CmsDb
    dbInstance = new CmsDbInstance()
    vi.spyOn(dbInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    vi.useRealTimers()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Getters, type narrowing & timestamp population)', () => {
    it('returns createdAt/updatedAt getters and narrows them to Date via hasId()', () => {
      const emptyItem = new TestFullTimestampItem(undefined, dbInstance)
      expect(emptyItem.getCreatedAt()).toBeUndefined()
      expect(emptyItem.getUpdatedAt()).toBeUndefined()

      const record = makeRecord()
      const filledItem = new TestFullTimestampItem(record, dbInstance)
      expect(filledItem.getCreatedAt()).toEqual(record.createdAt)
      expect(filledItem.getUpdatedAt()).toEqual(record.updatedAt)

      if (filledItem.hasId()) {
        expectTypeOf(filledItem.getCreatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(filledItem.getUpdatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(filledItem.getName()).toEqualTypeOf<string>()
      }
    })

    it('forbids manual createdAt and updatedAt mutations in setData(), create, and update payloads', () => {
      const spoofDate = new Date('2000-01-01T00:00:00.000Z')
      const item = new TestFullTimestampItem(undefined, dbInstance)

      expect(item.exposeForbiddenColumns()).toEqual(['id', 'createdAt', 'updatedAt'])
      item.setData({
        id: 99,
        name: 'Created',
        createdAt: spoofDate,
        updatedAt: spoofDate
      })

      expect(item.getData()).toStrictEqual({ name: 'Created' })

      const createPayload = item.buildCreateValues({
        id: 99,
        name: 'Created',
        createdAt: spoofDate,
        updatedAt: spoofDate
      })

      expect(createPayload).toStrictEqual({
        name: 'Created',
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      expect(createPayload.createdAt?.getTime()).toBe(createPayload.updatedAt?.getTime())

      const existing = new TestFullTimestampItem(makeRecord(), dbInstance)
      expect(existing.exposeForbiddenColumns()).toEqual(['id', 'createdAt', 'updatedAt'])

      const updatePayload = existing.buildUpdateValues({
        name: 'Updated',
        createdAt: spoofDate,
        updatedAt: spoofDate
      })
      expect(updatePayload).toStrictEqual({
        name: 'Updated',
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      expect('createdAt' in updatePayload).toBe(false)
    })

    it('populates matching timestamps during create() and refreshes updatedAt during update()', async () => {
      const createdRecord = makeRecord({
        id: 5,
        name: 'New Item',
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(
        makeRecord({
          id: 5,
          name: 'Updated Item',
          createdAt: createdRecord.createdAt,
          updatedAt: new Date('2026-06-15T09:00:00.000Z')
        })
      )

      const item = new TestFullTimestampItem(undefined, dbInstance)
      item.setData({ name: 'New Item' })
      await item.create()

      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        fullTimestampTable,
        {
          name: 'New Item',
          createdAt: new Date('2026-06-15T08:30:00.000Z'),
          updatedAt: new Date('2026-06-15T08:30:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      vi.setSystemTime(new Date('2026-06-15T09:00:00.000Z'))
      item.setData({ name: 'Updated Item' })
      await item.update()

      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        fullTimestampTable,
        expect.anything(),
        {
          name: 'Updated Item',
          updatedAt: new Date('2026-06-15T09:00:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )
    })
  })

  describe('Boundary values, optional schema columns, and empty/rejected update payloads', () => {
    it('supports explicit custom Date overrides in getCreatedAtValue() and getUpdatedAtValue()', () => {
      const customDate = new Date('2025-12-31T23:59:59.000Z')
      const item = new TestFullTimestampItem(undefined, dbInstance)

      expect(item.exposeCreatedAtValue(customDate)).toStrictEqual({ createdAt: customDate })
      expect(item.exposeUpdatedAtValue(customDate)).toStrictEqual({ updatedAt: customDate })
      expect(item.exposeCreatedAtValue()).toStrictEqual({ createdAt: new Date('2026-06-15T08:30:00.000Z') })
      expect(item.exposeUpdatedAtValue()).toStrictEqual({ updatedAt: new Date('2026-06-15T08:30:00.000Z') })
    })

    it('only populates timestamp columns actually defined on the bound table schema', () => {
      const createdOnly = new TestCreatedOnlyItem(undefined, dbInstance)
      expect(createdOnly.buildCreateValues({ name: 'A' })).toStrictEqual({
        name: 'A',
        createdAt: new Date('2026-06-15T08:30:00.000Z')
      })
      expect(createdOnly.buildUpdateValues({ name: 'B' })).toStrictEqual({ name: 'B' })

      const updatedOnly = new TestUpdatedOnlyItem(undefined, dbInstance)
      expect(updatedOnly.buildCreateValues({ name: 'A' })).toStrictEqual({
        name: 'A',
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      expect(updatedOnly.buildUpdateValues({ name: 'B' })).toStrictEqual({
        name: 'B',
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      const noTimestamp = new TestNoTimestampItem(undefined, dbInstance)
      expect(noTimestamp.buildCreateValues({ name: 'A' })).toStrictEqual({ name: 'A' })
      expect(noTimestamp.buildUpdateValues({ name: 'B' })).toStrictEqual({ name: 'B' })
    })

    it('does not inject timestamps into empty or forbidden-only create payloads and avoids spurious DB inserts', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert')

      const item = new TestFullTimestampItem(undefined, unconfiguredDb)
      expect(item.buildCreateValues()).toStrictEqual({})
      expect(item.buildCreateValues({})).toStrictEqual({})
      expect(item.buildCreateValues({ id: 99, createdAt: new Date(), updatedAt: new Date() })).toStrictEqual({})

      await expect(item.create()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(insertSpy).not.toHaveBeenCalled()
    })

    it('does not inject updatedAt into empty or validator-rejected update payloads and avoids spurious DB updates', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const updateSpy = vi.spyOn(CmsDbQuery, 'update')

      const item = new TestFullTimestampItem(makeRecord(), unconfiguredDb)
      expect(item.buildUpdateValues()).toStrictEqual({})
      expect(item.buildUpdateValues({})).toStrictEqual({})
      expect(item.buildUpdateValues({ id: 99, createdAt: new Date(), updatedAt: new Date() })).toStrictEqual({})
      expect(item.buildUpdateValues({ name: 'REJECT' })).toStrictEqual({})

      item.setData({ name: 'REJECT' })
      await expect(item.update()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(updateSpy).not.toHaveBeenCalled()
    })

    it('does not mutate caller input objects and isolates independent instances', () => {
      const createInput = Object.freeze({ name: 'Frozen' })
      const first = new TestFullTimestampItem(makeRecord({ id: 1 }), dbInstance)
      const second = new TestFullTimestampItem(makeRecord({
        id: 2,
        createdAt: new Date('2026-03-01T00:00:00.000Z'),
        updatedAt: new Date('2026-03-02T00:00:00.000Z')
      }), dbInstance)

      expect(first.buildCreateValues(createInput)).toStrictEqual({
        name: 'Frozen',
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      expect(createInput).toEqual({ name: 'Frozen' })
      expect(first.getCreatedAt()?.toISOString()).toBe('2026-01-01T10:00:00.000Z')
      expect(second.getCreatedAt()?.toISOString()).toBe('2026-03-01T00:00:00.000Z')
    })
  })
})
