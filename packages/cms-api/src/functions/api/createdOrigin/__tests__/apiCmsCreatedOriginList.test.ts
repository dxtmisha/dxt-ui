import { desc } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { useCmsDb } from '../../../../composables/useCmsDb'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../../media/errors/cmsCreatedOriginErrorCauseList'
import { createdOrigins } from '../../../../media/schema/createdOrigins'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsCreatedOriginList } from '../apiCmsCreatedOriginList'
import type { CmsApiListResponse, CmsApiResponse } from '../../../../types/cmsApiTypes'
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

describe('apiCmsCreatedOriginList', () => {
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

  it('returns paginated list wrapped in executeCmsApi using default and custom options', async () => {
    const first = makeCreatedOrigin({ id: 1, code: 'system' })
    const second = makeCreatedOrigin({ id: 2, code: 'api' })
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(2)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([first, second])

    const result = await apiCmsCreatedOriginList(undefined, dbInstance)
    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsApiListResponse<CmsCreatedOrigin>>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: {
        items: [first, second],
        meta: {
          total: 2,
          page: 1,
          limit: 20,
          offset: 0,
          totalPages: 1,
          hasMore: false
        }
      }
    })
    expect(countSpy).toHaveBeenCalledWith(mockDb, createdOrigins, undefined, CMS_CREATED_ORIGIN_ERROR_GROUP)
    expect(findSpy).toHaveBeenCalledWith(
      mockDb,
      createdOrigins,
      undefined,
      {
        select: undefined,
        limit: 20,
        offset: 0
      },
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )
  })

  it('applies search, systemStatus, page/limit/offset, and orderBy options', async () => {
    const item = makeCreatedOrigin({ id: 12, code: 'import', name: 'Import' })
    const orderBy = desc(createdOrigins.id)
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(25)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([item])

    const result = await apiCmsCreatedOriginList(
      {
        search: '  import  ',
        systemStatus: CmsSystemStatus.blocked,
        page: 2,
        limit: 10,
        orderBy
      },
      dbInstance
    )

    expect(result).toEqual({
      status: 'success',
      data: {
        items: [item],
        meta: {
          total: 25,
          page: 2,
          limit: 10,
          offset: 10,
          totalPages: 3,
          hasMore: true
        }
      }
    })
    expect(countSpy).toHaveBeenCalledTimes(1)
    expect(findSpy).toHaveBeenCalledWith(
      mockDb,
      createdOrigins,
      expect.anything(),
      {
        select: undefined,
        orderBy: [orderBy],
        limit: 10,
        offset: 10
      },
      CMS_CREATED_ORIGIN_ERROR_GROUP
    )
  })

  it('applies offset when page is omitted and falls back to useCmsDb().cmsDbInstance', async () => {
    const defaultDb = {} as CmsDb
    const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
    vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(0)
    const findSpy = vi.spyOn(CmsDbQuery, 'find')

    const result = await apiCmsCreatedOriginList({ limit: 5, offset: 15 })
    expect(defaultGetSpy).toHaveBeenCalledTimes(1)
    expect(findSpy).not.toHaveBeenCalled()
    expect(result).toEqual({
      status: 'success',
      data: {
        items: [],
        meta: {
          total: 0,
          page: 4,
          limit: 5,
          offset: 15,
          totalPages: 0,
          hasMore: false
        }
      }
    })
  })

  it('returns standard API error response when database query fails', async () => {
    const unconfiguredDb = new CmsDbInstance()
    const result = await apiCmsCreatedOriginList({}, unconfiguredDb)

    expect(isApiSuccess<unknown>(result)).toBe(false)
    expect(result).toEqual({
      status: 'error',
      code: 'connection',
      message: 'Database connection string is required.'
    })
  })
})
