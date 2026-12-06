import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsPermissionItem } from '../../../../classes/tables/CmsPermissionItem'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { executeCmsApiCreate } from '../executeCmsApiCreate'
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
    id: 1,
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

describe('executeCmsApiCreate', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-01T12:00:00.000Z'))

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

  it('passes databaseInstance to the factory, persists the item via create(), and returns wrapped JSON response', async () => {
    const createdRecord = makePermission({
      id: 42,
      code: 'users:write',
      name: 'Users Write',
      description: 'Write access',
      systemStatus: CmsSystemStatus.active
    })
    const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValueOnce(createdRecord)

    const result = await executeCmsApiCreate(
      database => new CmsPermissionItem(undefined, database),
      {
        code: '  users:write  ',
        name: '  Users Write  ',
        description: '  Write access  '
      },
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsDbItemJson<CmsPermissionItem>>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: createdRecord
    })
    expect(insertSpy).toHaveBeenCalledWith(
      mockDb,
      permissions,
      {
        code: 'users:write',
        name: 'Users Write',
        description: 'Write access',
        createdAt: new Date('2026-12-01T12:00:00.000Z'),
        updatedAt: new Date('2026-12-01T12:00:00.000Z')
      },
      CMS_PERMISSION_ERROR_GROUP
    )
  })

  it('wraps verification and database errors using executeCmsApi', async () => {
    const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValueOnce(undefined)

    const invalidResult = await executeCmsApiCreate(
      database => new CmsPermissionItem(undefined, database),
      { code: '   ', name: 'Valid Name' },
      dbInstance
    )
    expect(isApiSuccess<unknown>(invalidResult)).toBe(false)
    expect(invalidResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })
    expect(insertSpy).not.toHaveBeenCalled()

    const dbFailResult = await executeCmsApiCreate(
      database => new CmsPermissionItem(undefined, database),
      { code: 'valid:code', name: 'Valid Name' },
      dbInstance
    )
    expect(dbFailResult).toEqual({
      status: 'error',
      code: 'create',
      message: 'Failed to create CMS permission.'
    })
  })

  it('preserves caller options immutability and passes undefined databaseInstance when omitted', async () => {
    const payload = {
      code: '  audit:read  ',
      name: '  Audit Read  ',
      description: '  Read audit logs  '
    }
    const snapshot = { ...payload }
    const createdRecord = makePermission({
      id: 43,
      code: 'audit:read',
      name: 'Audit Read',
      description: 'Read audit logs'
    })
    vi.spyOn(CmsDbQuery, 'insert').mockResolvedValueOnce(createdRecord)
    let receivedDb: CmsDbInstance | undefined = dbInstance

    const result = await executeCmsApiCreate(
      (database) => {
        receivedDb = database
        return new CmsPermissionItem(undefined, dbInstance)
      },
      payload
    )

    expect(receivedDb).toBeUndefined()
    expect(payload).toEqual(snapshot)
    expect(result).toEqual({
      status: 'success',
      data: createdRecord
    })
  })
})
