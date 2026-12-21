import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../../../media/schema/createdOrigins'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsCreatedOriginCreate } from '../apiCmsCreatedOriginCreate'
import type { CmsNewCreatedOrigin } from '../../../../types/cmsDbTypes'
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
    id: 10,
    code: 'api',
    name: 'API Origin',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('apiCmsCreatedOriginCreate', () => {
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

  it('creates a new created origin record and returns it wrapped in executeCmsApi response', async () => {
    const createdRecord = makeCreatedOrigin({
      id: 10,
      code: 'webhook',
      name: 'Webhook Origin',
      description: 'External hook',
      systemStatus: CmsSystemStatus.blocked
    })
    const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValueOnce(createdRecord)

    const result = await apiCmsCreatedOriginCreate(
      {
        code: '  webhook  ',
        name: '  Webhook Origin  ',
        description: '  External hook  ',
        systemStatus: CmsSystemStatus.blocked
      },
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsCreatedOrigin>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: createdRecord
    })
    expect(insertSpy).toHaveBeenCalledWith(
      mockDb,
      createdOrigins,
      {
        code: 'webhook',
        name: 'Webhook Origin',
        description: 'External hook',
        systemStatus: CmsSystemStatus.blocked,
        createdAt: new Date('2026-12-01T12:00:00.000Z'),
        updatedAt: new Date('2026-12-01T12:00:00.000Z')
      },
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )
  })

  it('returns verification errors for invalid or missing code and name before querying DB', async () => {
    const insertSpy = vi.spyOn(CmsDbQuery, 'insert')

    const missingCodeResult = await apiCmsCreatedOriginCreate(
      { code: '   ', name: 'Valid Name' },
      dbInstance
    )
    expect(isApiSuccess<unknown>(missingCodeResult)).toBe(false)
    expect(missingCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    const missingNameResult = await apiCmsCreatedOriginCreate(
      { code: 'valid-code', name: '' },
      dbInstance
    )
    expect(missingNameResult).toEqual({
      status: 'error',
      code: 'invalidName',
      message: 'Valid name is required.'
    })

    const omittedCodeResult = await apiCmsCreatedOriginCreate(
      {} as CmsNewCreatedOrigin,
      dbInstance
    )
    expect(omittedCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    const omittedNameResult = await apiCmsCreatedOriginCreate(
      { code: 'valid-code' } as CmsNewCreatedOrigin,
      dbInstance
    )
    expect(omittedNameResult).toEqual({
      status: 'error',
      code: 'invalidName',
      message: 'Valid name is required.'
    })

    expect(insertSpy).not.toHaveBeenCalled()
  })

  it('returns create error when database insert returns undefined', async () => {
    vi.spyOn(CmsDbQuery, 'insert').mockResolvedValueOnce(undefined)

    const result = await apiCmsCreatedOriginCreate(
      { code: 'api', name: 'API Origin' },
      dbInstance
    )

    expect(result).toEqual({
      status: 'error',
      code: 'create',
      message: 'Failed to create CMS created origin.'
    })
  })
})
