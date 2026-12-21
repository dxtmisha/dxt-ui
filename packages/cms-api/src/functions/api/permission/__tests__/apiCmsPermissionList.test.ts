import { desc } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsPermissionList } from '../apiCmsPermissionList'
import type { CmsApiListResponse, CmsApiResponse } from '../../../../types/cmsApiTypes'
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
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('apiCmsPermissionList', () => {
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

  it('returns paginated permission list wrapped in executeCmsApi using default and custom options', async () => {
    const first = makePermission({ id: 1, code: 'posts:read' })
    const second = makePermission({ id: 2, code: 'posts:write' })
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(2)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([first, second])

    const result = await apiCmsPermissionList(undefined, dbInstance)
    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>>()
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
    expect(countSpy).toHaveBeenCalledWith(mockDb, permissions, undefined, CMS_PERMISSION_ERROR_GROUP)
    expect(findSpy).toHaveBeenCalledWith(
      mockDb,
      permissions,
      undefined,
      {
        select: undefined,
        limit: 20,
        offset: 0
      },
      CMS_PERMISSION_ERROR_GROUP
    )
  })

  it('applies search, systemStatus, createdOrigin, page/limit/offset, and orderBy options', async () => {
    const item = makePermission({ id: 12, code: 'import:run', name: 'Import' })
    const orderBy = desc(permissions.id)
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(25)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([item])

    const result = await apiCmsPermissionList(
      {
        search: '  import  ',
        systemStatus: CmsSystemStatus.blocked,
        createdOrigin: '  api  ',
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
    expect(countSpy).toHaveBeenCalledWith(mockDb, permissions, expect.anything(), CMS_PERMISSION_ERROR_GROUP)
    expect(findSpy).toHaveBeenCalledWith(
      mockDb,
      permissions,
      expect.anything(),
      {
        select: undefined,
        orderBy: [orderBy],
        limit: 10,
        offset: 10
      },
      CMS_PERMISSION_ERROR_GROUP
    )
  })
})
