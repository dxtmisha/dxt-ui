import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsPermissionUpdate } from '../apiCmsPermissionUpdate'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsAuthAuthenticateResult } from '../../../../types/cmsAuthTypes'
import {
  type CmsDb,
  type CmsDbCreatedOriginJson,
  type CmsPermission,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-12-01T12:00:00.000Z')
  return {
    id: 5,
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

describe('apiCmsPermissionUpdate', () => {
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
    vi.spyOn(CmsAuth.prototype, 'authenticate').mockResolvedValue({
      user: {
        hasPermission: vi.fn().mockResolvedValue(true),
        hasAnyPermission: vi.fn().mockResolvedValue(true)
      }
    } as unknown as CmsAuthAuthenticateResult)
  })

  afterEach(() => {
    vi.useRealTimers()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  it('loads the existing permission, updates provided fields, and returns wrapped response', async () => {
    const existing = makePermission({ id: 5, code: 'posts:read', name: 'Old Name' })
    const updated = makePermission({
      id: 5,
      code: 'posts:write',
      name: 'New Name',
      description: 'Updated description',
      systemStatus: CmsSystemStatus.blocked,
      updatedAt: new Date('2026-12-01T13:00:00.000Z')
    })

    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(updated)

    const result = await apiCmsPermissionUpdate(
      {
        id: 5,
        code: '  posts:write  ',
        name: '  New Name  ',
        description: '  Updated description  ',
        systemStatus: CmsSystemStatus.blocked
      },
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>()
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
        code: 'posts:write',
        name: 'New Name',
        description: 'Updated description',
        systemStatus: CmsSystemStatus.blocked,
        updatedAt: new Date('2026-12-01T13:00:00.000Z')
      },
      CMS_PERMISSION_ERROR_GROUP
    )
  })

  it('returns notFound, invalidId, validation errors, and allows system record updates', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(makePermission({ id: 5 }))
      .mockResolvedValueOnce(makePermission({ id: 1, createdOrigin: 'system' }))
      .mockResolvedValueOnce(undefined)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')
      .mockResolvedValueOnce(makePermission({ id: 1, createdOrigin: 'system' }))

    const notFoundResult = await apiCmsPermissionUpdate(
      { id: 404, name: 'Missing' },
      dbInstance
    )
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })

    const invalidIdResult = await apiCmsPermissionUpdate(
      { id: -1, name: 'Invalid' },
      dbInstance
    )
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })

    const invalidNameResult = await apiCmsPermissionUpdate(
      { id: 5, name: '   ' },
      dbInstance
    )
    expect(invalidNameResult).toEqual({
      status: 'error',
      code: 'invalidName',
      message: 'Valid name is required.'
    })

    const systemResult = await apiCmsPermissionUpdate(
      { id: 1, name: 'Updated System' },
      dbInstance
    )
    expect(systemResult).toMatchObject({ status: 'success' })

    expect(findOneSpy).toHaveBeenCalledTimes(4)
    expect(updateSpy).toHaveBeenCalledTimes(1)
  })
})
