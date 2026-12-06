import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsPermissionItem } from '../../../../classes/tables/CmsPermissionItem'
import { CMS_PERMISSION_ERROR_GROUP } from '../../../../media/errors/cmsPermissionErrorCauseList'
import { permissions } from '../../../../media/schema/permissions'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { executeCmsApiGetByCode } from '../executeCmsApiGetByCode'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import {
  type CmsDb,
  type CmsDbItemJson,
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

describe('executeCmsApiGetByCode', () => {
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

  it('loads by ID when id is provided and by normalized code when id is omitted', async () => {
    const byIdRecord = makePermission({ id: 7, code: 'posts:write' })
    const byCodeRecord = makePermission({ id: 3, code: 'posts:delete' })
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(byIdRecord)
      .mockResolvedValueOnce(byCodeRecord)

    const idResult = await executeCmsApiGetByCode(
      database => new CmsPermissionItem(undefined, database),
      { id: 7, code: 'ignored' },
      CMS_PERMISSION_ERROR_GROUP,
      dbInstance
    )

    expectTypeOf(idResult).toEqualTypeOf<CmsApiResponse<CmsDbItemJson<CmsPermissionItem>>>()
    expect(isApiSuccess<unknown>(idResult)).toBe(true)
    expect(idResult).toEqual({
      status: 'success',
      data: byIdRecord
    })

    const codeResult = await executeCmsApiGetByCode(
      database => new CmsPermissionItem(undefined, database),
      { code: '  posts:delete  ' },
      CMS_PERMISSION_ERROR_GROUP,
      dbInstance
    )
    expect(codeResult).toEqual({
      status: 'success',
      data: byCodeRecord
    })
    expect(findOneSpy).toHaveBeenCalledTimes(2)
    expect(findOneSpy).toHaveBeenCalledWith(
      mockDb,
      permissions,
      expect.anything(),
      undefined,
      CMS_PERMISSION_ERROR_GROUP
    )
  })

  it('returns invalidId, invalidCode, and notFound errors', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)

    const invalidIdResult = await executeCmsApiGetByCode(
      database => new CmsPermissionItem(undefined, database),
      { id: 0 },
      CMS_PERMISSION_ERROR_GROUP,
      dbInstance
    )
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })

    const invalidCodeResult = await executeCmsApiGetByCode(
      database => new CmsPermissionItem(undefined, database),
      { code: 'bad code' },
      CMS_PERMISSION_ERROR_GROUP,
      dbInstance
    )
    expect(invalidCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    const notFoundResult = await executeCmsApiGetByCode(
      database => new CmsPermissionItem(undefined, database),
      { id: 404 },
      CMS_PERMISSION_ERROR_GROUP,
      dbInstance
    )
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })

    const emptyOptionsResult = await executeCmsApiGetByCode(
      database => new CmsPermissionItem(undefined, database),
      {},
      CMS_PERMISSION_ERROR_GROUP,
      dbInstance
    )
    expect(emptyOptionsResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS permissions were not found.'
    })

    expect(findOneSpy).toHaveBeenCalledTimes(1)
  })

  it('prioritizes falsy zero id over valid code and forwards undefined databaseInstance when omitted', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
    let receivedDb: CmsDbInstance | undefined = dbInstance

    const result = await executeCmsApiGetByCode(
      (database) => {
        receivedDb = database
        return new CmsPermissionItem(undefined, dbInstance)
      },
      { id: 0, code: 'posts:read' },
      CMS_PERMISSION_ERROR_GROUP
    )

    expect(receivedDb).toBeUndefined()
    expect(findOneSpy).not.toHaveBeenCalled()
    expect(result).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })
  })
})
