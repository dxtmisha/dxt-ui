import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsDbBasicInfoAbstract } from '../CmsDbBasicInfoAbstract'
import {
  type CmsDb,
  type CmsDbCodeItemData,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const basicInfoTable = pgTable('test_basic_info_items', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  description: text('description'),
  extraColumn: text('extra_column'),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

interface BasicInfoItemRecord extends CmsDbCodeItemData {
  extraColumn?: string | null
}

interface BasicInfoItemFilled {
  getExtraColumn(): string | null | undefined
}

class TestBasicInfoItem extends CmsDbBasicInfoAbstract<
  typeof basicInfoTable,
  BasicInfoItemRecord,
  BasicInfoItemFilled
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<BasicInfoItemRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(basicInfoTable, data, databaseInstance)
  }

  getExtraColumn(): string | null | undefined {
    return this.data?.extraColumn
  }

  exposeHasChanges(): boolean {
    return this.hasChanges()
  }
}

function makeRecord(overrides: Partial<BasicInfoItemRecord> = {}): BasicInfoItemRecord {
  return {
    id: 10,
    code: 'item:read',
    name: 'Read Item',
    description: 'Allows reading items',
    extraColumn: 'meta',
    systemStatus: CmsSystemStatus.active,
    createdAt: new Date('2026-01-01T10:00:00.000Z'),
    updatedAt: new Date('2026-01-02T12:00:00.000Z'),
    ...overrides
  }
}

