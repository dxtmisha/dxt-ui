import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../../../media/schema/createdOrigins'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsCreatedOriginGet } from '../apiCmsCreatedOriginGet'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsAuthAuthenticateResult } from '../../../../types/cmsAuthTypes'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

function makeCreatedOrigin(overrides: Partial<CmsCreatedOrigin> = {}): CmsCreatedOrigin {
  const now = new Date('2026-12-01T10:00:00.000Z')
  return {
    id: 1,
    code: 'admin',
    name: 'Admin Origin',
    description: 'Created by admin',
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('apiCmsCreatedOriginGet', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)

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
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  it('fetches a created origin record by ID and wraps it in success response', async () => {
    const record = makeCreatedOrigin({ id: 7, code: 'api' })
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

    const result = await apiCmsCreatedOriginGet({ id: 7 }, dbInstance)
    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsCreatedOrigin>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: record
    })
    expect(findOneSpy).toHaveBeenCalledWith(
      mockDb,
      createdOrigins,
      expect.anything(),
      undefined,
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )
  })

  it('fetches a created origin record by normalized code when ID is not provided', async () => {
    const record = makeCreatedOrigin({ id: 3, code: 'cli' })
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

    const result = await apiCmsCreatedOriginGet({ code: '  cli  ' }, dbInstance)
    expect(findOneSpy).toHaveBeenCalledTimes(1)
    expect(result).toEqual({
      status: 'success',
      data: record
    })
  })

  it('returns notFound error when no matching record exists', async () => {
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)

    const result = await apiCmsCreatedOriginGet({ id: 404 }, dbInstance)
    expect(isApiSuccess<unknown>(result)).toBe(false)
    expect(result).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS created origin was not found.'
    })
  })

  it('returns invalidId for invalid ID, invalidCode for invalid code, and notFound when lookup fields are missing', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')

    const invalidIdResult = await apiCmsCreatedOriginGet({ id: 0 }, dbInstance)
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })

    const invalidCodeResult = await apiCmsCreatedOriginGet({ code: 'bad code' }, dbInstance)
    expect(invalidCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    const emptyOptionsResult = await apiCmsCreatedOriginGet({}, dbInstance)
    expect(emptyOptionsResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS created origin was not found.'
    })

    expect(findOneSpy).not.toHaveBeenCalled()
  })
})
