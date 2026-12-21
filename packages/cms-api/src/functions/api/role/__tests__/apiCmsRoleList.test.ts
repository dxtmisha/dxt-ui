import { desc } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_ROLE_ERROR_GROUP } from '../../../../media/errors/cmsRoleErrorCauseList'
import { roles } from '../../../../media/schema/roles'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsRoleList } from '../apiCmsRoleList'
import type { CmsApiListResponse, CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsAuthAuthenticateResult } from '../../../../types/cmsAuthTypes'
import {
  type CmsDb,
  type CmsRole,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../../../types/cmsRoleTypes'

function makeRole(overrides: Partial<CmsRole> = {}): CmsRole {
  const now = new Date('2026-12-01T10:00:00.000Z')
  return {
    id: 1,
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

function createRoleSelectMock(rows: unknown[] = []): CmsDb {
  const orderBy = vi.fn().mockResolvedValue(rows)
  const where = vi.fn(() => ({ orderBy }))
  const innerJoin = vi.fn(() => ({ where }))
  const from = vi.fn(() => ({ innerJoin }))
  const select = vi.fn(() => ({ from }))

  return { select } as unknown as CmsDb
}

describe('apiCmsRoleList', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)

    mockDb = createRoleSelectMock()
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

  it('returns paginated role list wrapped in executeCmsApi using default and custom options', async () => {
    const first = makeRole({ id: 1, code: 'admin' })
    const second = makeRole({ id: 2, code: 'editor' })
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(2)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([first, second])

    const result = await apiCmsRoleList(undefined, dbInstance)
    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsApiListResponse<CmsRoleJson>>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: {
        items: [
          { ...first, permissions: [], permissionsData: [] },
          { ...second, permissions: [], permissionsData: [] }
        ],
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
    expect(countSpy).toHaveBeenCalledWith(mockDb, roles, undefined, CMS_ROLE_ERROR_GROUP)
    expect(findSpy).toHaveBeenCalledWith(
      mockDb,
      roles,
      undefined,
      {
        select: undefined,
        limit: 20,
        offset: 0
      },
      CMS_ROLE_ERROR_GROUP
    )
  })

  it('applies search, systemStatus, createdOrigin, page/limit/offset, and orderBy options', async () => {
    const item = makeRole({ id: 12, code: 'auditor', name: 'Auditor' })
    const orderBy = desc(roles.id)
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(25)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([item])

    const result = await apiCmsRoleList(
      {
        search: '  auditor  ',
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
        items: [{ ...item, permissions: [], permissionsData: [] }],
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
    expect(countSpy).toHaveBeenCalledWith(mockDb, roles, expect.anything(), CMS_ROLE_ERROR_GROUP)
    expect(findSpy).toHaveBeenCalledWith(
      mockDb,
      roles,
      expect.anything(),
      {
        select: undefined,
        orderBy: [orderBy],
        limit: 10,
        offset: 10
      },
      CMS_ROLE_ERROR_GROUP
    )
  })
})