describe('CmsDbBasicInfoAbstract', () => {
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

  describe('Standard functional requirements (Getters, type narrowing & persistence)', () => {
    it('returns name and description and narrows them via hasId()', () => {
      const emptyItem = new TestBasicInfoItem(undefined, dbInstance)
      expect(emptyItem.getName()).toBeUndefined()
      expect(emptyItem.getDescription()).toBeUndefined()

      const nullDescriptionItem = new TestBasicInfoItem(makeRecord({ description: null }), dbInstance)
      expect(nullDescriptionItem.getName()).toBe('Read Item')
      expect(nullDescriptionItem.getDescription()).toBeNull()

      const filledItem = new TestBasicInfoItem(makeRecord(), dbInstance)
      expect(filledItem.getName()).toBe('Read Item')
      expect(filledItem.getDescription()).toBe('Allows reading items')

      if (filledItem.hasId()) {
        expectTypeOf(filledItem.getName()).toEqualTypeOf<string>()
        expectTypeOf(filledItem.getDescription()).toEqualTypeOf<string | null>()
        expectTypeOf(filledItem.getCode()).toEqualTypeOf<string>()
        expectTypeOf(filledItem.getSystemStatus()).toEqualTypeOf<CmsSystemStatus>()
        expectTypeOf(filledItem.getCreatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(filledItem.getUpdatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(filledItem.getExtraColumn()).toEqualTypeOf<string | null | undefined>()
      }
    })

    it('creates and updates records with normalized code, name, and description via setData()', async () => {
      const createdRecord = makeRecord({
        id: 21,
        code: 'origin:api',
        name: 'API Origin',
        description: null,
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      const updatedRecord = makeRecord({
        id: 21,
        code: 'origin:api',
        name: 'Updated API Origin',
        description: 'Created via REST API',
        systemStatus: CmsSystemStatus.blocked,
        createdAt: createdRecord.createdAt,
        updatedAt: new Date('2026-06-15T09:00:00.000Z')
      })
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(updatedRecord)

      const item = new TestBasicInfoItem(undefined, dbInstance)
      await item.setData({
        code: '  origin:api  ',
        name: '  API Origin  ',
        description: '   '
      }).create()

      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        basicInfoTable,
        {
          code: 'origin:api',
          name: 'API Origin',
          description: null,
          createdAt: new Date('2026-06-15T08:30:00.000Z'),
          updatedAt: new Date('2026-06-15T08:30:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      vi.setSystemTime(new Date('2026-06-15T09:00:00.000Z'))
      await item.setData({
        name: '  Updated API Origin  ',
        description: '  Created via REST API  '
      }).block().update()

      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        basicInfoTable,
        expect.anything(),
        {
          name: 'Updated API Origin',
          description: 'Created via REST API',
          systemStatus: CmsSystemStatus.blocked,
          updatedAt: new Date('2026-06-15T09:00:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      const loadedRecord = makeRecord({ id: 55, code: 'origin:loaded', name: 'Loaded Origin', description: null })
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(loadedRecord)
      await item.loadByCode('  origin:loaded  ')
      expect(item.getName()).toBe('Loaded Origin')
      expect(item.getDescription()).toBeNull()

      item.reset()
      expect(item.getName()).toBeUndefined()
      expect(item.getDescription()).toBeUndefined()
    })
  })

  describe('Validation, boundary values, Unicode, error paths, and isolation', () => {
    it('normalizes name and description while preserving inherited code and systemStatus validators', () => {
      const item = new TestBasicInfoItem(makeRecord(), dbInstance)

      expect(item.buildCreateValues({
        code: '  roles:write  ',
        name: '  Администратор / Quản trị  ',
        description: '  Полный доступ  ',
        systemStatus: 'invalid' as CmsSystemStatus
      })).toStrictEqual({
        code: 'roles:write',
        name: 'Администратор / Quản trị',
        description: 'Полный доступ',
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildUpdateValues({
        name: '  Renamed  ',
        description: '   ',
        systemStatus: 'invalid' as CmsSystemStatus
      })).toStrictEqual({
        name: 'Renamed',
        description: null,
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      // Explicitly clearing description with null is preserved in update payloads
      expect(item.buildUpdateValues({
        description: null
      })).toStrictEqual({
        description: null,
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      // Blank, missing, or non-string required fields throw ErrorCenterError
      expect(() => item.buildCreateValues({})).toThrow('Valid code is required.')
      expect(() => item.buildCreateValues({ code: 'valid:code' })).toThrow('Valid name is required.')
      expect(() => item.buildCreateValues({ name: '' })).toThrow(ErrorCenterError)
      expect(() => item.buildCreateValues({ name: '   ' })).toThrow(ErrorCenterError)
      expect(() => item.buildCreateValues({ name: '\t\n' })).toThrow(ErrorCenterError)
      expect(() => item.buildUpdateValues({ name: '   ' })).toThrow(ErrorCenterError)
      expect(() => item.buildUpdateValues({ name: 123 as unknown as string })).toThrow(ErrorCenterError)
      expect(() => item.buildUpdateValues({ code: 'bad code' })).toThrow(ErrorCenterError)
    })

    it('rejects create() and update() with invalid name before touching databaseInstance.get() or CmsDbQuery', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert')
      const updateSpy = vi.spyOn(CmsDbQuery, 'update')

      const draft = new TestBasicInfoItem(undefined, unconfiguredDb)
      draft.setData({ code: 'valid:code' })
      await expect(draft.create()).rejects.toThrow('Valid name is required.')
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(insertSpy).not.toHaveBeenCalled()

      draft.setData({ code: 'valid:code', name: '   ' })
      await expect(draft.create()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(insertSpy).not.toHaveBeenCalled()

      const persisted = new TestBasicInfoItem(makeRecord(), unconfiguredDb)
      persisted.setData({ name: '' })
      await expect(persisted.update()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(updateSpy).not.toHaveBeenCalled()
    })

    it('keeps state isolated between independent instances and does not mutate frozen inputs', () => {
      const createInput = Object.freeze({
        code: '  immutable:item  ',
        name: '  Immutable Item  ',
        description: '  Frozen description  '
      })
      const first = new TestBasicInfoItem(makeRecord({ id: 1, name: 'First' }), dbInstance)
      const second = new TestBasicInfoItem(makeRecord({ id: 2, name: 'Second' }), dbInstance)

      first.setData({ name: 'First Updated', description: null })
      expect(first.getName()).toBe('First Updated')
      expect(first.getDescription()).toBeNull()
      expect(second.getName()).toBe('Second')
      expect(second.getDescription()).toBe('Allows reading items')
      expect(second.exposeHasChanges()).toBe(false)

      expect(first.buildCreateValues(createInput)).toStrictEqual({
        code: 'immutable:item',
        name: 'Immutable Item',
        description: 'Frozen description',
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      expect(createInput).toEqual({
        code: '  immutable:item  ',
        name: '  Immutable Item  ',
        description: '  Frozen description  '
      })
    })
  })
})
