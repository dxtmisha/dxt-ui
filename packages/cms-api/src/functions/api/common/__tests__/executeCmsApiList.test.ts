import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { desc } from 'drizzle-orm'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import type { CmsPermissionItem } from '../../../../classes/tables/CmsPermissionItem'
import { CmsPermissionManager } from '../../../../classes/tables/CmsPermissionManager'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import {
  executeCmsApiList,
  type ExecuteCmsApiListOptions
} from '../executeCmsApiList'
import type {
  CmsApiListResponse,
  CmsApiResponse
} from '../../../../types/cmsApiTypes'
import {
  type CmsDb,
  type CmsDbItemJson,
  type CmsPermission,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

interface PermissionListOptions extends ExecuteCmsApiListOptions {
  createdOrigin?: string
}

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

describe('executeCmsApiList', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)

    mockDb = {} as CmsDb
    dbInstance = new CmsDbInstance()
    vi.spyOn(dbInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  it('returns paginated list wrapped in executeCmsApi using default and custom options', async () => {
    const first = makePermission({ id: 1, code: 'posts:read' })
    const second = makePermission({ id: 2, code: 'posts:write' })
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(2)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([first, second])

    const result = await executeCmsApiList(
      database => new CmsPermissionManager(database),
      undefined,
      undefined,
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsApiListResponse<CmsDbItemJson<CmsPermissionItem>>>>()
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

  it('applies offset without page, page overriding offset, search, systemStatus, orderBy, and prepare hook', async () => {
    const item = makePermission({ id: 12, code: 'import:run', name: 'Import Run' })
    const orderBy = desc(permissions.id)
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(25)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([item])
    const prepareSpy = vi.fn((manager: CmsPermissionManager, options: PermissionListOptions) => {
      manager.setCreatedOrigin(options.createdOrigin)
    })

    const result = await executeCmsApiList<CmsPermissionManager, PermissionListOptions>(
      database => new CmsPermissionManager(database),
      {
        search: '  import  ',
        systemStatus: CmsSystemStatus.blocked,
        offset: 30,
        page: 2,
        limit: 10,
        orderBy,
        createdOrigin: 'api'
      },
      prepareSpy,
      dbInstance
    )

    expect(prepareSpy).toHaveBeenCalledTimes(1)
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

  it('preserves offset when page is omitted and wraps database errors', async () => {
    vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(50)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([])

    const offsetResult = await executeCmsApiList(
      database => new CmsPermissionManager(database),
      { offset: 15, limit: 5 },
      undefined,
      dbInstance
    )

    expect(offsetResult).toEqual({
      status: 'success',
      data: {
        items: [],
        meta: {
          total: 50,
          page: 4,
          limit: 5,
          offset: 15,
          totalPages: 10,
          hasMore: true
        }
      }
    })
    expect(findSpy).toHaveBeenCalledWith(
      mockDb,
      permissions,
      undefined,
      {
        select: undefined,
        limit: 5,
        offset: 15
      },
      CMS_PERMISSION_ERROR_GROUP
    )

    vi.spyOn(CmsDbQuery, 'count').mockRejectedValueOnce(new Error('DB failure'))
    const errorResult = await executeCmsApiList(
      database => new CmsPermissionManager(database),
      {},
      undefined,
      dbInstance
    )

    expect(isApiSuccess<unknown>(errorResult)).toBe(false)
    expect(errorResult).toEqual({
      status: 'error',
      code: 'SERVER_ERROR',
      message: 'DB failure'
    })
  })

  it('supports async prepare hooks, zero falsy pagination bounds, and omitted databaseInstance', async () => {
    vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(0)
    const findSpy = vi.spyOn(CmsDbQuery, 'find')
    let receivedDb: CmsDbInstance | undefined = dbInstance
    let asyncPrepared = false

    const result = await executeCmsApiList(
      (database) => {
        receivedDb = database
        return new CmsPermissionManager(dbInstance)
      },
      { limit: 0, offset: 0, page: 0 },
      async () => {
        await Promise.resolve()
        asyncPrepared = true
      }
    )

    expect(receivedDb).toBeUndefined()
    expect(asyncPrepared).toBe(true)
    expect(findSpy).not.toHaveBeenCalled()
    expect(result).toEqual({
      status: 'success',
      data: {
        items: [],
        meta: {
          total: 0,
          page: 1,
          limit: 1,
          offset: 0,
          totalPages: 0,
          hasMore: false
        }
      }
    })
  })
})
