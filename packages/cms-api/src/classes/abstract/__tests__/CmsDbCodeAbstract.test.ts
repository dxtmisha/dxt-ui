import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsDbCodeAbstract } from '../CmsDbCodeAbstract'
import {
  type CmsDb,
  type CmsDbCodeData,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const codeTable = pgTable('test_code_only_items', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  extraColumn: text('extra_column'),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

const codeRelationTable = pgTable('test_code_only_links', {
  sourceId: integer('source_id').notNull(),
  targetId: integer('target_id').notNull()
})

interface CodeItemRecord extends CmsDbCodeData {
  extraColumn?: string | null
}

interface CodeItemFilled {
  getExtraColumn(): string | null | undefined
}

class TestCodeItem extends CmsDbCodeAbstract<
  typeof codeTable,
  CodeItemRecord,
  CodeItemFilled
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<CodeItemRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(codeTable, data, databaseInstance)
  }

  getExtraColumn(): string | null | undefined {
    return this.data?.extraColumn
  }

  exposeHasChanges(): boolean {
    return this.hasChanges()
  }

  exposeWhereCode(code?: string) {
    return this.getWhereCode(code)
  }

  exposeGetRelation() {
    return this.getRelation()
  }
}

class TestRestrictedCodeItem extends TestCodeItem {
  protected override getForbiddenUpdateColumns(): readonly string[] {
    return [
      ...super.getForbiddenUpdateColumns(),
      'code'
    ]
  }
}

function makeRecord(overrides: Partial<CodeItemRecord> = {}): CodeItemRecord {
  return {
    id: 10,
    code: 'item:read',
    extraColumn: 'meta',
    systemStatus: CmsSystemStatus.active,
    createdAt: new Date('2026-01-01T10:00:00.000Z'),
    updatedAt: new Date('2026-01-02T12:00:00.000Z'),
    ...overrides
  }
}

