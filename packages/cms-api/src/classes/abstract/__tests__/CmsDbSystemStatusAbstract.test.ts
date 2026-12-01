import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsDbSystemStatusAbstract } from '../CmsDbSystemStatusAbstract'
import {
  type CmsDb,
  type CmsDbItemData,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const statusTable = pgTable('test_system_status_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

interface StatusItemRecord extends CmsDbItemData {
  name: string
}

interface StatusItemFilled {
  getName(): string
}

class TestSystemStatusItem extends CmsDbSystemStatusAbstract<
  typeof statusTable,
  StatusItemRecord,
  StatusItemFilled
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<StatusItemRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(statusTable, data, databaseInstance)
  }

  getName(): string | undefined {
    return this.data?.name
  }

  exposeIsSystemStatus(value: unknown): value is CmsSystemStatus {
    return this.isSystemStatus(value)
  }

  exposeHasChanges(): boolean {
    return this.hasChanges()
  }

  exposeChangedData(): Partial<StatusItemRecord> | undefined {
    return this.getChangedData()
  }
}

function makeRecord(overrides: Partial<StatusItemRecord> = {}): StatusItemRecord {
  return {
    id: 10,
    name: 'Permission A',
    systemStatus: CmsSystemStatus.active,
    createdAt: new Date('2026-01-01T10:00:00.000Z'),
    updatedAt: new Date('2026-01-02T12:00:00.000Z'),
    ...overrides
  }
}

