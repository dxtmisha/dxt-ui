import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../media/errors/cmsCreatedOriginErrorCauseList'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { createdOrigins } from '../../../media/schema/createdOrigins'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsCreatedOriginItem } from '../../tables/CmsCreatedOriginItem'
import { CmsDbCreatedOriginAbstract } from '../CmsDbCreatedOriginAbstract'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  type CmsDbCreatedOriginData,
  type CmsDbCreatedOriginJson,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

const createdOriginItemsTable = pgTable('test_created_origin_items', {
  id: serial('id').primaryKey(),
  createdOrigin: text('created_origin'),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

interface TestOriginRecord extends CmsDbCreatedOriginData {
  createdOrigin: string | null
}

class TestCreatedOriginEntity extends CmsDbCreatedOriginAbstract<
  typeof createdOriginItemsTable,
  TestOriginRecord
> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(
    data?: Partial<TestOriginRecord>,
    databaseInstance?: CmsDbInstance
  ) {
    super(createdOriginItemsTable, data, databaseInstance)
  }
}

function makeRecord(
  overrides: Partial<TestOriginRecord> = {}
): TestOriginRecord {
  const now = new Date('2026-06-15T08:30:00.000Z')
  return {
    id: 10,
    createdOrigin: 'admin',
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makeOriginRecord(overrides: Partial<CmsCreatedOrigin> = {}): CmsCreatedOrigin {
  const now = new Date('2026-06-15T08:30:00.000Z')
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

describe('CmsDbCreatedOriginAbstract', () => {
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

  describe('Standard functional requirements (Getters, type narrowing & related CmsCreatedOriginItem)', () => {
    it('exposes createdOrigin getter and narrows it to string | null via hasId()', () => {
      const emptyItem = new TestCreatedOriginEntity(undefined, dbInstance)
      expect(emptyItem.getCreatedOrigin()).toBeUndefined()
      expect(emptyItem.isSystem()).toBe(false)

      const nullOrigin = new TestCreatedOriginEntity(makeRecord({ createdOrigin: null }), dbInstance)
      expect(nullOrigin.getCreatedOrigin()).toBeNull()
      expect(nullOrigin.isSystem()).toBe(false)

      const adminOrigin = new TestCreatedOriginEntity(makeRecord({ createdOrigin: 'admin' }), dbInstance)
      expect(adminOrigin.isSystem()).toBe(false)

      const filledItem = new TestCreatedOriginEntity(makeRecord({ createdOrigin: 'system' }), dbInstance)
      expect(filledItem.getCreatedOrigin()).toBe('system')
      expect(filledItem.isSystem()).toBe(true)

      const paddedSystemOrigin = new TestCreatedOriginEntity(makeRecord({ createdOrigin: '  system  ' }), dbInstance)
      expect(paddedSystemOrigin.isSystem()).toBe(true)

      const uppercaseOrigin = new TestCreatedOriginEntity(makeRecord({ createdOrigin: 'SYSTEM' }), dbInstance)
      expect(uppercaseOrigin.isSystem()).toBe(false)

      const whitespaceCodeOrigin = new TestCreatedOriginEntity(makeRecord({ createdOrigin: 'system admin' }), dbInstance)
      expect(whitespaceCodeOrigin.isSystem()).toBe(false)

      const draftSystemOrigin = new TestCreatedOriginEntity(undefined, dbInstance)
      draftSystemOrigin.setData({ createdOrigin: 'system' })
      expect(draftSystemOrigin.hasId()).toBe(false)
      expect(draftSystemOrigin.isSystem()).toBe(false)
      expect(draftSystemOrigin.getCreatedOrigin()).toBe('system')
      draftSystemOrigin.setData({ createdOrigin: 'admin' })
      expect(draftSystemOrigin.isSystem()).toBe(false)
      expect(draftSystemOrigin.getCreatedOrigin()).toBe('admin')
      draftSystemOrigin.setData({ createdOrigin: 'system' })
      expect(draftSystemOrigin.isSystem()).toBe(false)
      draftSystemOrigin.reset()
      expect(draftSystemOrigin.isSystem()).toBe(false)

      const invalidIdSystemOrigin = new TestCreatedOriginEntity(makeRecord({ id: 0, createdOrigin: 'system' }), dbInstance)
      expect(invalidIdSystemOrigin.hasId()).toBe(false)
      expect(invalidIdSystemOrigin.isSystem()).toBe(false)

      if (filledItem.hasId()) {
        expectTypeOf(filledItem.getCreatedOrigin()).toEqualTypeOf<string | null>()
        expectTypeOf(filledItem.getSystemStatus()).toEqualTypeOf<CmsSystemStatus>()
        expectTypeOf(filledItem.getCreatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(filledItem.getUpdatedAt()).toEqualTypeOf<Date>()
      }
    })

    it('loads and caches related CmsCreatedOriginItem and record data, invalidating cache on code change or reset()', async () => {
      const adminOrigin = makeOriginRecord({ id: 3, code: 'admin', name: 'Admin Panel' })
      const apiOrigin = makeOriginRecord({ id: 4, code: 'api', name: 'API' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockResolvedValueOnce(apiOrigin)
        .mockResolvedValueOnce(undefined)

      const item = new TestCreatedOriginEntity(makeRecord({ createdOrigin: '  admin  ' }), dbInstance)
      const firstOriginItem = await item.getCreatedOriginItem()
      const cachedOriginItem = await item.getCreatedOriginItem()
      const cachedOriginData = await item.getCreatedOriginData()

      expect(firstOriginItem).toBeInstanceOf(CmsCreatedOriginItem)
      expect(cachedOriginItem).toBe(firstOriginItem)
      expect(cachedOriginData).toEqual(adminOrigin)
      expect(findOneSpy).toHaveBeenCalledTimes(1)
      expect(findOneSpy).toHaveBeenCalledWith(
        mockDb,
        createdOrigins,
        expect.anything(),
        undefined,
        CMS_CREATED_ORIGIN_ERROR_GROUP
      )

      // Changing createdOrigin invalidates cache and fetches the new origin
      item.setData({ createdOrigin: 'api' })
      const nextOriginData = await item.getCreatedOriginData()
      expect(nextOriginData).toEqual(apiOrigin)
      expect(findOneSpy).toHaveBeenCalledTimes(2)

      // Mutating getCreatedOriginData() snapshot does not mutate cached origin item
      if (nextOriginData) {
        nextOriginData.name = 'Mutated'
      }
      expect((await item.getCreatedOriginData())?.name).toBe('API')
      expect(findOneSpy).toHaveBeenCalledTimes(2)

      // Changing createdOrigin to blank or invalid code clears cache without DB lookup
      item.setData({ createdOrigin: 'invalid code' })
      expect(await item.getCreatedOriginItem()).toBeUndefined()
      expect(await item.getCreatedOriginData()).toBeUndefined()
      expect(findOneSpy).toHaveBeenCalledTimes(2)

      // Reset clears cache and snapshot
      item.setData({ createdOrigin: 'admin' })
      item.reset()
      expect(await item.getCreatedOriginItem()).toBeUndefined()
      expect(await item.getCreatedOriginData()).toBeUndefined()
      expect(findOneSpy).toHaveBeenCalledTimes(2)

      // Missing origin in DB clears cache and returns undefined
      item.setData({ createdOrigin: 'missing' })
      expect(await item.getCreatedOriginItem()).toBeUndefined()
      expect(findOneSpy).toHaveBeenCalledTimes(3)
    })

    it('returns undefined from getCreatedOriginItem() and getCreatedOriginData() without querying DB when createdOrigin is null, undefined, blank, or contains whitespace', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')

      const emptyItem = new TestCreatedOriginEntity(undefined, unconfiguredDb)
      const nullItem = new TestCreatedOriginEntity(makeRecord({ createdOrigin: null }), unconfiguredDb)
      const blankItem = new TestCreatedOriginEntity(makeRecord({ createdOrigin: '   \t\n  ' }), unconfiguredDb)
      const invalidCodeItem = new TestCreatedOriginEntity(makeRecord({ createdOrigin: 'bad code' }), unconfiguredDb)

      expect(await emptyItem.getCreatedOriginItem()).toBeUndefined()
      expect(await emptyItem.getCreatedOriginData()).toBeUndefined()
      expect(await nullItem.getCreatedOriginItem()).toBeUndefined()
      expect(await nullItem.getCreatedOriginData()).toBeUndefined()
      expect(await blankItem.getCreatedOriginItem()).toBeUndefined()
      expect(await blankItem.getCreatedOriginData()).toBeUndefined()
      expect(await invalidCodeItem.getCreatedOriginItem()).toBeUndefined()
      expect(await invalidCodeItem.getCreatedOriginData()).toBeUndefined()
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(findOneSpy).not.toHaveBeenCalled()
    })

    it('includes resolved createdOriginData in toJSON() and toJSONString() and omits it when empty or unresolved', async () => {
      const adminOrigin = makeOriginRecord({ id: 3, code: 'admin', name: 'Admin Panel' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockResolvedValueOnce(undefined)

      const emptyItem = new TestCreatedOriginEntity(undefined, dbInstance)
      expect(await emptyItem.toJSON()).toBeUndefined()
      expect(await emptyItem.toJSONString()).toBe('{}')
      expect(findOneSpy).not.toHaveBeenCalled()

      const record = makeRecord({ createdOrigin: 'admin' })
      const item = new TestCreatedOriginEntity(record, dbInstance)
      const json = await item.toJSON()

      expectTypeOf(json).toEqualTypeOf<CmsDbCreatedOriginJson<TestOriginRecord> | undefined>()
      expect(json).toEqual({
        ...record,
        createdOriginData: adminOrigin
      })
      expect(await item.toJSONString()).toBe(JSON.stringify({
        ...record,
        createdOriginData: adminOrigin
      }))
      expect(findOneSpy).toHaveBeenCalledTimes(1)

      // Mutating createdOriginData snapshot does not mutate cached origin item
      if (json?.createdOriginData) {
        json.createdOriginData.name = 'Mutated'
      }
      expect((await item.toJSON())?.createdOriginData?.name).toBe('Admin Panel')
      expect(findOneSpy).toHaveBeenCalledTimes(1)

      // Null createdOrigin omits createdOriginData without hitting DB
      const nullRecord = makeRecord({ createdOrigin: null })
      const nullItem = new TestCreatedOriginEntity(nullRecord, dbInstance)
      const nullJson = await nullItem.toJSON()
      expect(nullJson).toEqual(nullRecord)
      expect(nullJson && 'createdOriginData' in nullJson).toBe(false)
      expect(findOneSpy).toHaveBeenCalledTimes(1)

      // Missing createdOrigin in DB omits createdOriginData
      const missingRecord = makeRecord({ createdOrigin: 'missing' })
      const missingItem = new TestCreatedOriginEntity(missingRecord, dbInstance)
      const missingJson = await missingItem.toJSON()
      expect(missingJson).toEqual(missingRecord)
      expect(missingJson && 'createdOriginData' in missingJson).toBe(false)
      expect(findOneSpy).toHaveBeenCalledTimes(2)
    })
  })

  describe('Validation, normalization, error routing, and isolation', () => {
    it('normalizes createdOrigin in both create and update payloads while preserving inherited systemStatus validators', () => {
      const item = new TestCreatedOriginEntity(makeRecord(), dbInstance)

      expect(item.buildCreateValues({
        createdOrigin: '  admin  ',
        systemStatus: 'invalid' as CmsSystemStatus
      })).toStrictEqual({
        createdOrigin: 'admin',
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildCreateValues({
        createdOrigin: '   '
      })).toStrictEqual({
        createdOrigin: null,
        createdAt: new Date('2026-06-15T08:30:00.000Z'),
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildUpdateValues({
        createdOrigin: '  api  ',
        systemStatus: 'invalid' as CmsSystemStatus
      })).toStrictEqual({
        createdOrigin: 'api',
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildUpdateValues({ createdOrigin: '   ' })).toStrictEqual({
        createdOrigin: null,
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildUpdateValues({ createdOrigin: null })).toStrictEqual({
        createdOrigin: null,
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })

      expect(item.buildUpdateValues({ createdOrigin: 123 as unknown as string })).toStrictEqual({
        createdOrigin: null,
        updatedAt: new Date('2026-06-15T08:30:00.000Z')
      })
    })

    it('isolates cached CmsCreatedOriginItem across instances and propagates DB errors without poisoning cache', async () => {
      const adminOrigin = makeOriginRecord({ id: 3, code: 'admin', name: 'Admin' })
      const apiOrigin = makeOriginRecord({ id: 4, code: 'api', name: 'API' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockRejectedValueOnce(new Error('DB failure'))
        .mockResolvedValueOnce(apiOrigin)

      const first = new TestCreatedOriginEntity(makeRecord({ createdOrigin: 'admin' }), dbInstance)
      const second = new TestCreatedOriginEntity(makeRecord({ createdOrigin: 'api' }), dbInstance)

      const firstOrigin = await first.getCreatedOriginItem()
      expect(firstOrigin?.getCode()).toBe('admin')

      await expect(second.getCreatedOriginItem()).rejects.toThrow('DB failure')

      // Retrying after a DB failure queries DB again and caches the valid result
      const secondOrigin = await second.getCreatedOriginItem()
      expect(secondOrigin?.getCode()).toBe('api')
      expect(secondOrigin).not.toBe(firstOrigin)
      expect(findOneSpy).toHaveBeenCalledTimes(3)

      // Resetting second instance does not affect first instance cache
      second.reset()
      expect(await first.getCreatedOriginItem()).toBe(firstOrigin)
      expect(findOneSpy).toHaveBeenCalledTimes(3)
    })

    it('does not cache stale in-flight createdOriginItem when reset() runs before lookup resolves', async () => {
      let resolveOrigin!: (record: CmsCreatedOrigin | undefined) => void
      const pendingLookup = new Promise<CmsCreatedOrigin | undefined>((resolve) => {
        resolveOrigin = resolve
      })
      const adminOrigin = makeOriginRecord({ id: 3, code: 'admin', name: 'Admin' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockReturnValueOnce(pendingLookup)
        .mockResolvedValueOnce(adminOrigin)

      const item = new TestCreatedOriginEntity(makeRecord({ createdOrigin: 'admin' }), dbInstance)
      const inFlight = item.getCreatedOriginItem()

      // Reset while query is still pending
      item.reset()
      resolveOrigin(adminOrigin)

      const staleOrigin = await inFlight
      expect(staleOrigin?.getCode()).toBe('admin')

      // Re-populating createdOrigin must query DB again rather than reading a poisoned cache
      item.setData({ createdOrigin: 'admin' })
      expect((await item.getCreatedOriginItem())?.getCode()).toBe('admin')
      expect(findOneSpy).toHaveBeenCalledTimes(2)
    })

    it('forbids updating persisted system records (isSystem() === true) and ignores setData() mutations on them', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const updateSpy = vi.spyOn(CmsDbQuery, 'update')

      const systemItem = new TestCreatedOriginEntity(makeRecord({ id: 1, createdOrigin: 'system' }), unconfiguredDb)

      // setData() cannot overwrite createdOrigin or any other field on a persisted system record
      expect(systemItem.setData({ createdOrigin: 'admin' })).toBe(systemItem)
      expect(systemItem.getCreatedOrigin()).toBe('system')
      expect(systemItem.isSystem()).toBe(true)

      await expect(systemItem.update()).rejects.toThrow(ErrorCenterError)
      await expect(systemItem.save()).rejects.toThrow(ErrorCenterError)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(updateSpy).not.toHaveBeenCalled()

      // Non-system persisted records still update normally
      const adminItem = new TestCreatedOriginEntity(makeRecord({ id: 2, createdOrigin: 'admin' }), dbInstance)
      const updatedRecord = makeRecord({ id: 2, createdOrigin: 'api' })
      updateSpy.mockResolvedValueOnce(updatedRecord)

      await adminItem.setData({ createdOrigin: 'api' }).update()
      expect(updateSpy).toHaveBeenCalledTimes(1)
      expect(adminItem.getCreatedOrigin()).toBe('api')
    })

    it('forbids deleting persisted system records (isSystem() === true) while allowing non-system deletes', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const deleteSpy = vi.spyOn(CmsDbQuery, 'delete')

      const systemItem = new TestCreatedOriginEntity(makeRecord({ id: 1, createdOrigin: 'system' }), unconfiguredDb)
      await expect(systemItem.delete()).rejects.toThrow(ErrorCenterError)
      expect(systemItem.hasId()).toBe(true)
      expect(getDbSpy).not.toHaveBeenCalled()
      expect(deleteSpy).not.toHaveBeenCalled()

      const adminItem = new TestCreatedOriginEntity(makeRecord({ id: 2, createdOrigin: 'admin' }), dbInstance)
      deleteSpy.mockResolvedValueOnce(true)

      await expect(adminItem.delete()).resolves.toBe(adminItem)
      expect(deleteSpy).toHaveBeenCalledTimes(1)
      expect(adminItem.hasId()).toBe(false)
    })
  })
})
