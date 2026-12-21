import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../../../media/schema/createdOrigins'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsCreatedOriginDelete } from '../apiCmsCreatedOriginDelete'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsAuthAuthenticateResult } from '../../../../types/cmsAuthTypes'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

function makeCreatedOrigin(overrides: Partial<CmsCreatedOrigin> = {}): CmsCreatedOrigin {
  const now = new Date('2026-12-01T12:00:00.000Z')
  return {
    id: 8,
    code: 'legacy',
    name: 'Legacy Origin',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('apiCmsCreatedOriginDelete', () => {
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

  it('always soft-deletes an existing created origin record and returns an empty success response', async () => {
    const existing = makeCreatedOrigin({ id: 8 })
    const softDeleted = makeCreatedOrigin({
      id: 8,
      systemStatus: CmsSystemStatus.deleted,
      updatedAt: new Date('2026-12-01T14:00:00.000Z')
    })

    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(softDeleted)
    const deleteSpy = vi.spyOn(CmsDbQuery, 'delete')

    const result = await apiCmsCreatedOriginDelete({ id: 8 }, dbInstance)

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<void>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(deleteSpy).not.toHaveBeenCalled()
    expect(updateSpy).toHaveBeenCalledWith(
      mockDb,
      createdOrigins,
      expect.anything(),
      {
        systemStatus: CmsSystemStatus.deleted,
        updatedAt: new Date('2026-12-01T14:00:00.000Z')
      },
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )
    expect(result).toEqual({
      status: 'success',
      data: undefined
    })
  })

  it('returns notFound error when record does not exist and invalidId when ID is invalid', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)

    const notFoundResult = await apiCmsCreatedOriginDelete({ id: 404 }, dbInstance)
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS created origin was not found.'
    })

    const invalidIdResult = await apiCmsCreatedOriginDelete({ id: 0 }, dbInstance)
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })
    expect(findOneSpy).toHaveBeenCalledTimes(1)
  })

  it('rejects deleting a system created origin without modifying the database', async () => {
    const systemOrigin = makeCreatedOrigin({ id: 1, code: 'system', name: 'System Origin' })
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(systemOrigin)
    const deleteSpy = vi.spyOn(CmsDbQuery, 'delete')
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')

    const result = await apiCmsCreatedOriginDelete({ id: 1 }, dbInstance)
    expect(isApiSuccess<unknown>(result)).toBe(false)
    expect(result).toEqual({
      status: 'error',
      code: 'update',
      message: 'Failed to update CMS created origin.'
    })
    expect(deleteSpy).not.toHaveBeenCalled()
    expect(updateSpy).not.toHaveBeenCalled()
  })

  it('returns update error if soft deletion update fails after loading', async () => {
    const existing = makeCreatedOrigin({ id: 8 })
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(undefined)

    const result = await apiCmsCreatedOriginDelete({ id: 8 }, dbInstance)

    expect(isApiSuccess<unknown>(result)).toBe(false)
    expect(result).toEqual({
      status: 'error',
      code: 'update',
      message: 'Failed to update CMS created origin.'
    })
  })
})
