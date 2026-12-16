import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../media/errors/cmsCreatedOriginErrorCauseList'
import { CMS_ROLE_ERROR_GROUP } from '../../../media/errors/cmsRoleErrorCauseList'
import { createdOrigins } from '../../../media/schema/createdOrigins'
import { permissions } from '../../../media/schema/permissions'
import { rolePermissions } from '../../../media/schema/rolePermissions'
import { roles } from '../../../media/schema/roles'
import { CmsCreatedOriginItem } from '../CmsCreatedOriginItem'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsPermissionItem } from '../CmsPermissionItem'
import { CmsRoleItem } from '../CmsRoleItem'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  type CmsPermission,
  type CmsRole,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../../types/cmsRoleTypes'

function makeRole(overrides: Partial<CmsRole> = {}): CmsRole {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 2,
    code: 'admin',
    name: 'cms-role-admin',
    description: 'cms-role-admin_description',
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

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 10,
    code: 'users:read',
    name: 'View users',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('CmsRoleItem', () => {
  let mockDb: CmsDb
  let databaseInstance: CmsDbInstance
  let capturedErrors: Array<{ group?: string, code: string, message?: string }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-02T12:00:00.000Z'))

    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance()
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)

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
      const emptyItem = new CmsRoleItem(undefined, databaseInstance)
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
      const assignedPermission = makePermission({ id: 10, code: 'users:read' })
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(originRecord)
      vi.spyOn(CmsDbQuery, 'findByRelation').mockResolvedValueOnce([assignedPermission])

      const roleData = makeRole({ createdOrigin: 'system' })
      const item = new CmsRoleItem(roleData, databaseInstance)

      expect(item.hasId()).toBe(true)
      expect(item.getId()).toBe(2)
      expect(item.getCode()).toBe('admin')
      expect(item.getName()).toBe('cms-role-admin')
      expect(item.getDescription()).toBe('cms-role-admin_description')
      expect(item.getCreatedOrigin()).toBe('system')
      expect(item.getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(item.getCreatedAt()).toEqual(roleData.createdAt)
      expect(item.getUpdatedAt()).toEqual(roleData.updatedAt)

      const json = await item.toJSON()
      expectTypeOf(json).toEqualTypeOf<CmsRoleJson | undefined>()
      expect(json).toEqual({
        ...roleData,
        createdOriginData: originRecord,
        permissions: [assignedPermission.code],
        permissionsData: [assignedPermission]
      })
      expect(await item.toJSONString()).toBe(JSON.stringify({
        ...roleData,
        createdOriginData: originRecord,
        permissions: [assignedPermission.code],
        permissionsData: [assignedPermission]
      }))

      // Mutating toJSON().permissionsData snapshot does not corrupt cached permission items
      if (json?.permissionsData[0]) {
        json.permissionsData[0].name = 'Mutated Permission'
      }
      expect((await item.toJSON())?.permissionsData[0]?.name).toBe('View users')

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
        expect(item.getName()).toBe('cms-role-admin')
      }
    })
  })

  describe('CRUD lifecycle & related created origin', () => {
    it('creates and updates role records with normalized fields and synchronous status transitions', async () => {
      const createdRecord = makeRole({
        id: 12,
        code: 'content-editor',
        name: 'Content Editor',
        description: null,
        createdOrigin: 'admin',
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-12-02T12:00:00.000Z'),
        updatedAt: new Date('2026-12-02T12:00:00.000Z')
      })
      const updatedRecord = makeRole({
        id: 12,
        code: 'content-admin',
        name: 'Content Admin',
        description: 'Manages editorial content',
        createdOrigin: null,
        systemStatus: CmsSystemStatus.blocked,
        createdAt: createdRecord.createdAt,
        updatedAt: new Date('2026-12-02T13:00:00.000Z')
      })
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(updatedRecord)

      const item = new CmsRoleItem(undefined, databaseInstance)
      await item.setData({
        code: '  content-editor  ',
        name: '  Content Editor  ',
        description: '   ',
        createdOrigin: '  admin  '
      }).save()

      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        roles,
        {
          code: 'content-editor',
          name: 'Content Editor',
          description: null,
          createdOrigin: 'admin',
          createdAt: new Date('2026-12-02T12:00:00.000Z'),
          updatedAt: new Date('2026-12-02T12:00:00.000Z')
        },
        CMS_ROLE_ERROR_GROUP
      )
      expect(item.getId()).toBe(12)
      expect(item.getCode()).toBe('content-editor')
      expect(item.getDescription()).toBeNull()
      expect(item.getCreatedOrigin()).toBe('admin')

      vi.setSystemTime(new Date('2026-12-02T13:00:00.000Z'))
      const result = await item.setData({
        code: '  content-admin  ',
        name: '  Content Admin  ',
        description: '  Manages editorial content  ',
        createdOrigin: '   '
      }).block().save()

      expect(result).toBe(item)
      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        roles,
        expect.anything(),
        {
          code: 'content-admin',
          name: 'Content Admin',
          description: 'Manages editorial content',
          createdOrigin: null,
          systemStatus: CmsSystemStatus.blocked,
          updatedAt: new Date('2026-12-02T13:00:00.000Z')
        },
        CMS_ROLE_ERROR_GROUP
      )
      expect(item.getCode()).toBe('content-admin')
      expect(item.getName()).toBe('Content Admin')
      expect(item.getDescription()).toBe('Manages editorial content')
      expect(item.getCreatedOrigin()).toBeNull()
      expect(item.getSystemStatus()).toBe(CmsSystemStatus.blocked)
    })

    it('validates code and name via ErrorCenter before hitting the database', async () => {
      const unconfiguredDatabase = new CmsDbInstance()
      const getDatabaseSpy = vi.spyOn(unconfiguredDatabase, 'get')
      const item = new CmsRoleItem(makeRole(), unconfiguredDatabase)

      item.setData({ code: 'bad code' })
      await expect(item.update()).rejects.toThrow('Valid code is required.')

      item.setData({ code: 'moderator', name: '   ' })
      await expect(item.update()).rejects.toThrow('Valid name is required.')

      expect(getDatabaseSpy).not.toHaveBeenCalled()
      expect(capturedErrors.map(error => `${error.group}:${error.code}`)).toEqual([
        'cms-verification:invalidCode',
        'cms-verification:invalidName'
      ])
    })

    it('loads by ID or code, reloads, checks existence, resolves createdOrigin, and deletes the role record', async () => {
      const loadedRecord = makeRole({ id: 5, code: 'editor', name: 'Editor', createdOrigin: 'admin' })
      const originRecord = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin Panel' })
      const reloadedRecord = makeRole({ id: 5, code: 'editor', name: 'Reloaded Editor', createdOrigin: 'admin' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(loadedRecord)
        .mockResolvedValueOnce(originRecord)
        .mockResolvedValueOnce(reloadedRecord)
      const hasSpy = vi.spyOn(CmsDbQuery, 'has').mockResolvedValueOnce(true)
      const deleteSpy = vi.spyOn(CmsDbQuery, 'delete').mockResolvedValueOnce(true)

      const item = new CmsRoleItem(undefined, databaseInstance)
      await item.loadByCode('  editor  ')
      expect(findOneSpy).toHaveBeenCalledTimes(1)
      expect(item.getId()).toBe(5)
      expect(item.getCode()).toBe('editor')
      expect(item.getName()).toBe('Editor')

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
      expect(item.getName()).toBe('Reloaded Editor')

      expect(await item.delete()).toBe(item)
      expect(deleteSpy).toHaveBeenCalledTimes(1)
      expect(item.hasId()).toBe(false)
      expect(item.getData()).toBeUndefined()
      expect(await item.getCreatedOriginItem()).toBeUndefined()
    })

    it('throws ErrorCenterError when update or delete fails for a missing record', async () => {
      vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(undefined)
      vi.spyOn(CmsDbQuery, 'delete').mockResolvedValueOnce(false)
      const missingItem = new CmsRoleItem(makeRole({ id: 404 }), databaseInstance)

      missingItem.setData({ name: 'Updated' })
      await expect(missingItem.update()).rejects.toThrow(ErrorCenterError)
      await expect(missingItem.delete()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors.map(error => `${error.group}:${error.code}`)).toEqual([
        `${CMS_ROLE_ERROR_GROUP}:update`,
        `${CMS_ROLE_ERROR_GROUP}:delete`
      ])
    })

    it('defaults to useCmsDb().cmsDbInstance when databaseInstance is omitted and loads by ID', async () => {
      const defaultDb = {} as CmsDb
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
      const roleRecord = makeRole({ id: 9, code: 'viewer', name: 'Viewer' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(roleRecord)

      const item = new CmsRoleItem()
      await item.load(9)

      expect(defaultGetSpy).toHaveBeenCalledTimes(1)
      expect(findOneSpy).toHaveBeenCalledWith(
        defaultDb,
        roles,
        expect.anything(),
        undefined,
        CMS_ROLE_ERROR_GROUP
      )
      expect(item.getId()).toBe(9)
      expect(item.getCode()).toBe('viewer')
      expect(item.activate().getSystemStatus()).toBe(CmsSystemStatus.active)
      expect(item.softDelete().getSystemStatus()).toBe(CmsSystemStatus.deleted)
    })
  })

  describe('Permission items & permission checks', () => {
    it('returns empty array and false without querying the database when role ID is missing or permission code is invalid', async () => {
      const executeSpy = vi.spyOn(CmsDbQuery, 'execute')
      const emptyItem = new CmsRoleItem(undefined, databaseInstance)
      const persistedItem = new CmsRoleItem(makeRole({ id: 2 }), databaseInstance)

      expect(await emptyItem.getPermissionItems()).toEqual([])
      expect(await emptyItem.getPermissionData()).toEqual([])
      expect(await emptyItem.hasPermission('users:read')).toBe(false)
      expect(await persistedItem.hasPermission('   ')).toBe(false)
      expect(await persistedItem.hasPermission('bad code')).toBe(false)
      expect(executeSpy).not.toHaveBeenCalled()
    })

    it('loads and caches CmsPermissionItem list, reuses cache in hasPermission(), and invalidates cache on reload(), load(), loadByCode(), and reset()', async () => {
      const readPermission = makePermission({ id: 10, code: 'users:read' })
      const createPermission = makePermission({ id: 11, code: 'users:create' })
      const deletePermission = makePermission({ id: 12, code: 'users:delete' })
      const orderBy = vi.fn()
        .mockResolvedValueOnce([
          { record: readPermission },
          { record: createPermission }
        ])
        .mockResolvedValueOnce([
          { record: deletePermission }
        ])
        .mockResolvedValueOnce([])
      const where = vi.fn(() => ({ orderBy }))
      const innerJoin = vi.fn(() => ({ where }))
      const from = vi.fn(() => ({ innerJoin }))
      const select = vi.fn(() => ({ from }))
      const queryDatabase = { select } as unknown as CmsDb

      vi.spyOn(databaseInstance, 'get').mockReturnValue(queryDatabase)
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(makeRole({ id: 2, code: 'admin' }))
        .mockResolvedValueOnce(makeRole({ id: 3, code: 'viewer' }))

      const item = new CmsRoleItem(makeRole({ id: 2 }), databaseInstance)
      const firstList = await item.getPermissionItems()
      const cachedList = await item.getPermissionItems()

      expect(firstList).toHaveLength(2)
      expect(firstList[0]).toBeInstanceOf(CmsPermissionItem)
      expect(firstList[0]?.getCode()).toBe('users:read')
      expect(firstList[1]?.getCode()).toBe('users:create')
      expect(cachedList).toEqual(firstList)
      expect(cachedList).not.toBe(firstList)
      expect(select).toHaveBeenCalledTimes(1)
      expect(select).toHaveBeenCalledWith({ record: permissions })
      expect(from).toHaveBeenCalledWith(rolePermissions)
      expect(innerJoin).toHaveBeenCalledWith(permissions, expect.anything())

      // Mutating returned array does not mutate internal cache
      firstList.pop()
      expect(await item.getPermissionItems()).toHaveLength(2)

      // getPermissionData() reuses cached items and returns cloned snapshots
      const permissionData = await item.getPermissionData()
      expect(permissionData).toEqual([readPermission, createPermission])
      expect(select).toHaveBeenCalledTimes(1)
      if (permissionData[0]) {
        permissionData[0].name = 'Mutated'
      }
      expect((await item.getPermissionData())[0]?.name).toBe('View users')

      // hasPermission() reuses cached permission items without extra DB queries
      expect(await item.hasPermission('  users:read  ')).toBe(true)
      expect(await item.hasPermission('users:delete')).toBe(false)
      expect(select).toHaveBeenCalledTimes(1)

      // reload() clears cached permissions and reloads on next access
      await item.reload()
      expect(await item.hasPermission('users:delete')).toBe(true)
      expect(await item.hasPermission('users:read')).toBe(false)
      expect(select).toHaveBeenCalledTimes(2)

      // loadByCode() clears cached permissions and caches empty result
      await item.loadByCode('viewer')
      expect(await item.getPermissionItems()).toEqual([])
      expect(await item.getPermissionItems()).toEqual([])
      expect(select).toHaveBeenCalledTimes(3)

      // reset() clears cached permissions without querying DB
      item.reset()
      expect(await item.getPermissionItems()).toEqual([])
      expect(select).toHaveBeenCalledTimes(3)
    })

    it('routes database errors from getPermissionItems() through ErrorCenterThrow without poisoning cache', async () => {
      const readPermission = makePermission({ id: 10, code: 'users:read' })
      const orderBy = vi.fn()
        .mockRejectedValueOnce(new Error('Database failure'))
        .mockResolvedValueOnce([{ record: readPermission }])
      const where = vi.fn(() => ({ orderBy }))
      const innerJoin = vi.fn(() => ({ where }))
      const from = vi.fn(() => ({ innerJoin }))
      const select = vi.fn(() => ({ from }))
      const queryDatabase = { select } as unknown as CmsDb

      vi.spyOn(databaseInstance, 'get').mockReturnValue(queryDatabase)
      const item = new CmsRoleItem(makeRole({ id: 2 }), databaseInstance)

      await expect(item.getPermissionItems()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        expect.objectContaining({
          group: CMS_ROLE_ERROR_GROUP,
          code: 'read'
        })
      ])

      // Retrying after a DB failure queries DB again and caches the valid result
      const loadedItems = await item.getPermissionItems()
      expect(loadedItems).toHaveLength(1)
      expect(loadedItems[0]?.getCode()).toBe('users:read')
      expect(select).toHaveBeenCalledTimes(2)
    })
  })

  describe('Security boundaries, Unicode, nullish JSON & instance isolation', () => {
    it('omits createdOriginData in toJSON() when createdOrigin is null, preserves Unicode, and blocks prototype pollution in setData()', async () => {
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
      vi.spyOn(CmsDbQuery, 'findByRelation').mockResolvedValueOnce([])

      const roleRecord = Object.freeze(makeRole({
        id: 15,
        code: 'editor',
        name: 'Редактор / Biên tập viên 🚀',
        description: 'Học tiếng Việt & кириллица',
        createdOrigin: null
      }))

      const item = new CmsRoleItem(roleRecord, databaseInstance)
      const json = await item.toJSON()
      expect(json).toEqual({
        ...roleRecord,
        permissions: [],
        permissionsData: []
      })
      expect(json && 'createdOriginData' in json).toBe(false)
      expect(findOneSpy).not.toHaveBeenCalled()

      const maliciousPatch = JSON.parse(
        '{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"prototype":{"polluted":true},"id":999,"name":"Новое имя / Tên mới"}'
      ) as Partial<CmsRole>

      item.setData(maliciousPatch)
      expect(item.getId()).toBe(15)
      expect(item.getName()).toBe('Новое имя / Tên mới')
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
      expect(roleRecord.name).toBe('Редактор / Biên tập viên 🚀')
    })

    it('isolates permission caches across instances and propagates custom databaseInstance to wrapped CmsPermissionItem', async () => {
      const adminPermission = makePermission({ id: 10, code: 'users:manage' })
      const viewerPermission = makePermission({ id: 11, code: 'users:read' })
      vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockResolvedValueOnce([adminPermission])
        .mockResolvedValueOnce([viewerPermission])
      const hasSpy = vi.spyOn(CmsDbQuery, 'has').mockResolvedValueOnce(true)

      const first = new CmsRoleItem(makeRole({ id: 1, code: 'admin' }), databaseInstance)
      const second = new CmsRoleItem(makeRole({ id: 2, code: 'viewer' }), databaseInstance)

      const firstPermissions = await first.getPermissionItems()
      expect(await first.hasPermission('users:manage')).toBe(true)
      expect(await second.hasPermission('users:read')).toBe(true)
      expect(await second.hasPermission('users:manage')).toBe(false)

      // Wrapped CmsPermissionItem inherits the role's injected CmsDbInstance
      expect(await firstPermissions[0]?.existsInDatabase()).toBe(true)
      expect(hasSpy).toHaveBeenCalledWith(
        mockDb,
        permissions,
        expect.anything(),
        'cms-permission'
      )

      // Resetting second role does not affect first role's cached permissions
      second.reset()
      expect(await first.hasPermission('users:manage')).toBe(true)
      expect(await second.getPermissionItems()).toEqual([])
    })
  })
})
