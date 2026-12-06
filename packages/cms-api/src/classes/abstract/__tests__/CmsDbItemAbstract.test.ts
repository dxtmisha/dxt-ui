import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { SQL } from 'drizzle-orm'
import { boolean, integer, pgTable, serial, text } from 'drizzle-orm/pg-core'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CMS_VERIFICATION_ERROR_GROUP } from '../../../media/errors/cmsVerificationErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsDbRelation } from '../../CmsDbRelation'
import { CmsDbItemAbstract } from '../CmsDbItemAbstract'
import {
  type CmsDb,
  type CmsDbIdData,
  type CmsDbRelationItemsOptions,
  type CmsDbUpdateValidator,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const testItemsTable = pgTable('test_items', {
  id: serial('id').primaryKey(),
  code: text('code').notNull(),
  name: text('name').notNull(),
  description: text('description'),
  sortOrder: integer('sort_order').notNull().default(0),
  isEnabled: boolean('is_enabled').notNull().default(true),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active)
})

const testRelationTable = pgTable('test_item_links', {
  sourceId: integer('source_id').notNull(),
  targetId: integer('target_id').notNull()
})

interface TestItemRecord extends CmsDbIdData {
  code: string
  name: string
  description: string | null
  sortOrder: number
  isEnabled: boolean
  systemStatus: CmsSystemStatus
}

interface TestItemFilled {
  getName(): string
}

class TestDbItem extends CmsDbItemAbstract<
  typeof testItemsTable,
  TestItemRecord,
  TestItemFilled
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<TestItemRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(testItemsTable, data, databaseInstance)
  }

  getName(): string | undefined {
    return this.data?.name
  }

  exposeHasChanges(): boolean {
    return this.hasChanges()
  }

  exposeHasData(): this is {
    getData(): TestItemRecord
  } & TestItemFilled & this {
    return this.hasData()
  }

  exposeChangedData(): Partial<TestItemRecord> | undefined {
    return this.getChangedData()
  }

  exposeForbiddenColumns(): readonly string[] {
    return this.getForbiddenColumns()
  }

  exposeWhereId(id?: number): SQL {
    return this.getWhereId(id)
  }

  exposeRelationInstance(): CmsDbRelation | undefined {
    return this.relation
  }

  exposeGetRelation(): CmsDbRelation {
    return this.getRelation()
  }

  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      code: (value) => {
        if (value === 'THROW_VALIDATION') {
          throw new Error('Validation failed')
        }

        return typeof value === 'string' ? value.trim().toLowerCase() : value
      },
      name: value => (typeof value === 'string' ? value.trim() : value)
    }
  }

  protected override getForbiddenCreateColumns(): readonly string[] {
    return [
      ...super.getForbiddenCreateColumns(),
      'systemStatus'
    ]
  }

  protected override getForbiddenUpdateColumns(): readonly string[] {
    return [
      ...super.getForbiddenUpdateColumns(),
      'code'
    ]
  }
}

function makeRecord(overrides: Partial<TestItemRecord> = {}): TestItemRecord {
  return {
    id: 10,
    code: 'users:read',
    name: 'Users Read',
    description: 'Allows reading users',
    sortOrder: 1,
    isEnabled: true,
    systemStatus: CmsSystemStatus.active,
    ...overrides
  }
}

