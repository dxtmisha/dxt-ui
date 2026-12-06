import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsPermissionItem } from '../../../../classes/tables/CmsPermissionItem'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import {
  executeCmsApiGet,
  type ExecuteCmsApiGetOptions
} from '../executeCmsApiGet'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import {
  type CmsDb,
  type CmsDbItemJson,
  type CmsPermission,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

interface PermissionGetOptions extends ExecuteCmsApiGetOptions {
  code?: string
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

describe('executeCmsApiGet', () => {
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

  it('loads an entity by id by default when custom loader is omitted', async () => {
    const record = makePermission({ id: 7, code: 'users:read' })
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

    const result = await executeCmsApiGet(
      database => new CmsPermissionItem(undefined, database),
      { id: 7 },
      CMS_PERMISSION_ERROR_GROUP,
      undefined,
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsDbItemJson<CmsPermissionItem>>>()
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

  it('supports custom loader callback overriding the default id-only lookup', async () => {
    const record = makePermission({ id: 3, code: 'roles:manage' })
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

    const result = await executeCmsApiGet<CmsPermissionItem, PermissionGetOptions>(
      database => new CmsPermissionItem(undefined, database),
      { code: '  roles:manage  ' },
      CMS_PERMISSION_ERROR_GROUP,
      async (item, options) => {
        if (options?.id !== undefined) {
          await item.load(options.id)
        } else if (options?.code !== undefined) {
          await item.loadByCode(options.code, true)
        }
      },
      dbInstance
    )

    expect(findOneSpy).toHaveBeenCalledTimes(1)
    expect(result).toEqual({
      status: 'success',
      data: record
    })
  })

  it('returns invalidId, invalidCode, and notFound errors via executeCmsApi', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)

    const invalidIdResult = await executeCmsApiGet(
      database => new CmsPermissionItem(undefined, database),
      { id: 0 },
      CMS_PERMISSION_ERROR_GROUP,
      undefined,
      dbInstance
    )
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })

    const emptyDefaultResult = await executeCmsApiGet(
      database => new CmsPermissionItem(undefined, database),
      {},
      CMS_PERMISSION_ERROR_GROUP,
      undefined,
      dbInstance
    )
    expect(emptyDefaultResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })

    const notFoundResult = await executeCmsApiGet(
      database => new CmsPermissionItem(undefined, database),
      { id: 404 },
      CMS_PERMISSION_ERROR_GROUP,
      undefined,
      dbInstance
    )
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })

    const invalidCodeResult = await executeCmsApiGet<CmsPermissionItem, PermissionGetOptions>(
      database => new CmsPermissionItem(undefined, database),
      { code: 'bad code' },
      CMS_PERMISSION_ERROR_GROUP,
      async (item, options) => {
        if (options?.code !== undefined) {
          await item.loadByCode(options.code, true)
        }
      },
      dbInstance
    )
    expect(invalidCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })
    expect(findOneSpy).toHaveBeenCalledTimes(1)

    let receivedDb: CmsDbInstance | undefined = dbInstance
    const missingOptionsResult = await executeCmsApiGet(
      (database) => {
        receivedDb = database
        return new CmsPermissionItem(undefined, dbInstance)
      },
      undefined as unknown as ExecuteCmsApiGetOptions,
      CMS_PERMISSION_ERROR_GROUP
    )

    expect(receivedDb).toBeUndefined()
    expect(missingOptionsResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })
  })
})
