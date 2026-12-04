import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../media/errors/cmsCreatedOriginErrorCauseList'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { createdOrigins } from '../../../media/schema/createdOrigins'
import { permissions } from '../../../media/schema/permissions'
import { CmsCreatedOriginItem } from '../CmsCreatedOriginItem'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsPermissionItem } from '../CmsPermissionItem'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  type CmsDbCreatedOriginJson,
  type CmsPermission,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 10,
    code: 'users:read',
    name: 'cms-permission-users_read',
    description: 'cms-permission-users_read_description',
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makeCreatedOrigin(overrides: Partial<CmsCreatedOrigin> = {}): CmsCreatedOrigin {
  const now = new Date('2026-11-16T10:00:00.000Z')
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

describe('CmsPermissionItem', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance
  let capturedErrors: Array<{ group?: string, code: string, message?: string }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-02T12:00:00.000Z'))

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
      const emptyItem = new CmsPermissionItem(undefined, dbInstance)
      expect(emptyItem.hasId()).toBe(false)
      expect(emptyItem.getId()).toBeUndefined()
      expect(emptyItem.getCode()).toBeUndefined()
      expect(emptyItem.getName()).toBeUndefined()
      expect(emptyItem.getDescription()).toBeUndefined()
      expect(emptyItem.getCreatedOrigin()).toBeUndefined()
      expect(emptyItem.getSystemStatus()).toBeUndefined()
      expect(emptyItem.getData()).toBeUndefined()
      expect(await emptyItem.toJSONString()).toBe('{}')

      const originRecord = makeCreatedOrigin({ id: 2, code: 'system', name: 'System' })
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(originRecord)

      const data = makePermission({ createdOrigin: 'system' })
      const item = new CmsPermissionItem(data, dbInstance)

      expect(item.hasId()).toBe(true)
      expect(item.getId()).toBe(10)
      expect(item.getCode()).toBe('users:read')
      expect(item.getName()).toBe('cms-permission-users_read')
      expect(item.getDescription()).toBe('cms-permission-users_read_description')
      expect(item.getCreatedOrigin()).toBe('system')
      expect(item.getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(item.getCreatedAt()).toEqual(data.createdAt)
      expect(item.getUpdatedAt()).toEqual(data.updatedAt)
      const json = await item.toJSON()
      expectTypeOf(json).toEqualTypeOf<CmsDbCreatedOriginJson<CmsPermission> | undefined>()
      expect(json).toEqual({
        ...data,
        createdOriginData: originRecord
      })
      expect(await item.toJSONString()).toBe(JSON.stringify({
        ...data,
        createdOriginData: originRecord
      }))

      if (item.hasId()) {
        expectTypeOf(item.getId()).toEqualTypeOf<number>()
        expectTypeOf(item.getCode()).toEqualTypeOf<string>()
        expectTypeOf(item.getName()).toEqualTypeOf<string>()
        expectTypeOf(item.getDescription()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getCreatedOrigin()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getSystemStatus()).toEqualTypeOf<CmsSystemStatus>()
        expectTypeOf(item.getCreatedAt()).toEqualTypeOf<Date>()
        expectTypeOf(item.getUpdatedAt()).toEqualTypeOf<Date>()

        const snapshot = item.getData()
        snapshot.name = 'mutated'
        expect(item.getName()).toBe('cms-permission-users_read')
      }
    })
  })

  describe('CRUD lifecycle & related created origin', () => {
    it('creates and updates permission records with normalized fields and synchronous status transitions', async () => {
      const createdRecord = makePermission({
        id: 12,
        code: 'users:create',
        name: 'Create users',
        description: null,
        createdOrigin: 'admin',
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-12-02T12:00:00.000Z'),
        updatedAt: new Date('2026-12-02T12:00:00.000Z')
      })
      const updatedRecord = makePermission({
        id: 12,
        code: 'users:manage',
        name: 'Manage users',
        description: 'Full access',
        createdOrigin: null,
        systemStatus: CmsSystemStatus.blocked,
        createdAt: createdRecord.createdAt,
        updatedAt: new Date('2026-12-02T13:00:00.000Z')
      })
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(updatedRecord)

      const item = new CmsPermissionItem(undefined, dbInstance)
      await item.setData({
        code: '  users:create  ',
        name: '  Create users  ',
        description: '   ',
        createdOrigin: '  admin  '
      }).save()

      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        permissions,
        {
          code: 'users:create',
          name: 'Create users',
          description: null,
          createdOrigin: 'admin',
          createdAt: new Date('2026-12-02T12:00:00.000Z'),
          updatedAt: new Date('2026-12-02T12:00:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )
      expect(item.getId()).toBe(12)
      expect(item.getCode()).toBe('users:create')
      expect(item.getDescription()).toBeNull()
      expect(item.getCreatedOrigin()).toBe('admin')

      vi.setSystemTime(new Date('2026-12-02T13:00:00.000Z'))
      const result = await item.setData({
        code: '  users:manage  ',
        name: '  Manage users  ',
        description: '  Full access  ',
        createdOrigin: '   '
      }).block().save()

      expect(result).toBe(item)
      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        permissions,
        expect.anything(),
        {
          code: 'users:manage',
          name: 'Manage users',
          description: 'Full access',
          createdOrigin: null,
          systemStatus: CmsSystemStatus.blocked,
          updatedAt: new Date('2026-12-02T13:00:00.000Z')
        },
        CMS_PERMISSION_ERROR_GROUP
      )
      expect(item.getCode()).toBe('users:manage')
      expect(item.getName()).toBe('Manage users')
      expect(item.getDescription()).toBe('Full access')
      expect(item.getCreatedOrigin()).toBeNull()
      expect(item.getSystemStatus()).toBe(CmsSystemStatus.blocked)
    })

    it('validates code and name via ErrorCenter before hitting the database', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const item = new CmsPermissionItem(makePermission(), unconfiguredDb)

      item.setData({ code: 'bad code' })
      await expect(item.update()).rejects.toThrow('Valid code is required.')

      item.setData({ code: 'users:update', name: '   ' })
      await expect(item.update()).rejects.toThrow('Valid name is required.')

      expect(getDbSpy).not.toHaveBeenCalled()
      expect(capturedErrors.map(error => `${error.group}:${error.code}`)).toEqual([
        'cms-verification:invalidCode',
        'cms-verification:invalidName'
      ])
    })

    it('loads by ID or code, reloads, checks existence, resolves createdOrigin, and deletes the permission record', async () => {
      const loaded = makePermission({ id: 5, code: 'roles:read', name: 'Read roles', createdOrigin: 'admin' })
      const originRecord = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin Panel' })
      const reloaded = makePermission({ id: 5, code: 'roles:read', name: 'Reloaded roles', createdOrigin: 'admin' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(loaded)
        .mockResolvedValueOnce(originRecord)
        .mockResolvedValueOnce(reloaded)
      const hasSpy = vi.spyOn(CmsDbQuery, 'has').mockResolvedValueOnce(true)
      const deleteSpy = vi.spyOn(CmsDbQuery, 'delete').mockResolvedValueOnce(true)

      const item = new CmsPermissionItem(undefined, dbInstance)
      await item.loadByCode('  roles:read  ')
      expect(findOneSpy).toHaveBeenCalledTimes(1)
      expect(item.getId()).toBe(5)
      expect(item.getCode()).toBe('roles:read')
      expect(item.getName()).toBe('Read roles')

      const originItem = await item.getCreatedOriginItem()
      expect(originItem).toBeInstanceOf(CmsCreatedOriginItem)
      expect(await item.getCreatedOriginData()).toEqual(originRecord)
      expect(findOneSpy).toHaveBeenCalledTimes(2)
      expect(findOneSpy).toHaveBeenNthCalledWith(
        2,
        mockDb,
        createdOrigins,
        expect.anything(),
        undefined,
        CMS_CREATED_ORIGIN_ERROR_GROUP
      )

      expect(await item.existsInDatabase()).toBe(true)
      expect(hasSpy).toHaveBeenCalledTimes(1)

      await item.reload()
      expect(item.getName()).toBe('Reloaded roles')

      expect(await item.delete()).toBe(item)
      expect(deleteSpy).toHaveBeenCalledTimes(1)
      expect(item.hasId()).toBe(false)
      expect(item.getData()).toBeUndefined()
      expect(await item.getCreatedOriginItem()).toBeUndefined()
    })

    it('throws ErrorCenterError when update or delete fails for a missing record', async () => {
      vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(undefined)
      vi.spyOn(CmsDbQuery, 'delete').mockResolvedValueOnce(false)
      const missingItem = new CmsPermissionItem(makePermission({ id: 404 }), dbInstance)

      missingItem.setData({ name: 'Updated' })
      await expect(missingItem.update()).rejects.toThrow(ErrorCenterError)
      await expect(missingItem.delete()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors.map(error => `${error.group}:${error.code}`)).toEqual([
        `${CMS_PERMISSION_ERROR_GROUP}:update`,
        `${CMS_PERMISSION_ERROR_GROUP}:delete`
      ])
    })

    it('defaults to useCmsDb().cmsDbInstance when databaseInstance is omitted and loads by ID', async () => {
      const defaultDb = {} as CmsDb
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
      const record = makePermission({ id: 9, code: 'settings:edit', name: 'Edit settings' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

      const item = new CmsPermissionItem()
      await item.load(9)

      expect(defaultGetSpy).toHaveBeenCalledTimes(1)
      expect(findOneSpy).toHaveBeenCalledWith(
        defaultDb,
        permissions,
        expect.anything(),
        undefined,
        CMS_PERMISSION_ERROR_GROUP
      )
      expect(item.getId()).toBe(9)
      expect(item.getCode()).toBe('settings:edit')
      expect(item.activate().getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(item.softDelete().getSystemStatus()).toBe(CmsSystemStatus.deleted)
    })
  })

  describe('Security boundaries, Unicode, immutability & instance isolation', () => {
    it('omits createdOriginData in toJSON() when createdOrigin is null and strips forbidden/prototype keys in setData()', async () => {
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
      const record = Object.freeze(makePermission({
        id: 15,
        code: 'posts:publish',
        name: 'Публикация / Xuất bản 🚀',
        description: 'Học tiếng Việt & кириллица',
        createdOrigin: null
      }))

      const item = new CmsPermissionItem(record, dbInstance)
      const json = await item.toJSON()
      expect(json).toEqual(record)
      expect(json && 'createdOriginData' in json).toBe(false)
      expect(findOneSpy).not.toHaveBeenCalled()

      const maliciousPatch = JSON.parse(
        '{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"prototype":{"polluted":true},"id":999,"name":"Обновлённое право / Quyền mới"}'
      ) as Partial<CmsPermission>

      item.setData(maliciousPatch)
      expect(item.getId()).toBe(15)
      expect(item.getName()).toBe('Обновлённое право / Quyền mới')
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
      expect(record.name).toBe('Публикация / Xuất bản 🚀')
    })

    it('keeps state and createdOrigin cache completely isolated across instances', async () => {
      const adminOrigin = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin' })
      const apiOrigin = makeCreatedOrigin({ id: 4, code: 'api', name: 'API' })
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(adminOrigin)
        .mockResolvedValueOnce(apiOrigin)

      const first = new CmsPermissionItem(makePermission({ id: 1, code: 'a:read', createdOrigin: 'admin' }), dbInstance)
      const second = new CmsPermissionItem(makePermission({ id: 2, code: 'b:read', createdOrigin: 'api' }), dbInstance)

      expect((await first.getCreatedOriginData())?.name).toBe('Admin')
      expect((await second.getCreatedOriginData())?.name).toBe('API')

      first.setData({ name: 'First Edited' })
      second.reset()

      expect(first.getName()).toBe('First Edited')
      expect((await first.getCreatedOriginData())?.name).toBe('Admin')
      expect(second.hasId()).toBe(false)
      expect(await second.getCreatedOriginData()).toBeUndefined()
    })
  })
})
