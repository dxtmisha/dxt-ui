import { desc } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import type { CmsPermissionItem } from '../../../../classes/tables/CmsPermissionItem'
import { CmsPermissionManager } from '../../../../classes/tables/CmsPermissionManager'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import {
  executeCmsApiListCreatedOrigin,
  type ExecuteCmsApiListCreatedOriginOptions
} from '../executeCmsApiListCreatedOrigin'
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

interface CustomOriginListOptions extends ExecuteCmsApiListCreatedOriginOptions {
  customFlag?: boolean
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

describe('executeCmsApiListCreatedOrigin', () => {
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

  it('applies createdOrigin filter alongside standard list options and custom prepare hook', async () => {
    const item = makePermission({ id: 9, code: 'posts:edit', createdOrigin: 'api' })
    const orderBy = desc(permissions.id)
    const countSpy = vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(15)
    const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([item])
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)
    let capturedOrigin: string | undefined
    const prepareSpy = vi.fn((manager: CmsPermissionManager, _options: CustomOriginListOptions) => {
      capturedOrigin = manager.getCreatedOrigin()
    })

    const result = await executeCmsApiListCreatedOrigin<CmsPermissionManager, CustomOriginListOptions>(
      database => new CmsPermissionManager(database),
      {
        search: '  posts  ',
        systemStatus: CmsSystemStatus.active,
        createdOrigin: '  api  ',
        page: 2,
        limit: 5,
        orderBy,
        customFlag: true
      },
      prepareSpy,
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsApiListResponse<CmsDbItemJson<CmsPermissionItem>>>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(capturedOrigin).toBe('api')
    expect(prepareSpy).toHaveBeenCalledTimes(1)
    expect(result).toEqual({
      status: 'success',
      data: {
        items: [item],
        meta: {
          total: 15,
          page: 2,
          limit: 5,
          offset: 5,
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
        limit: 5,
        offset: 5
      },
      CMS_PERMISSION_ERROR_GROUP
    )
  })

  it('skips createdOrigin WHERE condition when createdOrigin is omitted or invalid', async () => {
    vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(0)
    const findSpy = vi.spyOn(CmsDbQuery, 'find')

    const result = await executeCmsApiListCreatedOrigin(
      database => new CmsPermissionManager(database),
      { createdOrigin: '   ' },
      undefined,
      dbInstance
    )

    expect(result).toEqual({
      status: 'success',
      data: {
        items: [],
        meta: {
          total: 0,
          page: 1,
          limit: 20,
          offset: 0,
          totalPages: 0,
          hasMore: false
        }
      }
    })
    expect(findSpy).not.toHaveBeenCalled()
  })

  it('supports async prepare hooks, preserves caller options, and passes undefined databaseInstance when omitted', async () => {
    vi.spyOn(CmsDbQuery, 'count').mockResolvedValueOnce(0)
    const options = { createdOrigin: '  cli  ', limit: 10 }
    const snapshot = { ...options }
    let receivedDb: CmsDbInstance | undefined = dbInstance
    let preparedOrigin: string | undefined

    const result = await executeCmsApiListCreatedOrigin(
      (database) => {
        receivedDb = database
        return new CmsPermissionManager(dbInstance)
      },
      options,
      async (manager) => {
        await Promise.resolve()
        preparedOrigin = manager.getCreatedOrigin()
      }
    )

    expect(receivedDb).toBeUndefined()
    expect(preparedOrigin).toBe('cli')
    expect(options).toEqual(snapshot)
    expect(result).toEqual({
      status: 'success',
      data: {
        items: [],
        meta: {
          total: 0,
          page: 1,
          limit: 10,
          offset: 0,
          totalPages: 0,
          hasMore: false
        }
      }
    })
  })
})
