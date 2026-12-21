import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsPermissionGet } from '../apiCmsPermissionGet'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsAuthAuthenticateResult } from '../../../../types/cmsAuthTypes'
import {
  type CmsDb,
  type CmsDbCreatedOriginJson,
  type CmsPermission,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-12-01T10:00:00.000Z')
  return {
    id: 1,
    code: 'posts:read',
    name: 'Posts Read',
    description: 'Read posts',
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('apiCmsPermissionGet', () => {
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

  it('fetches a permission record by ID and wraps it in success response', async () => {
    const record = makePermission({ id: 7, code: 'posts:write' })
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

    const result = await apiCmsPermissionGet({ id: 7 }, dbInstance)
    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: record
    })
    expect(findOneSpy).toHaveBeenCalledWith(
      mockDb,
      permissions,
      expect.anything(),
      undefined,
      CMS_PERMISSION_ERROR_GROUP
    )
  })

  it('fetches a permission record by normalized code when ID is not provided', async () => {
    const record = makePermission({ id: 3, code: 'posts:delete' })
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

    const result = await apiCmsPermissionGet({ code: '  posts:delete  ' }, dbInstance)
    expect(findOneSpy).toHaveBeenCalledTimes(1)
    expect(result).toEqual({
      status: 'success',
      data: record
    })
  })

  it('returns invalidId, invalidCode, and notFound errors', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)

    const notFoundResult = await apiCmsPermissionGet({ id: 404 }, dbInstance)
    expect(isApiSuccess<unknown>(notFoundResult)).toBe(false)
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })

    const invalidIdResult = await apiCmsPermissionGet({ id: 0 }, dbInstance)
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })

    const invalidCodeResult = await apiCmsPermissionGet({ code: 'bad code' }, dbInstance)
    expect(invalidCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    const emptyOptionsResult = await apiCmsPermissionGet({}, dbInstance)
    expect(emptyOptionsResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })

    expect(findOneSpy).toHaveBeenCalledTimes(1)
  })
})
