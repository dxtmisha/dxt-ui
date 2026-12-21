import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_ROLE_ERROR_GROUP } from '../../../../media/errors/cmsRoleErrorCauseList'
import { roles } from '../../../../media/schema/roles'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsRoleDelete } from '../apiCmsRoleDelete'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsAuthAuthenticateResult } from '../../../../types/cmsAuthTypes'
import {
  type CmsDb,
  type CmsRole,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

function makeRole(overrides: Partial<CmsRole> = {}): CmsRole {
  const now = new Date('2026-12-01T12:00:00.000Z')
  return {
    id: 8,
    code: 'editor',
    name: 'Editor',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('apiCmsRoleDelete', () => {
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

  it('always soft-deletes an existing role record and returns an empty success response', async () => {
    const existing = makeRole({ id: 8 })
    const softDeleted = makeRole({
      id: 8,
      systemStatus: CmsSystemStatus.deleted,
      updatedAt: new Date('2026-12-01T14:00:00.000Z')
    })

    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(softDeleted)
    const deleteSpy = vi.spyOn(CmsDbQuery, 'delete')

    const result = await apiCmsRoleDelete({ id: 8 }, dbInstance)

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<void>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(deleteSpy).not.toHaveBeenCalled()
    expect(updateSpy).toHaveBeenCalledWith(
      mockDb,
      roles,
      expect.anything(),
      {
        systemStatus: CmsSystemStatus.deleted,
        updatedAt: new Date('2026-12-01T14:00:00.000Z')
      },
      CMS_ROLE_ERROR_GROUP
    )
    expect(result).toEqual({
      status: 'success',
      data: undefined
    })
  })

  it('returns notFound error when record does not exist and invalidId when ID is invalid', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)

    const notFoundResult = await apiCmsRoleDelete({ id: 404 }, dbInstance)
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS role was not found.'
    })

    const invalidIdResult = await apiCmsRoleDelete({ id: 0 }, dbInstance)
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })
    expect(findOneSpy).toHaveBeenCalledTimes(1)
  })

  it('rejects deleting a system role without modifying the database', async () => {
    const systemRole = makeRole({ id: 1, createdOrigin: 'system' })
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(systemRole)
    const deleteSpy = vi.spyOn(CmsDbQuery, 'delete')
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')

    const result = await apiCmsRoleDelete({ id: 1 }, dbInstance)
    expect(isApiSuccess<unknown>(result)).toBe(false)
    expect(result).toEqual({
      status: 'error',
      code: 'update',
      message: 'Failed to update CMS role.'
    })
    expect(deleteSpy).not.toHaveBeenCalled()
    expect(updateSpy).not.toHaveBeenCalled()
  })
})
