import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_ROLE_ERROR_GROUP } from '../../../../media/errors/cmsRoleErrorCauseList'
import { roles } from '../../../../media/schema/roles'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsRoleUpdate } from '../apiCmsRoleUpdate'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsAuthAuthenticateResult } from '../../../../types/cmsAuthTypes'
import {
  type CmsDb,
  type CmsRole,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'
import type { CmsRoleJson } from '../../../../types/cmsRoleTypes'

function makeRole(overrides: Partial<CmsRole> = {}): CmsRole {
  const now = new Date('2026-12-01T12:00:00.000Z')
  return {
    id: 5,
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

describe('apiCmsRoleUpdate', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-01T13:00:00.000Z'))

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
    vi.useRealTimers()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  it('loads the existing role, updates provided fields, and returns wrapped response', async () => {
    const existing = makeRole({ id: 5, code: 'editor', name: 'Old Name' })
    const updated = makeRole({
      id: 5,
      code: 'reviewer',
      name: 'New Name',
      description: 'Updated description',
      systemStatus: CmsSystemStatus.blocked,
      updatedAt: new Date('2026-12-01T13:00:00.000Z')
    })

    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(existing)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(updated)

    const result = await apiCmsRoleUpdate(
      {
        id: 5,
        code: '  reviewer  ',
        name: '  New Name  ',
        description: '  Updated description  ',
        systemStatus: CmsSystemStatus.blocked
      },
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsRoleJson>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: {
        ...updated,
        permissions: [],
        permissionsData: []
      }
    })
    expect(updateSpy).toHaveBeenCalledWith(
      mockDb,
      roles,
      expect.anything(),
      {
        code: 'reviewer',
        name: 'New Name',
        description: 'Updated description',
        systemStatus: CmsSystemStatus.blocked,
        updatedAt: new Date('2026-12-01T13:00:00.000Z')
      },
      CMS_ROLE_ERROR_GROUP
    )
  })

  it('returns notFound, invalidId, validation errors, and allows system record updates', async () => {
    const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(makeRole({ id: 5 }))
      .mockResolvedValueOnce(makeRole({ id: 1, createdOrigin: 'system' }))
      .mockResolvedValueOnce(undefined)
    const updateSpy = vi.spyOn(CmsDbQuery, 'update')
      .mockResolvedValueOnce(makeRole({ id: 1, createdOrigin: 'system' }))

    const notFoundResult = await apiCmsRoleUpdate(
      { id: 404, name: 'Missing' },
      dbInstance
    )
    expect(notFoundResult).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'Requested CMS role was not found.'
    })

    const invalidIdResult = await apiCmsRoleUpdate(
      { id: -1, name: 'Invalid' },
      dbInstance
    )
    expect(invalidIdResult).toEqual({
      status: 'error',
      code: 'invalidId',
      message: 'Valid positive integer record ID is required.'
    })

    const invalidNameResult = await apiCmsRoleUpdate(
      { id: 5, name: '   ' },
      dbInstance
    )
    expect(invalidNameResult).toEqual({
      status: 'error',
      code: 'invalidName',
      message: 'Valid name is required.'
    })

    const systemResult = await apiCmsRoleUpdate(
      { id: 1, name: 'Updated System' },
      dbInstance
    )
    expect(systemResult).toMatchObject({ status: 'success' })

    expect(findOneSpy).toHaveBeenCalledTimes(4)
    expect(updateSpy).toHaveBeenCalledTimes(1)
  })
})
