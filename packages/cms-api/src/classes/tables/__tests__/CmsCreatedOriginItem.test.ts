import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../../media/schema/createdOrigins'
import { CmsCreatedOriginItem } from '../CmsCreatedOriginItem'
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

describe('CmsCreatedOriginItem', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance
  let capturedErrors: Array<{ group?: string, code: string, message?: string }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-01T12:00:00.000Z'))

    mockDb = {} as CmsDb
    dbInstance = new CmsDbInstance()
    vi.spyOn(dbInstance, 'get').mockReturnValue(mockDb)

    capturedErrors = []
    ErrorCenter.addCallback((cause) => {
      capturedErrors.push({
        group: cause.group,
        code: cause.code,
        message: cause.message
      })
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Getters, type narrowing & immutability', () => {
    it('supports empty drafts and exposes cloned snapshots with hasId() type narrowing', async () => {
      const emptyItem = new CmsCreatedOriginItem(undefined, dbInstance)
      expect(emptyItem.hasId()).toBe(false)
      expect(emptyItem.isSystem()).toBe(false)
      expect(emptyItem.getId()).toBeUndefined()
      expect(emptyItem.getCode()).toBeUndefined()
      expect(emptyItem.getName()).toBeUndefined()
      expect(emptyItem.getDescription()).toBeUndefined()
      expect(emptyItem.getSystemStatus()).toBeUndefined()
      expect(emptyItem.getData()).toBeUndefined()
      expect(await emptyItem.toJSONString()).toBe('{}')

      const systemItem = new CmsCreatedOriginItem(makeCreatedOrigin({ code: 'system' }), dbInstance)
      expect(systemItem.isSystem()).toBe(true)

      const paddedSystemItem = new CmsCreatedOriginItem(makeCreatedOrigin({ id: 2, code: '  system  ' }), dbInstance)
      expect(paddedSystemItem.isSystem()).toBe(true)

      const draftSystemItem = new CmsCreatedOriginItem({ code: 'system' }, dbInstance)
      expect(draftSystemItem.hasId()).toBe(false)
      expect(draftSystemItem.isSystem()).toBe(false)

      const invalidIdSystemItem = new CmsCreatedOriginItem(makeCreatedOrigin({ id: 0, code: 'system' }), dbInstance)
      expect(invalidIdSystemItem.hasId()).toBe(false)
      expect(invalidIdSystemItem.isSystem()).toBe(false)

      const data = makeCreatedOrigin()
      const item = new CmsCreatedOriginItem(data, dbInstance)

      expect(item.hasId()).toBe(true)
      expect(item.isSystem()).toBe(false)
      expect(item.getId()).toBe(1)
      expect(item.getCode()).toBe('admin')
      expect(item.getName()).toBe('cms-created_origin-admin')
      expect(item.getDescription()).toBe('cms-created_origin-admin_description')
      expect(item.getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(item.getCreatedAt()).toEqual(data.createdAt)
      expect(item.getUpdatedAt()).toEqual(data.updatedAt)
      expect(await item.toJSONString()).toBe(JSON.stringify(data))

      if (item.hasId()) {
        expectTypeOf(item.getId()).toEqualTypeOf<number>()
        expectTypeOf(item.getCode()).toEqualTypeOf<string>()
        expectTypeOf(item.getName()).toEqualTypeOf<string>()
        expectTypeOf(item.getDescription()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getSystemStatus()).toEqualTypeOf<CmsSystemStatus>()
        expectTypeOf(item.getCreatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(item.getUpdatedAt()).toEqualTypeOf<Date>()

        const snapshot = item.getData()
        snapshot.name = 'Mutated'
        expect(item.getName()).toBe('cms-created_origin-admin')
      }
    })
  })

  describe('CRUD lifecycle (create, update, save, load, loadByCode, reload, delete)', () => {
    it('creates and updates created origin records with normalized fields and synchronous status transitions', async () => {
      const createdRecord = makeCreatedOrigin({
        id: 7,
        code: 'api',
        name: 'API Origin',
        description: null,
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-12-01T12:00:00.000Z'),
        updatedAt: new Date('2026-12-01T12:00:00.000Z')
      })
      const updatedRecord = makeCreatedOrigin({
        id: 7,
        code: 'web-portal',
        name: 'Web Portal',
        description: 'Portal origin',
        systemStatus: CmsSystemStatus.blocked,
        createdAt: createdRecord.createdAt,
        updatedAt: new Date('2026-12-01T13:00:00.000Z')
      })
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(updatedRecord)

      const item = new CmsCreatedOriginItem(undefined, dbInstance)
      await item.setData({
        code: '  api  ',
        name: '  API Origin  ',
        description: '   '
      }).save()

      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        createdOrigins,
        {
          code: 'api',
          name: 'API Origin',
          description: null,
          createdAt: new Date('2026-12-01T12:00:00.000Z'),
          updatedAt: new Date('2026-12-01T12:00:00.000Z')
        },
        CMS_CREATED_ORIGIN_ERROR_GROUP
      )
      expect(item.getId()).toBe(7)
      expect(item.getCode()).toBe('api')
      expect(item.getDescription()).toBeNull()

      vi.setSystemTime(new Date('2026-12-01T13:00:00.000Z'))
      const result = await item.setData({
        code: '  web-portal  ',
        name: '  Web Portal  ',
        description: '  Portal origin  '
      }).block().save()

      expect(result).toBe(item)
      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        createdOrigins,
        expect.anything(),
        {
          code: 'web-portal',
          name: 'Web Portal',
          description: 'Portal origin',
          systemStatus: CmsSystemStatus.blocked,
          updatedAt: new Date('2026-12-01T13:00:00.000Z')
        },
        CMS_CREATED_ORIGIN_ERROR_GROUP
      )
      expect(item.getCode()).toBe('web-portal')
      expect(item.getName()).toBe('Web Portal')
      expect(item.getDescription()).toBe('Portal origin')
      expect(item.getSystemStatus()).toBe(CmsSystemStatus.blocked)
    })

    it('validates code and name via ErrorCenter before hitting the database', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const item = new CmsCreatedOriginItem(makeCreatedOrigin(), unconfiguredDb)

      item.setData({ code: 'bad code' })
      await expect(item.update()).rejects.toThrow('Valid code is required.')

      item.setData({ code: 'valid-code', name: '   ' })
      await expect(item.update()).rejects.toThrow('Valid name is required.')

      expect(getDbSpy).not.toHaveBeenCalled()
      expect(capturedErrors.map(error => `${error.group}:${error.code}`)).toEqual([
        'cms-verification:invalidCode',
        'cms-verification:invalidName'
      ])
    })

    it('loads by ID or code, reloads, checks existence, and deletes the created origin record', async () => {
      const loaded = makeCreatedOrigin({ id: 5, code: 'cli', name: 'CLI Origin' })
      const reloaded = makeCreatedOrigin({ id: 5, code: 'cli', name: 'Reloaded Origin' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(loaded)
        .mockResolvedValueOnce(reloaded)
      const hasSpy = vi.spyOn(CmsDbQuery, 'has').mockResolvedValueOnce(true)
      const deleteSpy = vi.spyOn(CmsDbQuery, 'delete').mockResolvedValueOnce(true)

      const item = new CmsCreatedOriginItem(undefined, dbInstance)
      await item.loadByCode('  cli  ')
      expect(findOneSpy).toHaveBeenCalledTimes(1)
      expect(item.getId()).toBe(5)
      expect(item.getCode()).toBe('cli')
      expect(item.getName()).toBe('CLI Origin')

      expect(await item.existsInDatabase()).toBe(true)
      expect(hasSpy).toHaveBeenCalledTimes(1)

      await item.reload()
      expect(item.getName()).toBe('Reloaded Origin')

      expect(await item.delete()).toBe(item)
      expect(deleteSpy).toHaveBeenCalledTimes(1)
      expect(item.hasId()).toBe(false)
      expect(item.getData()).toBeUndefined()
    })

    it('throws ErrorCenterError when update or delete fails for a missing record', async () => {
      vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(undefined)
      vi.spyOn(CmsDbQuery, 'delete').mockResolvedValueOnce(false)
      const missingItem = new CmsCreatedOriginItem(makeCreatedOrigin({ id: 404 }), dbInstance)

      missingItem.setData({ name: 'Updated' })
      await expect(missingItem.update()).rejects.toThrow(ErrorCenterError)
      await expect(missingItem.delete()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors.map(error => `${error.group}:${error.code}`)).toEqual([
        `${CMS_CREATED_ORIGIN_ERROR_GROUP}:update`,
        `${CMS_CREATED_ORIGIN_ERROR_GROUP}:delete`
      ])
    })

    it('locks the code of a persisted system created origin and forbids deleting it (code === "system")', async () => {
      const updateSpy = vi.spyOn(CmsDbQuery, 'update')
      const deleteSpy = vi.spyOn(CmsDbQuery, 'delete')
      const systemItem = new CmsCreatedOriginItem(makeCreatedOrigin({ id: 1, code: 'system' }), dbInstance)

      updateSpy.mockResolvedValueOnce(makeCreatedOrigin({ id: 1, code: 'system', name: 'Renamed' }))

      systemItem.setData({ code: 'custom', name: 'Renamed' })
      expect(systemItem.getCode()).toBe('system')
      await systemItem.update()
      await expect(systemItem.softDelete().update()).rejects.toThrow(ErrorCenterError)
      await expect(systemItem.delete()).rejects.toThrow(ErrorCenterError)
      expect(updateSpy).toHaveBeenCalledTimes(1)
      expect(deleteSpy).not.toHaveBeenCalled()
      expect(systemItem.hasId()).toBe(true)
      expect(capturedErrors.slice(-2)).toEqual([
        {
          group: CMS_CREATED_ORIGIN_ERROR_GROUP,
          code: 'delete',
          message: 'Failed to delete CMS created origin.'
        },
        {
          group: CMS_CREATED_ORIGIN_ERROR_GROUP,
          code: 'delete',
          message: 'Failed to delete CMS created origin.'
        }
      ])
    })

    it('defaults to useCmsDb().cmsDbInstance when databaseInstance is omitted and loads by ID', async () => {
      const defaultDb = {} as CmsDb
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
      const record = makeCreatedOrigin({ id: 9, code: 'import', name: 'Import Origin' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

      const item = new CmsCreatedOriginItem()
      await item.load(9)

      expect(defaultGetSpy).toHaveBeenCalledTimes(1)
      expect(findOneSpy).toHaveBeenCalledWith(
        defaultDb,
        createdOrigins,
        expect.anything(),
        undefined,
        CMS_CREATED_ORIGIN_ERROR_GROUP
      )
      expect(item.getId()).toBe(9)
      expect(item.getCode()).toBe('import')
      expect(item.activate().getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(item.softDelete().getSystemStatus()).toBe(CmsSystemStatus.deleted)
    })
  })
})
