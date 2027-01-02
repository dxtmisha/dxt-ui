import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsPermissionItem } from '../../../../classes/tables/CmsPermissionItem'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { executeCmsApiUpdate } from '../executeCmsApiUpdate'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import {
  type CmsDb,
  type CmsDbItemJson,
  type CmsPermission,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-12-01T12:00:00.000Z')
  return {
    id: 7,
    code: 'posts:read',
    name: 'Posts Read',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('executeCmsApiUpdate', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-01T13:00:00.000Z'))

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

  it('loads the item, applies validated partial updates via setData().update(), and returns wrapped JSON response', async () => {
    const existing = makePermission({ id: 7, name: 'Old Name' })
    const updated = makePermission({
      id: 7,
      name: 'New Name',
      description: 'Updated description',
      systemStatus: CmsSystemStatus.blocked,
      updatedAt: new Date('2026-12-01T13:00:00.000Z')
    })

    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(updated)

    const result = await executeCmsApiUpdate(
      database => new CmsPermissionItem(undefined, database),
      {
        id: 7,
        name: '  New Name  ',
        description: '  Updated description  ',
        systemStatus: CmsSystemStatus.blocked
      },
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsDbItemJson<CmsPermissionItem>>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: updated
    })
    expect(updateSpy).toHaveBeenCalledWith(
      mockDb,
      permissions,
      expect.anything(),
      {
        name: 'New Name',
        description: 'Updated description',
        systemStatus: CmsSystemStatus.blocked,
        updatedAt: new Date('2026-12-01T13:00:00.000Z')
      },
      CMS_PERMISSION_ERROR_GROUP
    )
  })

  it('returns invalidId, notFound, validation errors, and allows system record updates via executeCmsApi', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(makePermission({ id: 7 }))
      .mockResolvedValueOnce(makePermission({ id: 1, createdOrigin: 'system' }))
      .mockResolvedValueOnce(undefined)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')
      .mockResolvedValueOnce(makePermission({ id: 1, createdOrigin: 'system' }))

    const invalidIdResult = await executeCmsApiUpdate(
      database => new CmsPermissionItem(undefined, database),
      { id: -1, name: 'Invalid' },
      dbInstance
    )
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })

    const notFoundResult = await executeCmsApiUpdate(
      database => new CmsPermissionItem(undefined, database),
      { id: 404, name: 'Missing' },
      dbInstance
    )
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })

    const invalidNameResult = await executeCmsApiUpdate(
      database => new CmsPermissionItem(undefined, database),
      { id: 7, name: '   ' },
      dbInstance
    )
    expect(invalidNameResult).toEqual({
      status: 'error',
      code: 'invalidName',
      message: 'Valid name is required.'
    })

    const systemResult = await executeCmsApiUpdate(
      database => new CmsPermissionItem(undefined, database),
      { id: 1, name: 'Modified' },
      dbInstance
    )
    expect(systemResult).toMatchObject({ status: 'success' })
    expect(findOneSpy).toHaveBeenCalledTimes(4)
    expect(updateSpy).toHaveBeenCalledTimes(1)
  })

  it('skips DB update on no-op payload, handles id = 0, preserves caller options, and forwards undefined databaseInstance', async () => {
    const existing = makePermission({ id: 7 })
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')
    const options = { id: 7 }
    const snapshot = { ...options }
    let receivedDb: CmsDbInstance | undefined = dbInstance

    const noOpResult = await executeCmsApiUpdate(
      (database) => {
        receivedDb = database
        return new CmsPermissionItem(undefined, dbInstance)
      },
      options
    )

    expect(receivedDb).toBeUndefined()
    expect(options).toEqual(snapshot)
    expect(updateSpy).not.toHaveBeenCalled()
    expect(noOpResult).toEqual({
      status: 'success',
      data: existing
    })

    const zeroIdResult = await executeCmsApiUpdate(
      database => new CmsPermissionItem(undefined, database),
      { id: 0 },
      dbInstance
    )
    expect(zeroIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })
  })
})