describe('CmsDbCodeAbstract', () => {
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

  describe('Standard functional requirements (Getters, type narrowing & code loading)', () => {
    it('returns code and narrows it to string via hasId()', () => {
      const emptyItem = new TestCodeItem(undefined, dbInstance)
      expect(emptyItem.getCode()).toBeUndefined()

      const filledItem = new TestCodeItem(makeRecord({ code: 'origin:system' }), dbInstance)
      expect(filledItem.getCode()).toBe('origin:system')

      if (filledItem.hasId()) {
        expectTypeOf(filledItem.getCode()).toEqualTypeOf<string>()
        expectTypeOf(filledItem.getSystemStatus()).toEqualTypeOf<CmsSystemStatus>()
        expectTypeOf(filledItem.getCreatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(filledItem.getUpdatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(filledItem.getExtraColumn()).toEqualTypeOf<string | null | undefined>()
      }
    })

    it('loads a record by normalized code via loadByCode() and clears unsaved changes', async () => {
      const loadedRecord = makeRecord({ id: 42, code: 'users:manage' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(loadedRecord)
      const item = new TestCodeItem(makeRecord({ id: 10, code: 'old:code' }), dbInstance)
      item.setData({ extraColumn: 'unsaved' })
      expect(item.exposeHasChanges()).toBe(true)

      const result = await item.loadByCode('  users:manage  ')

      expect(result).toBe(item)
      expect(findOneSpy).toHaveBeenCalledTimes(1)
      expect(findOneSpy).toHaveBeenCalledWith(
        mockDb,
        codeTable,
        expect.anything(),
        undefined,
        CMS_PERMISSION_ERROR_GROUP
      )
      expect(item.getId()).toBe(42)
      expect(item.getCode()).toBe('users:manage')
      expect(item.exposeHasChanges()).toBe(false)
    })

    it('creates and updates records with normalized code via setData(), create(), and update()', async () => {
      const createdRecord = makeRecord({
        id: 21,
        code: 'origin:api',
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      const updatedRecord = makeRecord({
        id: 21,
        code: 'origin:cli',
        systemStatus: CmsSystemStatus.blocked,
        createdAt: createdRecord.createdAt,
        updatedAt: new Date('2026-06-15T09:00:00.000Z')
      })
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(updatedRecord)

      const item = new TestCodeItem(undefined, dbInstance)
      await item.setData({ code: '  origin:api  ' }).create()

      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        codeTable,
        {
          code: 'origin:api',
          createdAt: new Date('2026-06-15T08:30:00.000Z'),
          updatedAt: new Date('2026-06-15T08:30:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )

      vi.setSystemTime(new Date('2026-06-15T09:00:00.000Z'))
      await item.setData({ code: '  origin:cli  ' }).block().update()

      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        codeTable,
        expect.anything(),
        {
          code: 'origin:cli',
          systemStatus: CmsSystemStatus.blocked,
          updatedAt: new Date('2026-06-15T09:00:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )
    })
  })

  describe('Validation, boundary values, error paths, and isolation', () => {
    it('normalizes valid codes and rejects invalid codes in both create and update payloads while preserving systemStatus validators', () => {
      const item = new TestCodeItem(makeRecord(), dbInstance)
      const restrictedItem = new TestRestrictedCodeItem(makeRecord(), dbInstance)

      expect(item.buildCreateValues({
        code: '  roles:write  ',
        systemStatus: 'invalid' as CmsSystemStatus
      })).toStrictEqual({
        code: 'roles:write',
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildUpdateValues({
        code: '  roles:admin  ',
        systemStatus: 'invalid' as CmsSystemStatus
      })).toStrictEqual({
        code: 'roles:admin',
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(() => item.buildCreateValues({})).toThrow(ErrorCenterError)
      expect(() => item.buildCreateValues({ code: '' })).toThrow(ErrorCenterError)
      expect(() => item.buildCreateValues({ code: '   ' })).toThrow(ErrorCenterError)
      expect(() => item.buildCreateValues({ code: 'bad code' })).toThrow(ErrorCenterError)
      expect(() => item.buildCreateValues({ code: 'bad\u00A0code' })).toThrow(ErrorCenterError)
      expect(() => item.buildCreateValues({ code: 'bad\ncode' })).toThrow(ErrorCenterError)
      expect(() => item.buildUpdateValues({ code: 'bad\tcode' })).toThrow(ErrorCenterError)
      expect(() => item.buildUpdateValues({ code: 123 as unknown as string })).toThrow(ErrorCenterError)

      // Multilingual / Unicode non-whitespace codes are trimmed and preserved
      expect(item.buildCreateValues({ code: '  код:чтение  ' }).code).toBe('код:чтение')
      expect(item.buildUpdateValues({ code: '  quyền:đọc  ' }).code).toBe('quyền:đọc')

      expect(restrictedItem.buildUpdateValues({
        code: 'bad code',
        extraColumn: 'allowed'
      })).toStrictEqual({
        extraColumn: 'allowed',
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(restrictedItem.buildCreateValues({
        code: '  created:code  '
      })).toStrictEqual({
        code: 'created:code',
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
    })

    it('rejects create() and update() with invalid code before touching databaseInstance.get() or CmsDbQuery', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert')
      const updateSpy = vi.spyOn(CmsDbQuery, 'update')

      const draft = new TestCodeItem(undefined, unconfiguredDb)
      draft.setData({ extraColumn: 'missing code' })
      await expect(draft.create()).rejects.toThrow('Valid code is required.')
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(insertSpy).not.toHaveBeenCalled()

      draft.setData({ code: 'invalid code' })
      await expect(draft.create()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(insertSpy).not.toHaveBeenCalled()

      const persisted = new TestCodeItem(makeRecord(), unconfiguredDb)
      persisted.setData({ code: '   ' })
      await expect(persisted.update()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(updateSpy).not.toHaveBeenCalled()
    })

    it('resets snapshot without querying DB on invalid loadByCode() input and resets when not found', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
      const item = new TestCodeItem(makeRecord({ code: 'existing:code' }), unconfiguredDb)
      item.setData({ extraColumn: 'pending' })

      expect(await item.loadByCode('   ')).toBe(item)
      expect(item.getCode()).toBeUndefined()
      expect(item.getId()).toBeUndefined()
      expect(item.exposeHasChanges()).toBe(false)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(findOneSpy).not.toHaveBeenCalled()

      item.setData({ code: 'another:code' })
      expect(await item.loadByCode('invalid code')).toBe(item)
      expect(item.getCode()).toBeUndefined()
      expect(getDbSpy).not.toHaveBeenCalled()

      item.setData({ code: 'non-string:code' })
      expect(await item.loadByCode(null as unknown as string)).toBe(item)
      expect(item.getCode()).toBeUndefined()
      expect(getDbSpy).not.toHaveBeenCalled()

      item.setData({ code: 'kept:code' })
      await expect(item.loadByCode('invalid code', true)).rejects.toThrow(ErrorCenterError)
      expect(item.getCode()).toBe('kept:code')
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(findOneSpy).not.toHaveBeenCalled()

      const configuredItem = new TestCodeItem(makeRecord({ code: 'existing:code' }), dbInstance)
      findOneSpy.mockResolvedValueOnce(undefined)

      expect(await configuredItem.loadByCode('missing:code')).toBe(configuredItem)
      expect(configuredItem.getId()).toBeUndefined()
      expect(configuredItem.getCode()).toBeUndefined()
    })

    it('preserves local snapshot on loadByCode() DB failure and validates getWhereCode()', async () => {
      vi.spyOn(CmsDbQuery, 'findOne').mockRejectedValueOnce(new Error('DB connection lost'))
      const item = new TestCodeItem(makeRecord({ code: 'stable:code' }), dbInstance)
      item.setData({ extraColumn: 'unsaved' })

      await expect(item.loadByCode('other:code')).rejects.toThrow('DB connection lost')
      expect(item.getCode()).toBe('stable:code')
      expect(item.exposeHasChanges()).toBe(true)

      expect(item.exposeWhereCode()).toBeDefined()
      expect(item.exposeWhereCode('  explicit:code  ')).toBeDefined()

      const emptyItem = new TestCodeItem(undefined, dbInstance)
      expect(() => emptyItem.exposeWhereCode()).toThrow(ErrorCenterError)
      expect(() => item.exposeWhereCode('bad code')).toThrow(ErrorCenterError)
    })

    it('resets relation cache after successful loadByCode() and preserves cached relations on DB failure', async () => {
      const childRecord = makeRecord({ id: 99, code: 'child:read' })
      const loadedRecord = makeRecord({ id: 20, code: 'next:code' })
      vi.spyOn(CmsDbQuery, 'findByRelation').mockResolvedValueOnce([childRecord])
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockRejectedValueOnce(new Error('DB timeout'))
        .mockResolvedValueOnce(loadedRecord)

      const item = new TestCodeItem(makeRecord({ id: 10, code: 'first:code' }), dbInstance)
      const relation = item.exposeGetRelation()

      await relation.getItems({
        key: 'children',
        relationTable: codeRelationTable,
        sourceColumn: codeRelationTable.sourceId,
        targetColumn: codeRelationTable.targetId,
        targetTable: codeTable,
        ItemClass: TestCodeItem
      })
      expect(relation.has('children')).toBe(true)

      // Failed loadByCode() preserves cached relation atomically
      await expect(item.loadByCode('next:code')).rejects.toThrow('DB timeout')
      expect(relation.has('children')).toBe(true)
      expect(item.getCode()).toBe('first:code')

      // Successful loadByCode() clears relation cache and updates snapshot
      await item.loadByCode('next:code')
      expect(relation.has('children')).toBe(false)
      expect(item.getId()).toBe(20)
      expect(item.getCode()).toBe('next:code')
      expect(findOneSpy).toHaveBeenCalledTimes(2)
    })

    it('keeps state isolated between independent instances and does not mutate frozen inputs', () => {
      const createInput = Object.freeze({
        code: '  immutable:code  ',
        extraColumn: 'value'
      })
      const first = new TestCodeItem(makeRecord({ id: 1, code: 'first:code' }), dbInstance)
      const second = new TestCodeItem(makeRecord({ id: 2, code: 'second:code' }), dbInstance)

      first.setData({ code: 'updated:first' })
      expect(first.getCode()).toBe('updated:first')
      expect(second.getCode()).toBe('second:code')
      expect(second.exposeHasChanges()).toBe(false)

      expect(first.buildCreateValues(createInput)).toStrictEqual({
        code: 'immutable:code',
        extraColumn: 'value',
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
      expect(createInput).toEqual({
        code: '  immutable:code  ',
        extraColumn: 'value'
      })
    })
  })
})
