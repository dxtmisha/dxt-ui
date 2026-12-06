import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsPermissionItem } from '../../../../classes/tables/CmsPermissionItem'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { executeCmsApiDelete } from '../executeCmsApiDelete'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import {
  type CmsDb,
  type CmsPermission,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-12-01T12:00:00.000Z')
  return {
    id: 4,
    code: 'posts:write',
    name: 'Posts Write',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('executeCmsApiDelete', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-01T14:00:00.000Z'))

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

  it('loads an item by ID, soft-deletes it via update(), and returns an empty success response', async () => {
    const existing = makePermission({ id: 4 })
    const softDeleted = makePermission({
      id: 4,
      systemStatus: CmsSystemStatus.deleted,
      updatedAt: new Date('2026-12-01T14:00:00.000Z')
    })

    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(softDeleted)
    const deleteSpy = vi.spyOn(CmsDbQuery, 'delete')

    const result = await executeCmsApiDelete(
      database => new CmsPermissionItem(undefined, database),
      { id: 4 },
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<void>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(deleteSpy).not.toHaveBeenCalled()
    expect(updateSpy).toHaveBeenCalledWith(
      mockDb,
      permissions,
      expect.anything(),
      {
        systemStatus: CmsSystemStatus.deleted,
        updatedAt: new Date('2026-12-01T14:00:00.000Z')
      },
      CMS_PERMISSION_ERROR_GROUP
    )
    expect(result).toEqual({
      status: 'success',
      data: undefined
    })
  })

  it('returns invalidId, notFound, and system update errors via executeCmsApi', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(makePermission({ id: 1, createdOrigin: 'system' }))
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')

    const invalidResult = await executeCmsApiDelete(
      database => new CmsPermissionItem(undefined, database),
      { id: 0 },
      dbInstance
    )
    expect(invalidResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })

    const notFoundResult = await executeCmsApiDelete(
      database => new CmsPermissionItem(undefined, database),
      { id: 404 },
      dbInstance
    )
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })

    const systemResult = await executeCmsApiDelete(
      database => new CmsPermissionItem(undefined, database),
      { id: 1 },
      dbInstance
    )
    expect(systemResult).toEqual({
      status: 'error',
      code: 'update',
      message: 'Failed to update CMS permission.'
    })
    expect(findOneSpy).toHaveBeenCalledTimes(2)
    expect(updateSpy).not.toHaveBeenCalled()
  })

  it('handles missing options safely and forwards undefined databaseInstance when omitted', async () => {
    let receivedDb: CmsDbInstance | undefined = dbInstance

    const result = await executeCmsApiDelete(
      (database) => {
        receivedDb = database
        return new CmsPermissionItem(undefined, dbInstance)
      },
      undefined as unknown as { id: number }
    )

    expect(receivedDb).toBeUndefined()
    expect(result).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })
  })
})