describe('CmsDbItemAbstract', () => {
  let capturedErrors: Array<{ group?: string, code: string, details?: unknown }>
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    capturedErrors = []
    ErrorCenter.addCallback((cause) => {
      capturedErrors.push({
        group: cause.group,
        code: cause.code,
        details: cause.details
      })
    })

    mockDb = {} as CmsDb
    dbInstance = new CmsDbInstance()
    vi.spyOn(dbInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path, lifecycle & type narrowing)', () => {
    it('initializes empty or populated snapshots and narrows types via hasData() and hasId()', async () => {
      const emptyItem = new TestDbItem(undefined, dbInstance)
      expect(emptyItem.exposeHasData()).toBe(false)
      expect(emptyItem.hasId()).toBe(false)
      expect(emptyItem.exposeHasChanges()).toBe(false)
      expect(emptyItem.getId()).toBeUndefined()
      expect(emptyItem.getData()).toBeUndefined()
      expect(emptyItem.exposeChangedData()).toBeUndefined()
      expect(await emptyItem.toJSON()).toBeUndefined()
      expect(await emptyItem.toJSONString()).toBe('{}')

      const record = makeRecord()
      const filledItem = new TestDbItem(record, dbInstance)
      expect(filledItem.exposeHasData()).toBe(true)
      expect(filledItem.hasId()).toBe(true)
      expect(filledItem.exposeHasChanges()).toBe(false)
      expect(filledItem.getId()).toBe(10)
      expect(filledItem.getData()).toEqual(record)
      expect(filledItem.getData()).not.toBe(record)
      expect(filledItem.exposeChangedData()).toBeUndefined()
      expect(await filledItem.toJSON()).toEqual(record)
      expect(await filledItem.toJSONString()).toBe(JSON.stringify(record))

      if (filledItem.exposeHasData()) {
        expectTypeOf(filledItem.getData()).toEqualTypeOf<TestItemRecord>()
        expectTypeOf(filledItem.getName()).toEqualTypeOf<string>()
      }

      if (filledItem.hasId()) {
        expectTypeOf(filledItem.getId()).toEqualTypeOf<number>()
        expectTypeOf(filledItem.getData()).toEqualTypeOf<TestItemRecord>()
        expectTypeOf(filledItem.getName()).toEqualTypeOf<string>()
      }
    })

    it('merges allowed partial fields via setData(), respects create/update forbidden columns, and supports reset()', () => {
      const item = new TestDbItem(undefined, dbInstance)

      // In create state (!hasId), id and systemStatus are forbidden while code is allowed
      expect(item.exposeForbiddenColumns()).toEqual(['id', 'systemStatus'])
      expect(item.setData({
        id: 99,
        code: 'posts:read',
        name: 'Posts Read',
        systemStatus: CmsSystemStatus.blocked
      })).toBe(item)

      expect(item.getData()).toEqual({
        code: 'posts:read',
        name: 'Posts Read'
      })
      expect(item.exposeHasData()).toBe(true)
      expect(item.hasId()).toBe(false)
      expect(item.exposeHasChanges()).toBe(true)
      expect(item.exposeChangedData()).toEqual({
        code: 'posts:read',
        name: 'Posts Read'
      })

      // In update state (hasId), id, systemStatus, and code are forbidden while name is allowed
      const existingItem = new TestDbItem(makeRecord(), dbInstance)
      expect(existingItem.exposeHasChanges()).toBe(false)
      expect(existingItem.exposeForbiddenColumns()).toEqual(['id', 'systemStatus', 'code'])
      existingItem.setData({
        id: 999,
        code: 'hacked:code',
        name: 'Updated Name',
        description: null,
        sortOrder: 0,
        isEnabled: false
      })

      expect(existingItem.getData()).toEqual({
        ...makeRecord(),
        name: 'Updated Name',
        description: null,
        sortOrder: 0,
        isEnabled: false
      })
      expect(existingItem.exposeHasChanges()).toBe(true)
      expect(existingItem.exposeChangedData()).toEqual({
        name: 'Updated Name',
        description: null,
        sortOrder: 0,
        isEnabled: false
      })

      expect(existingItem.reset()).toBe(existingItem)
      expect(existingItem.exposeHasData()).toBe(false)
      expect(existingItem.hasId()).toBe(false)
      expect(existingItem.exposeHasChanges()).toBe(false)
      expect(existingItem.getData()).toBeUndefined()
      expect(existingItem.exposeChangedData()).toBeUndefined()
    })

    it('executes create(), partial update(), save(), load(), reload(), existsInDatabase(), and delete() lifecycle with dirty tracking', async () => {
      const createdRecord = makeRecord({ id: 42, code: 'roles:read', name: 'Roles Read' })
      const updatedRecord = makeRecord({ id: 42, code: 'roles:read', name: 'Roles Updated' })
      const reloadedRecord = makeRecord({ id: 42, code: 'roles:read', name: 'Roles Reloaded' })

      const hasSpy = vi.spyOn(CmsDbQuery, 'has').mockResolvedValue(true)
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(updatedRecord)
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(reloadedRecord)
      const deleteSpy = vi.spyOn(CmsDbQuery, 'delete').mockResolvedValue(true)

      const item = new TestDbItem(undefined, dbInstance)
      item.setData({ code: '  ROLES:READ  ', name: '  Roles Read  ' })
      expect(item.exposeHasChanges()).toBe(true)

      // save() without ID delegates to create() and clears dirty state
      expect(await item.save()).toBe(item)
      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        testItemsTable,
        { code: 'roles:read', name: 'Roles Read' },
        CMS_PERMISSION_ERROR_GROUP
      )
      expect(item.getData()).toEqual(createdRecord)
      expect(item.getId()).toBe(42)
      expect(item.exposeHasChanges()).toBe(false)
      expect(item.exposeChangedData()).toBeUndefined()

      // Calling update()/save() with no unsaved changes is a no-op without touching DB
      expect(await item.update()).toBe(item)
      expect(await item.save()).toBe(item)
      expect(updateSpy).not.toHaveBeenCalled()

      // existsInDatabase() queries CmsDbQuery.has when hasId() is true
      expect(await item.existsInDatabase()).toBe(true)
      expect(hasSpy).toHaveBeenCalledTimes(1)

      // save() with ID delegates to update() and sends ONLY accumulated fields modified via setData()
      item.setData({ name: '  Temporary Draft  ', description: 'Updated Description' })
      item.setData({ name: '  Roles Updated  ' })
      expect(item.exposeHasChanges()).toBe(true)
      expect(item.exposeChangedData()).toEqual({
        name: '  Roles Updated  ',
        description: 'Updated Description'
      })
      expect(await item.save()).toBe(item)
      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        testItemsTable,
        expect.anything(),
        { name: 'Roles Updated', description: 'Updated Description' },
        CMS_PERMISSION_ERROR_GROUP
      )
      expect(item.getData()).toEqual(updatedRecord)
      expect(item.exposeHasChanges()).toBe(false)

      // reload() delegates to load(getId()) and discards any unsaved local changes
      item.setData({ name: 'Unsaved Draft' })
      expect(item.exposeHasChanges()).toBe(true)
      expect(await item.reload()).toBe(item)
      expect(findOneSpy).toHaveBeenCalledTimes(1)
      expect(item.getData()).toEqual(reloadedRecord)
      expect(item.exposeHasChanges()).toBe(false)

      // delete() removes from DB and resets both local snapshot and unsaved changes
      item.setData({ name: 'Will Be Deleted' })
      expect(await item.delete()).toBe(item)
      expect(deleteSpy).toHaveBeenCalledTimes(1)
      expect(item.exposeHasData()).toBe(false)
      expect(item.exposeHasChanges()).toBe(false)
      expect(item.getData()).toBeUndefined()
      expect(item.exposeChangedData()).toBeUndefined()
    })
  })

  describe('Boundary values, invalid IDs, empty/nullish inputs, and error routing', () => {
    it.each([
      ['zero', 0],
      ['negative integer', -5],
      ['fractional float', 1.5],
      ['NaN', Number.NaN],
      ['Infinity', Number.POSITIVE_INFINITY],
      ['unsafe integer', Number.MAX_SAFE_INTEGER + 1],
      ['numeric string', '10' as unknown as number]
    ])('handles invalid %s ID safely across hasId(), existsInDatabase(), update(), delete(), load(), reload(), and getWhereId()', async (_, invalidId) => {
      const hasSpy = vi.spyOn(CmsDbQuery, 'has')
      const updateSpy = vi.spyOn(CmsDbQuery, 'update')
      const deleteSpy = vi.spyOn(CmsDbQuery, 'delete')
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')

      const item = new TestDbItem(makeRecord({ id: invalidId }), dbInstance)

      expect(item.hasId()).toBe(false)
      expect(await item.existsInDatabase()).toBe(false)
      await expect(item.update()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors[capturedErrors.length - 1]).toEqual({
        group: CMS_PERMISSION_ERROR_GROUP,
        code: 'notFound',
        details: { id: invalidId }
      })
      expect(await item.delete()).toBe(item)

      expect(() => item.exposeWhereId()).toThrow(ErrorCenterError)
      expect(() => item.exposeWhereId(invalidId)).toThrow(ErrorCenterError)
      expect(capturedErrors[capturedErrors.length - 1]).toEqual({
        group: CMS_VERIFICATION_ERROR_GROUP,
        code: 'invalidId',
        details: { id: invalidId }
      })

      expect(await item.reload()).toBe(item)
      expect(item.getData()).toBeUndefined()

      item.setData({ name: 'Temporary' })
      await expect(item.load(invalidId)).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors[capturedErrors.length - 1]).toEqual({
        group: CMS_VERIFICATION_ERROR_GROUP,
        code: 'invalidId',
        details: { id: invalidId }
      })
      expect(item.getData()).toEqual({ name: 'Temporary' })

      expect(hasSpy).not.toHaveBeenCalled()
      expect(updateSpy).not.toHaveBeenCalled()
      expect(deleteSpy).not.toHaveBeenCalled()
      expect(findOneSpy).not.toHaveBeenCalled()
    })

    it('assigns trusted constructor data directly, ignores empty or non-object constructor inputs, and safely filters setData()', () => {
      const emptyObjectItem = new TestDbItem({}, dbInstance)
      expect(emptyObjectItem.exposeHasData()).toBe(false)
      expect(emptyObjectItem.getData()).toBeUndefined()

      const nullInputItem = new TestDbItem(null as unknown as Partial<TestItemRecord>, dbInstance)
      expect(nullInputItem.exposeHasData()).toBe(false)
      expect(nullInputItem.getData()).toBeUndefined()

      const arrayInputItem = new TestDbItem(['a'] as unknown as Partial<TestItemRecord>, dbInstance)
      expect(arrayInputItem.exposeHasData()).toBe(false)
      expect(arrayInputItem.getData()).toBeUndefined()

      const primitiveInputItem = new TestDbItem('abc' as unknown as Partial<TestItemRecord>, dbInstance)
      expect(primitiveInputItem.exposeHasData()).toBe(false)
      expect(primitiveInputItem.getData()).toBeUndefined()

      const nullFieldFromConstructor = new TestDbItem({ description: null }, dbInstance)
      expect(nullFieldFromConstructor.exposeHasData()).toBe(true)
      expect(nullFieldFromConstructor.hasId()).toBe(false)
      expect(nullFieldFromConstructor.getData()).toStrictEqual({ description: null })

      const falsyFieldsItem = new TestDbItem({ sortOrder: 0, isEnabled: false, name: '' }, dbInstance)
      expect(falsyFieldsItem.exposeHasData()).toBe(true)
      expect(falsyFieldsItem.getData()).toStrictEqual({ sortOrder: 0, isEnabled: false, name: '' })

      const item = new TestDbItem(undefined, dbInstance)
      expect(item.setData(undefined)).toBe(item)
      expect(item.setData(null as unknown as Partial<TestItemRecord>)).toBe(item)
      expect(item.setData([] as unknown as Partial<TestItemRecord>)).toBe(item)
      expect(item.setData({})).toBe(item)
      expect(item.setData({ name: undefined })).toBe(item)
      expect(item.exposeHasData()).toBe(false)
      expect(item.getData()).toBeUndefined()

      // Setting an explicit null column marks snapshot as present (consistent with getData())
      item.setData({ description: null })
      expect(item.exposeHasData()).toBe(true)
      expect(item.getData()).toStrictEqual({ description: null })

      // Accepts null-prototype objects safely in setData()
      const nullProtoPatch = Object.assign(Object.create(null) as Record<string, unknown>, {
        name: 'Null Proto Name'
      }) as Partial<TestItemRecord>
      item.setData(nullProtoPatch)
      expect(item.getData()).toStrictEqual({ description: null, name: 'Null Proto Name' })
    })

    it('validates getWhereId() default on empty item and allows explicit positive ID override', () => {
      const emptyItem = new TestDbItem(undefined, dbInstance)
      expect(() => emptyItem.exposeWhereId()).toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_VERIFICATION_ERROR_GROUP, code: 'invalidId', details: { id: 0 } }
      ])

      const explicitWhere = emptyItem.exposeWhereId(15)
      expect(explicitWhere).toBeDefined()
    })

    it('throws errorGroup:create when record already exists in database or insert returns undefined, and creates when ID is absent in DB', async () => {
      const hasSpy = vi.spyOn(CmsDbQuery, 'has')
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert')
      hasSpy.mockResolvedValueOnce(true)

      const existingItem = new TestDbItem(makeRecord({ id: 10 }), dbInstance)
      await expect(existingItem.create()).rejects.toThrow(ErrorCenterError)
      expect(insertSpy).not.toHaveBeenCalled()
      expect(capturedErrors).toEqual([
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'create', details: { id: 10 } }
      ])

      // When item has an ID not present in DB, create() strips ID and inserts a new record
      capturedErrors = []
      const createdFromMissingId = makeRecord({ id: 25, code: 'recreated', name: 'Recreated' })
      hasSpy.mockResolvedValueOnce(false)
      insertSpy.mockResolvedValueOnce(createdFromMissingId)

      const ghostIdItem = new TestDbItem(makeRecord({ id: 10, code: '  RECREATED  ', name: '  Recreated  ' }), dbInstance)
      expect(await ghostIdItem.create()).toBe(ghostIdItem)
      expect(hasSpy).toHaveBeenCalledTimes(2)
      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        testItemsTable,
        {
          code: 'recreated',
          name: 'Recreated',
          description: 'Allows reading users',
          sortOrder: 1,
          isEnabled: true
        },
        CMS_PERMISSION_ERROR_GROUP
      )
      expect(ghostIdItem.getId()).toBe(25)

      // When item has no ID, existsInDatabase() skips CmsDbQuery.has and insert returning undefined throws create error
      capturedErrors = []
      hasSpy.mockClear()
      insertSpy.mockResolvedValueOnce(undefined)

      const newItem = new TestDbItem({ code: 'new', name: 'New' }, dbInstance)
      await expect(newItem.create()).rejects.toThrow(ErrorCenterError)
      expect(hasSpy).not.toHaveBeenCalled()
      expect(capturedErrors).toEqual([
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'create', details: undefined }
      ])

      // Validation error in buildCreateValues() runs before accessing databaseInstance.get() when item has no ID
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const invalidCreateItem = new TestDbItem({ code: 'THROW_VALIDATION', name: 'Invalid' }, unconfiguredDb)

      await expect(invalidCreateItem.create()).rejects.toThrow('Validation failed')
      expect(getDbSpy).not.toHaveBeenCalled()

      // Empty create payload throws errorGroup:create without calling databaseInstance.get() or CmsDbQuery.insert()
      capturedErrors = []
      insertSpy.mockClear()
      const emptyCreateItem = new TestDbItem(undefined, unconfiguredDb)

      await expect(emptyCreateItem.create()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(insertSpy).not.toHaveBeenCalled()
      expect(capturedErrors).toEqual([
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'create', details: undefined }
      ])
    })

    it('validates update values before accessing databaseInstance.get(), skips clean updates, and throws errorGroup:update when payload is empty or no row is updated', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')

      // Empty item and unsaved draft without ID reject with errorGroup:notFound before touching DB and keep local draft intact
      const emptyUpdateItem = new TestDbItem(undefined, unconfiguredDb)
      await expect(emptyUpdateItem.update()).rejects.toThrow(ErrorCenterError)

      const draftUpdateItem = new TestDbItem(undefined, unconfiguredDb)
      draftUpdateItem.setData({ name: 'Draft Without ID' })
      await expect(draftUpdateItem.update()).rejects.toThrow(ErrorCenterError)
      expect(draftUpdateItem.getData()).toEqual({ name: 'Draft Without ID' })
      expect(draftUpdateItem.exposeHasChanges()).toBe(true)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(capturedErrors).toEqual([
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'notFound', details: { id: undefined } },
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'notFound', details: { id: undefined } }
      ])
      capturedErrors = []

      // Without setData(), update() is a clean no-op and never touches DB
      const cleanItem = new TestDbItem(makeRecord({ id: 50 }), unconfiguredDb)
      expect(await cleanItem.update()).toBe(cleanItem)
      expect(getDbSpy).not.toHaveBeenCalled()

      // Setting only forbidden columns does not mark item dirty and skips DB
      cleanItem.setData({ id: 999, code: 'forbidden' })
      expect(cleanItem.exposeHasChanges()).toBe(false)
      expect(await cleanItem.update()).toBe(cleanItem)
      expect(getDbSpy).not.toHaveBeenCalled()

      const invalidItem = new TestDbItem(makeRecord(), unconfiguredDb)
      // Override forbidden columns for this instance to allow code in setData() and trigger code validation in update()
      vi.spyOn(invalidItem as unknown as { getForbiddenUpdateColumns: () => readonly string[] }, 'getForbiddenUpdateColumns')
        .mockReturnValue(['id'])
      invalidItem.setData({ code: 'THROW_VALIDATION' })

      await expect(invalidItem.update()).rejects.toThrow('Validation failed')
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(invalidItem.exposeHasChanges()).toBe(true)

      // When changedData contains only non-table keys, buildUpdateValues() produces {} and update() throws errorGroup:update without calling databaseInstance.get()
      const unknownFieldItem = new TestDbItem({ id: 88, name: 'Initial' }, unconfiguredDb)
      unknownFieldItem.setData({ nonExistentColumn: 'value' } as unknown as Partial<TestItemRecord>)
      expect(unknownFieldItem.exposeHasChanges()).toBe(true)
      await expect(unknownFieldItem.update()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(capturedErrors).toEqual([
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'update', details: { id: 88 } }
      ])
      expect(unknownFieldItem.getId()).toBe(88)
      expect(unknownFieldItem.exposeHasChanges()).toBe(true)

      // When DB update returns undefined, throws ErrorCenterError and preserves both local snapshot and unsaved changes
      capturedErrors = []
      vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(undefined)
      const missingItem = new TestDbItem(makeRecord({ id: 77 }), dbInstance)
      missingItem.setData({ name: 'Pending Update' })

      await expect(missingItem.update()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'update', details: { id: 77 } }
      ])
      expect(missingItem.getId()).toBe(77)
      expect(missingItem.exposeHasChanges()).toBe(true)
      expect(missingItem.exposeChangedData()).toEqual({ name: 'Pending Update' })
    })

    it('throws errorGroup:delete when delete returns false, preserves snapshot on failure, and leaves unsaved drafts intact when deleting without ID', async () => {
      const draftItem = new TestDbItem(undefined, dbInstance)
      draftItem.setData({ code: 'draft', name: 'Draft Item' })
      expect(await draftItem.delete()).toBe(draftItem)
      expect(draftItem.getData()).toEqual({ code: 'draft', name: 'Draft Item' })
      expect(draftItem.exposeHasChanges()).toBe(true)

      vi.spyOn(CmsDbQuery, 'delete').mockResolvedValueOnce(false)
      const item = new TestDbItem(makeRecord({ id: 55 }), dbInstance)

      await expect(item.delete()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'delete', details: { id: 55 } }
      ])
      expect(item.getId()).toBe(55)
    })

    it('clears local snapshot and unsaved changes when load() does not find a matching record and preserves them on query error', async () => {
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)
      const item = new TestDbItem(makeRecord({ id: 10 }), dbInstance)
      item.setData({ name: 'Unsaved Draft' })
      expect(item.exposeHasChanges()).toBe(true)

      expect(await item.load(999)).toBe(item)
      expect(item.exposeHasData()).toBe(false)
      expect(item.exposeHasChanges()).toBe(false)
      expect(item.getData()).toBeUndefined()
      expect(item.exposeChangedData()).toBeUndefined()

      // Preserves existing snapshot and unsaved changes when load() fails due to a database error
      const preservedRecord = makeRecord({ id: 12, name: 'Preserved' })
      const failingItem = new TestDbItem(preservedRecord, dbInstance)
      failingItem.setData({ name: 'Locally Edited' })
      vi.spyOn(CmsDbQuery, 'findOne').mockRejectedValueOnce(new Error('DB connection lost'))

      await expect(failingItem.load(12)).rejects.toThrow('DB connection lost')
      expect(failingItem.getData()).toEqual({ ...preservedRecord, name: 'Locally Edited' })
      expect(failingItem.exposeHasChanges()).toBe(true)
      expect(failingItem.exposeChangedData()).toEqual({ name: 'Locally Edited' })
    })
  })

  describe('Immutability, security boundaries, multilingual data, and instance isolation', () => {
    it('strips prototype pollution keys in setData() without polluting Object.prototype', async () => {
      const item = new TestDbItem({ id: 10, name: 'Safe Initial' }, dbInstance)
      const maliciousUpdate = JSON.parse(
        '{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"prototype":{"polluted":true},"name":"Safe Update"}'
      ) as Partial<TestItemRecord>

      item.setData(maliciousUpdate)
      expect(item.getData()).toStrictEqual({ id: 10, name: 'Safe Update' })
      expect(await item.toJSONString()).toBe('{"id":10,"name":"Safe Update"}')
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })

    it('does not mutate caller inputs and isolates internal snapshot from returned getData()/toJSON() objects', () => {
      const initial = Object.freeze(makeRecord())
      const patch = Object.freeze({ name: 'Patched' })

      const item = new TestDbItem(initial, dbInstance)
      item.setData(patch)

      const snapshot = item.getData()
      expect(snapshot).toBeDefined()
      if (snapshot) {
        snapshot.name = 'Mutated Externally'
      }

      const changedSnapshot = item.exposeChangedData()
      expect(changedSnapshot).toBeDefined()
      if (changedSnapshot) {
        changedSnapshot.name = 'Mutated Changed Externally'
      }

      expect(item.getData()?.name).toBe('Patched')
      expect(item.exposeChangedData()?.name).toBe('Patched')
      expect(initial.name).toBe('Users Read')
      expect(patch.name).toBe('Patched')
    })

    it('preserves Cyrillic, Vietnamese diacritics, CJK, and Emoji values accurately', async () => {
      const item = new TestDbItem(undefined, dbInstance)
      item.setData({
        code: 'vn_role',
        name: 'Nguyễn Привет 你好 🚀',
        description: 'Học tiếng Việt 👨‍👩‍👧‍👦'
      })

      expect(item.getData()).toEqual({
        code: 'vn_role',
        name: 'Nguyễn Привет 你好 🚀',
        description: 'Học tiếng Việt 👨‍👩‍👧‍👦'
      })
      expect(JSON.parse(await item.toJSONString())).toEqual(item.getData())
    })

    it('keeps state completely isolated across independent item instances and works safely with default SSR databaseInstance', () => {
      const first = new TestDbItem(makeRecord({ id: 1, name: 'First' }), dbInstance)
      const second = new TestDbItem(makeRecord({ id: 2, name: 'Second' }), dbInstance)
      const defaultInstanceItem = new TestDbItem(makeRecord({ id: 3, name: 'SSR Default' }))

      first.setData({ name: 'First Updated' })
      second.reset()

      expect(first.getData()?.name).toBe('First Updated')
      expect(first.getId()).toBe(1)
      expect(second.exposeHasData()).toBe(false)
      expect(second.getData()).toBeUndefined()
      expect(defaultInstanceItem.hasId()).toBe(true)
      expect(defaultInstanceItem.getId()).toBe(3)
      expect(defaultInstanceItem.getName()).toBe('SSR Default')
    })

    it('lazily initializes CmsDbRelation on first getRelation() call and resets its cache on load()/reload()/reset()', async () => {
      const childOne = makeRecord({ id: 101, name: 'Child One' })
      const childTwo = makeRecord({ id: 102, name: 'Child Two' })
      const childThree = makeRecord({ id: 103, name: 'Child Three' })
      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockResolvedValueOnce([childOne, childTwo])
        .mockResolvedValueOnce([childThree])
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makeRecord({ id: 10, name: 'Reloaded' }))

      const relationOptions: CmsDbRelationItemsOptions<typeof testItemsTable, TestDbItem> = {
        key: 'children',
        relationTable: testRelationTable,
        sourceColumn: testRelationTable.sourceId,
        targetColumn: testRelationTable.targetId,
        targetTable: testItemsTable,
        ItemClass: TestDbItem
      }

      // Relation helper is NOT initialized on construction or reset()
      const parentItem = new TestDbItem(makeRecord({ id: 10 }), dbInstance)
      expect(parentItem.exposeRelationInstance()).toBeUndefined()
      parentItem.reset()
      expect(parentItem.exposeRelationInstance()).toBeUndefined()

      // Loading does not eagerly initialize relation helper either
      await parentItem.load(10)
      expect(parentItem.exposeRelationInstance()).toBeUndefined()

      // First getRelation() initializes and memoizes a single CmsDbRelation instance
      const relation = parentItem.exposeGetRelation()
      expect(relation).toBeInstanceOf(CmsDbRelation)
      expect(parentItem.exposeGetRelation()).toBe(relation)

      const firstResult = await relation.getItems(relationOptions)
      expect(firstResult.map(child => child.getId())).toEqual([101, 102])
      expect(relation.has('children')).toBe(true)
      expect(findByRelationSpy).toHaveBeenCalledTimes(1)

      // Failed reload() preserves cached relations atomically alongside data and changedData
      vi.spyOn(CmsDbQuery, 'findOne').mockRejectedValueOnce(new Error('DB temporarily unavailable'))
      await expect(parentItem.reload()).rejects.toThrow('DB temporarily unavailable')
      expect(relation.has('children')).toBe(true)

      // reload() clears relation cache via relation.reset() only after query succeeds
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makeRecord({ id: 10, name: 'Reloaded Again' }))
      await parentItem.reload()
      expect(relation.has('children')).toBe(false)

      const reloadedResult = await relation.getItems(relationOptions)
      expect(reloadedResult.map(child => child.getId())).toEqual([103])
      expect(findByRelationSpy).toHaveBeenCalledTimes(2)

      // reset() clears relation cache
      parentItem.reset()
      expect(relation.has('children')).toBe(false)
      expect(await relation.getItems(relationOptions)).toEqual([])
      expect(findByRelationSpy).toHaveBeenCalledTimes(2)
    })
  })
})
