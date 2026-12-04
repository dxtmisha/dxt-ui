import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { desc } from 'drizzle-orm'

import { useCmsDb } from '../../composables/useCmsDb'
import { CMS_ROLE_ERROR_GROUP } from '../../media/errors/cmsRoleErrorCauseList'
import { permissions } from '../../media/schema/permissions'
import { rolePermissions } from '../../media/schema/rolePermissions'
import { CmsDbInstance } from '../CmsDbInstance'
import { CmsDbQuery } from '../CmsDbQuery'
import { CmsDbRelation } from '../CmsDbRelation'
import { CmsPermissionItem } from '../tables/CmsPermissionItem'
import {
  type CmsDb,
  type CmsPermission,
  CmsSystemStatus
} from '../../types/cmsDbTypes'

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

describe('CmsDbRelation', () => {
  let mockDb: CmsDb
  let databaseInstance: CmsDbInstance

  beforeEach(() => {
    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance()
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Loading, caching, wrapping & reset)', () => {
    it('loads, wraps, caches, and isolates returned arrays, invalidating on sourceId change and reset()', async () => {
      const firstPermission = makePermission({ id: 10, code: 'users:read' })
      const secondPermission = makePermission({ id: 11, code: 'users:create' })
      const thirdPermission = makePermission({ id: 12, code: 'users:delete' })
      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockResolvedValueOnce([firstPermission, secondPermission])
        .mockResolvedValueOnce([thirdPermission])
        .mockResolvedValueOnce([firstPermission])
        .mockResolvedValueOnce([secondPermission])

      let currentSourceId: number | undefined = 2
      const relation = new CmsDbRelation(() => currentSourceId, databaseInstance, CMS_ROLE_ERROR_GROUP)
      const customOrder = desc(permissions.code)

      const options = {
        key: 'permissions',
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        ItemClass: CmsPermissionItem,
        orderBy: customOrder
      }

      const firstResult = await relation.getItems(options)
      const cachedResult = await relation.getItems(options)

      expectTypeOf(firstResult).toEqualTypeOf<CmsPermissionItem[]>()
      expect(firstResult).toHaveLength(2)
      expect(firstResult[0]).toBeInstanceOf(CmsPermissionItem)
      expect(firstResult[0]?.getCode()).toBe('users:read')
      expect(cachedResult).toEqual(firstResult)
      expect(cachedResult).not.toBe(firstResult)
      expect(relation.has('permissions')).toBe(true)
      expect(findByRelationSpy).toHaveBeenCalledTimes(1)
      expect(findByRelationSpy).toHaveBeenCalledWith(
        mockDb,
        {
          relationTable: rolePermissions,
          sourceColumn: rolePermissions.roleId,
          sourceId: 2,
          targetColumn: rolePermissions.permissionId,
          targetTable: permissions,
          orderBy: customOrder
        },
        CMS_ROLE_ERROR_GROUP
      )

      // External array mutation does not corrupt internal cache
      firstResult.pop()
      expect(await relation.getItems(options)).toHaveLength(2)

      // Changing sourceId invalidates cache automatically
      currentSourceId = 3
      const nextSourceResult = await relation.getItems(options)
      expect(nextSourceResult.map(item => item.getCode())).toEqual(['users:delete'])
      expect(findByRelationSpy).toHaveBeenCalledTimes(2)

      // Load second relation key and verify targeted reset(key) preserves other keys
      const secondaryOptions = { ...options, key: 'secondary' }
      await relation.getItems(secondaryOptions)
      expect(relation.has('permissions')).toBe(true)
      expect(relation.has('secondary')).toBe(true)

      expect(relation.reset('permissions')).toBe(relation)
      expect(relation.has('permissions')).toBe(false)
      expect(relation.has('secondary')).toBe(true)

      // Reloading cleared key fetches fresh data
      const reloadedResult = await relation.getItems(options)
      expect(reloadedResult.map(item => item.getCode())).toEqual(['users:create'])
      expect(findByRelationSpy).toHaveBeenCalledTimes(4)

      // Full reset() clears all keys
      expect(relation.reset()).toBe(relation)
      expect(relation.has('permissions')).toBe(false)
      expect(relation.has('secondary')).toBe(false)
    })
  })

  describe('Boundary values, empty keys, concurrency, error routing & instance isolation', () => {
    it('returns empty array without hitting the database when sourceId is missing or invalid, and evicts stale key', async () => {
      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')

      for (const invalidId of [
        undefined,
        0,
        -2,
        1.5,
        Number.NaN,
        Number.POSITIVE_INFINITY,
        Number.MAX_SAFE_INTEGER + 1
      ]) {
        const relation = new CmsDbRelation(() => invalidId, databaseInstance, CMS_ROLE_ERROR_GROUP)
        const items = await relation.getItems({
          key: 'permissions',
          relationTable: rolePermissions,
          sourceColumn: rolePermissions.roleId,
          targetColumn: rolePermissions.permissionId,
          targetTable: permissions,
          ItemClass: CmsPermissionItem
        })

        expect(items).toEqual([])
        expect(relation.has('permissions')).toBe(false)
      }

      expect(findByRelationSpy).not.toHaveBeenCalled()

      // Transitions from valid sourceId to undefined evicts previously cached key
      let currentSourceId: number | undefined = 5
      findByRelationSpy.mockResolvedValueOnce([makePermission({ id: 10 })])
      const activeRelation = new CmsDbRelation(() => currentSourceId, databaseInstance, CMS_ROLE_ERROR_GROUP)
      const options = {
        key: 'permissions',
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        ItemClass: CmsPermissionItem
      }

      expect(await activeRelation.getItems(options)).toHaveLength(1)
      expect(activeRelation.has('permissions')).toBe(true)

      currentSourceId = undefined
      expect(await activeRelation.getItems(options)).toEqual([])
      expect(activeRelation.has('permissions')).toBe(false)
      expect(findByRelationSpy).toHaveBeenCalledTimes(1)
    })

    it('handles falsy empty-string key in reset("") without wiping other cached keys', async () => {
      vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockResolvedValueOnce([makePermission({ id: 10 })])
        .mockResolvedValueOnce([makePermission({ id: 11 })])

      const relation = new CmsDbRelation(() => 2, databaseInstance, CMS_ROLE_ERROR_GROUP)
      const baseOptions = {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        ItemClass: CmsPermissionItem
      }

      await relation.getItems({ ...baseOptions, key: '' })
      await relation.getItems({ ...baseOptions, key: 'permissions' })

      expect(relation.has('')).toBe(true)
      expect(relation.has('permissions')).toBe(true)

      relation.reset('')
      expect(relation.has('')).toBe(false)
      expect(relation.has('permissions')).toBe(true)
    })

    it('does not cache stale in-flight results when sourceId changes before query resolves', async () => {
      let resolvePending!: (records: CmsPermission[]) => void
      const pendingQuery = new Promise<CmsPermission[]>((resolve) => {
        resolvePending = resolve
      })
      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockReturnValueOnce(pendingQuery)

      let currentSourceId: number | undefined = 2
      const relation = new CmsDbRelation(() => currentSourceId, databaseInstance, CMS_ROLE_ERROR_GROUP)
      const options = {
        key: 'permissions',
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        ItemClass: CmsPermissionItem
      }

      const inFlight = relation.getItems(options)

      // Source changes while query is in flight
      currentSourceId = undefined
      resolvePending([makePermission({ id: 10, code: 'stale:read' })])

      const staleResult = await inFlight
      expect(staleResult).toHaveLength(1)
      expect(relation.has('permissions')).toBe(false)
      expect(findByRelationSpy).toHaveBeenCalledTimes(1)
    })

    it('propagates query failures without poisoning cache, defaults to useCmsDb().cmsDbInstance, and isolates instances', async () => {
      const defaultDb = {} as CmsDb
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
      const permissionRecord = makePermission({ id: 10, code: 'users:read' })
      const secondRecord = makePermission({ id: 11, code: 'roles:read' })
      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockRejectedValueOnce(new Error('DB failure'))
        .mockResolvedValueOnce([permissionRecord])
        .mockResolvedValueOnce([secondRecord])

      const firstRelation = new CmsDbRelation(() => 5)
      const secondRelation = new CmsDbRelation(() => 6, databaseInstance)
      const options = {
        key: 'permissions',
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        ItemClass: CmsPermissionItem
      }

      await expect(firstRelation.getItems(options)).rejects.toThrow('DB failure')
      expect(firstRelation.has('permissions')).toBe(false)

      const recovered = await firstRelation.getItems(options)
      expect(recovered).toHaveLength(1)
      expect(recovered[0]?.getCode()).toBe('users:read')
      expect(firstRelation.has('permissions')).toBe(true)
      expect(secondRelation.has('permissions')).toBe(false)

      const secondItems = await secondRelation.getItems(options)
      expect(secondItems[0]?.getCode()).toBe('roles:read')

      firstRelation.reset()
      expect(firstRelation.has('permissions')).toBe(false)
      expect(secondRelation.has('permissions')).toBe(true)
      expect(defaultGetSpy).toHaveBeenCalledTimes(2)
      expect(findByRelationSpy).toHaveBeenCalledTimes(3)
    })
  })
})