describe('CmsDbSystemStatusAbstract', () => {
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

  describe('Standard functional requirements (Getters, type narrowing & synchronous status transitions)', () => {
    it('returns systemStatus and narrows it to CmsSystemStatus via hasId()', () => {
      const emptyItem = new TestSystemStatusItem(undefined, dbInstance)
      expect(emptyItem.getSystemStatus()).toBeUndefined()

      const filledItem = new TestSystemStatusItem(makeRecord({ systemStatus: CmsSystemStatus.blocked }), dbInstance)
      expect(filledItem.getSystemStatus()).toBe(CmsSystemStatus.blocked)

      if (filledItem.hasId()) {
        expectTypeOf(filledItem.getSystemStatus()).toEqualTypeOf<CmsSystemStatus>()
        expectTypeOf(filledItem.getCreatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(filledItem.getUpdatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(filledItem.getName()).toEqualTypeOf<string>()
      }
    })

    it.each([
      ['activate', CmsSystemStatus.active],
      ['block', CmsSystemStatus.blocked],
      ['softDelete', CmsSystemStatus.deleted]
    ] as const)('updates local systemStatus synchronously via %s() without querying DB until save()/update()', async (method, targetStatus) => {
      const updatedRecord = makeRecord({
        systemStatus: targetStatus,
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(updatedRecord)
      const item = new TestSystemStatusItem(makeRecord({ systemStatus: CmsSystemStatus.active }), dbInstance)

      expect(item[method]()).toBe(item)
      expect(updateSpy).not.toHaveBeenCalled()
      expect(item.getSystemStatus()).toBe(targetStatus)
      expect(item.exposeHasChanges()).toBe(true)
      expect(item.exposeChangedData()).toEqual({ systemStatus: targetStatus })

      await item.save()
      expect(updateSpy).toHaveBeenCalledTimes(1)
      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        statusTable,
        expect.anything(),
        {
          systemStatus: targetStatus,
          updatedAt: new Date('2026-06-15T08:30:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )
      expect(item.exposeHasChanges()).toBe(false)
    })

    it('chains setData() with block()/activate()/softDelete() into a single create() or update() query', async () => {
      const createdRecord = makeRecord({
        id: 21,
        name: 'Blocked Draft',
        systemStatus: CmsSystemStatus.blocked,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      const updatedRecord = makeRecord({
        id: 21,
        name: 'Restored Name',
        systemStatus: CmsSystemStatus.active,
        createdAt: createdRecord.createdAt,
        updatedAt: new Date('2026-06-15T09:00:00.000Z')
      })
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(updatedRecord)

      const item = new TestSystemStatusItem(undefined, dbInstance)
      await item.setData({ name: 'Blocked Draft' }).block().create()

      expect(insertSpy).toHaveBeenCalledTimes(1)
      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        statusTable,
        {
          name: 'Blocked Draft',
          systemStatus: CmsSystemStatus.blocked,
          createdAt: new Date('2026-06-15T08:30:00.000Z'),
          updatedAt: new Date('2026-06-15T08:30:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      vi.setSystemTime(new Date('2026-06-15T09:00:00.000Z'))
      await item.setData({ name: 'Restored Name' }).activate().update()

      expect(updateSpy).toHaveBeenCalledTimes(1)
      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        statusTable,
        expect.anything(),
        {
          name: 'Restored Name',
          systemStatus: CmsSystemStatus.active,
          updatedAt: new Date('2026-06-15T09:00:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )
    })
  })

  describe('Validation, boundary values, immutability, and isolation', () => {
    it('validates all CmsSystemStatus enum values and rejects invalid inputs in isSystemStatus()', () => {
      const item = new TestSystemStatusItem(undefined, dbInstance)

      for (const status of Object.values(CmsSystemStatus)) {
        expect(item.exposeIsSystemStatus(status)).toBe(true)
      }

      expect(item.exposeIsSystemStatus('')).toBe(false)
      expect(item.exposeIsSystemStatus('ACTIVE')).toBe(false)
      expect(item.exposeIsSystemStatus('archived')).toBe(false)
      expect(item.exposeIsSystemStatus(0)).toBe(false)
      expect(item.exposeIsSystemStatus(false)).toBe(false)
      expect(item.exposeIsSystemStatus(null)).toBe(false)
      expect(item.exposeIsSystemStatus(undefined)).toBe(false)
      expect(item.exposeIsSystemStatus({})).toBe(false)
    })

    it('falls back to active for invalid create systemStatus, preserves valid statuses, and omits invalid update statuses', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const updateSpy = vi.spyOn(CmsDbQuery, 'update')
      const item = new TestSystemStatusItem(makeRecord(), unconfiguredDb)

      expect(item.buildCreateValues({
        name: 'Fallback Status',
        systemStatus: 'invalid' as CmsSystemStatus
      })).toStrictEqual({
        name: 'Fallback Status',
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildCreateValues({
        name: 'Deleted Status',
        systemStatus: CmsSystemStatus.deleted
      })).toStrictEqual({
        name: 'Deleted Status',
        systemStatus: CmsSystemStatus.deleted,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildCreateValues({ name: 'Omitted Status' })).toStrictEqual({
        name: 'Omitted Status',
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildUpdateValues({
        systemStatus: 'invalid' as CmsSystemStatus
      })).toStrictEqual({})

      expect(item.buildUpdateValues({
        name: 'Valid Name',
        systemStatus: 'invalid' as CmsSystemStatus
      })).toStrictEqual({
        name: 'Valid Name',
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      // Invalid-only systemStatus update rejects without hitting databaseInstance.get() or CmsDbQuery.update()
      item.setData({ systemStatus: 'invalid' as CmsSystemStatus })
      await expect(item.update()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(updateSpy).not.toHaveBeenCalled()
    })

    it('keeps state isolated between independent instances and does not mutate frozen inputs', () => {
      const createInput = Object.freeze({
        name: 'Immutable',
        systemStatus: CmsSystemStatus.blocked
      })
      const first = new TestSystemStatusItem(makeRecord({ id: 1, systemStatus: CmsSystemStatus.active }), dbInstance)
      const second = new TestSystemStatusItem(makeRecord({ id: 2, systemStatus: CmsSystemStatus.active }), dbInstance)

      first.softDelete()
      expect(first.getSystemStatus()).toBe(CmsSystemStatus.deleted)
      expect(second.getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(second.exposeHasChanges()).toBe(false)

      expect(first.buildCreateValues(createInput)).toStrictEqual({
        name: 'Immutable',
        systemStatus: CmsSystemStatus.blocked,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      expect(createInput).toEqual({
        name: 'Immutable',
        systemStatus: CmsSystemStatus.blocked
      })
    })
  })
})
