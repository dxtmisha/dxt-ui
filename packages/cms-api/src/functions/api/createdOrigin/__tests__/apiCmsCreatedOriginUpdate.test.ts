import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../../../media/schema/createdOrigins'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsCreatedOriginUpdate } from '../apiCmsCreatedOriginUpdate'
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
    id: 5,
    code: 'api',
    name: 'API Origin',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('apiCmsCreatedOriginUpdate', () => {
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

  it('loads the existing created origin, updates provided fields, and returns wrapped response', async () => {
    const existing = makeCreatedOrigin({ id: 5, code: 'api', name: 'Old Name' })
    const updated = makeCreatedOrigin({
      id: 5,
      code: 'api-v2',
      name: 'New Name',
      description: 'Updated description',
      systemStatus: CmsSystemStatus.blocked,
      updatedAt: new Date('2026-12-01T13:00:00.000Z')
    })

    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(updated)

    const result = await apiCmsCreatedOriginUpdate(
      {
        id: 5,
        code: '  api-v2  ',
        name: '  New Name  ',
        description: '  Updated description  ',
        systemStatus: CmsSystemStatus.blocked
      },
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsCreatedOrigin>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: updated
    })
    expect(updateSpy).toHaveBeenCalledWith(
      mockDb,
      createdOrigins,
      expect.anything(),
      {
        code: 'api-v2',
        name: 'New Name',
        description: 'Updated description',
        systemStatus: CmsSystemStatus.blocked,
        updatedAt: new Date('2026-12-01T13:00:00.000Z')
      },
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )
  })

  it('returns existing record without querying update when no fields change', async () => {
    const existing = makeCreatedOrigin({ id: 5 })
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')

    const result = await apiCmsCreatedOriginUpdate({ id: 5 }, dbInstance)

    expect(updateSpy).not.toHaveBeenCalled()
    expect(result).toEqual({
      status: 'success',
      data: existing
    })
  })

  it('returns notFound error when record does not exist and invalidId when ID is invalid', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)

    const notFoundResult = await apiCmsCreatedOriginUpdate(
      { id: 404, name: 'Missing' },
      dbInstance
    )
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS created origin was not found.'
    })

    const invalidIdResult = await apiCmsCreatedOriginUpdate(
      { id: -1, name: 'Invalid' },
      dbInstance
    )
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })
    expect(findOneSpy).toHaveBeenCalledTimes(1)
  })

  it('returns validation error when updated fields fail verification', async () => {
    const existing = makeCreatedOrigin({ id: 5 })
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')

    const result = await apiCmsCreatedOriginUpdate(
      { id: 5, name: '   ' },
      dbInstance
    )

    expect(updateSpy).not.toHaveBeenCalled()
    expect(result).toEqual({
      status: 'error',
      code: 'invalidName',
      message: 'Valid name is required.'
    })
  })

  it('updates a system created origin while keeping its code', async () => {
    const systemOrigin = makeCreatedOrigin({ id: 1, code: 'system', name: 'System Origin' })
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(systemOrigin)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')
      .mockResolvedValueOnce({ ...systemOrigin, name: 'Updated System' })

    const result = await apiCmsCreatedOriginUpdate(
      { id: 1, code: 'custom', name: 'Updated System' },
      dbInstance
    )

    expect(updateSpy).toHaveBeenCalledTimes(1)
    expect(updateSpy.mock.calls[0]?.[3]).toMatchObject({ name: 'Updated System' })
    expect(updateSpy.mock.calls[0]?.[3]).not.toHaveProperty('code')
    expect(isApiSuccess<unknown>(result)).toBe(true)
  })
})
