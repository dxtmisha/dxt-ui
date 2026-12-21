import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_ROLE_ERROR_GROUP } from '../../../../media/errors/cmsRoleErrorCauseList'
import { roles } from '../../../../media/schema/roles'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsRoleGet } from '../apiCmsRoleGet'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsAuthAuthenticateResult } from '../../../../types/cmsAuthTypes'
import {
  type CmsDb,
  type CmsPermission,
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
    description: 'Editorial role',
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-12-01T10:00:00.000Z')
  return {
    id: 11,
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

function createRoleSelectMock(rows: unknown[] = []): CmsDb {
  const orderBy = vi.fn().mockResolvedValue(rows)
  const where = vi.fn(() => ({ orderBy }))
  const innerJoin = vi.fn(() => ({ where }))
  const from = vi.fn(() => ({ innerJoin }))
  const select = vi.fn(() => ({ from }))

  return { select } as unknown as CmsDb
}

describe('apiCmsRoleGet', () => {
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

  it('fetches a role record with its assigned permissions by ID and wraps it in success response', async () => {
    const permission = makePermission()
    const roleDb = createRoleSelectMock([{ record: permission }])
    vi.spyOn(dbInstance, 'get').mockReturnValue(roleDb)

    const record = makeRole({ id: 7, code: 'admin' })
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

    const result = await apiCmsRoleGet({ id: 7 }, dbInstance)
    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsRoleJson>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: {
        ...record,
        permissions: [permission.code],
        permissionsData: [permission]
      }
    })
    expect(findOneSpy).toHaveBeenCalledWith(
      roleDb,
      roles,
      expect.anything(),
      undefined,
      CMS_ROLE_ERROR_GROUP
    )
  })

  it('fetches a role record by normalized code when ID is not provided', async () => {
    const record = makeRole({ id: 3, code: 'viewer' })
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(record)

    const result = await apiCmsRoleGet({ code: '  viewer  ' }, dbInstance)
    expect(findOneSpy).toHaveBeenCalledTimes(1)
    expect(result).toEqual({
      status: 'success',
      data: {
        ...record,
        permissions: [],
        permissionsData: []
      }
    })
  })

  it('returns invalidId, invalidCode, and notFound errors', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(undefined)

    const notFoundResult = await apiCmsRoleGet({ id: 404 }, dbInstance)
    expect(isApiSuccess<unknown>(notFoundResult)).toBe(false)
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS role was not found.'
    })

    const invalidIdResult = await apiCmsRoleGet({ id: 0 }, dbInstance)
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })

    const invalidCodeResult = await apiCmsRoleGet({ code: 'bad code' }, dbInstance)
    expect(invalidCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    const emptyOptionsResult = await apiCmsRoleGet({}, dbInstance)
    expect(emptyOptionsResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS role was not found.'
    })

    expect(findOneSpy).toHaveBeenCalledTimes(1)
  })
})
