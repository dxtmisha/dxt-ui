import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsPermissionCreate } from '../apiCmsPermissionCreate'
import type { CmsNewPermission } from '../../../../types/cmsDbTypes'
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
    id: 10,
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

describe('apiCmsPermissionCreate', () => {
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

  it('creates a new permission record and returns it wrapped in executeCmsApi response', async () => {
    const createdRecord = makePermission({
      id: 10,
      code: 'posts:publish',
      name: 'Posts Publish',
      description: 'Publish posts',
      systemStatus: CmsSystemStatus.blocked
    })
    const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValueOnce(createdRecord)

    const result = await apiCmsPermissionCreate(
      {
        code: '  posts:publish  ',
        name: '  Posts Publish  ',
        description: '  Publish posts  ',
        systemStatus: CmsSystemStatus.blocked
      },
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: createdRecord
    })
    expect(insertSpy).toHaveBeenCalledWith(
      mockDb,
      permissions,
      {
        code: 'posts:publish',
        name: 'Posts Publish',
        description: 'Publish posts',
        systemStatus: CmsSystemStatus.blocked,
        createdAt: new Date('2026-12-01T12:00:00.000Z'),
        updatedAt: new Date('2026-12-01T12:00:00.000Z')
      },
      CMS_PERMISSION_ERROR_GROUP
    )
  })

  it('returns verification errors for invalid or missing code and name before querying DB', async () => {
    const insertSpy = vi.spyOn(CmsDbQuery, 'insert')

    const missingCodeResult = await apiCmsPermissionCreate(
      { code: '   ', name: 'Valid Name' },
      dbInstance
    )
    expect(isApiSuccess<unknown>(missingCodeResult)).toBe(false)
    expect(missingCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    const missingNameResult = await apiCmsPermissionCreate(
      { code: 'posts:read', name: '' },
      dbInstance
    )
    expect(missingNameResult).toEqual({
      status: 'error',
      code: 'invalidName',
      message: 'Valid name is required.'
    })

    const omittedCodeResult = await apiCmsPermissionCreate(
      {} as CmsNewPermission,
      dbInstance
    )
    expect(omittedCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    expect(insertSpy).not.toHaveBeenCalled()
  })

  it('returns create error when database insert returns undefined', async () => {
    vi.spyOn(CmsDbQuery, 'insert').mockResolvedValueOnce(undefined)

    const result = await apiCmsPermissionCreate(
      { code: 'posts:read', name: 'Posts Read' },
      dbInstance
    )

    expect(result).toEqual({
      status: 'error',
      code: 'create',
      message: 'Failed to create CMS permission.'
    })
  })
})
