import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, isApiSuccess } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CMS_ROLE_ERROR_GROUP } from '../../../../media/errors/cmsRoleErrorCauseList'
import { roles } from '../../../../media/schema/roles'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsRoleCreate } from '../apiCmsRoleCreate'
import type { CmsNewRole } from '../../../../types/cmsDbTypes'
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
    id: 10,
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

describe('apiCmsRoleCreate', () => {
  let mockDb: CmsDb
  let dbInstance: CmsDbInstance

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-01T12:00:00.000Z'))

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

  it('creates a new role record and returns it wrapped in executeCmsApi response', async () => {
    const createdRecord = makeRole({
      id: 10,
      code: 'moderator',
      name: 'Moderator',
      description: 'Content moderator',
      systemStatus: CmsSystemStatus.blocked
    })
    const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValueOnce(createdRecord)

    const result = await apiCmsRoleCreate(
      {
        code: '  moderator  ',
        name: '  Moderator  ',
        description: '  Content moderator  ',
        systemStatus: CmsSystemStatus.blocked
      },
      dbInstance
    )

    expectTypeOf(result).toEqualTypeOf<CmsApiResponse<CmsRoleJson>>()
    expect(isApiSuccess<unknown>(result)).toBe(true)
    expect(result).toEqual({
      status: 'success',
      data: {
        ...createdRecord,
        permissions: [],
        permissionsData: []
      }
    })
    expect(insertSpy).toHaveBeenCalledWith(
      mockDb,
      roles,
      {
        code: 'moderator',
        name: 'Moderator',
        description: 'Content moderator',
        systemStatus: CmsSystemStatus.blocked,
        createdAt: new Date('2026-12-01T12:00:00.000Z'),
        updatedAt: new Date('2026-12-01T12:00:00.000Z')
      },
      CMS_ROLE_ERROR_GROUP
    )
  })

  it('returns verification errors for invalid or missing code and name before querying DB', async () => {
    const insertSpy = vi.spyOn(CmsDbQuery, 'insert')

    const missingCodeResult = await apiCmsRoleCreate(
      { code: '   ', name: 'Valid Name' },
      dbInstance
    )
    expect(isApiSuccess<unknown>(missingCodeResult)).toBe(false)
    expect(missingCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    const missingNameResult = await apiCmsRoleCreate(
      { code: 'editor', name: '' },
      dbInstance
    )
    expect(missingNameResult).toEqual({
      status: 'error',
      code: 'invalidName',
      message: 'Valid name is required.'
    })

    const omittedCodeResult = await apiCmsRoleCreate(
      {} as CmsNewRole,
      dbInstance
    )
    expect(omittedCodeResult).toEqual({
      status: 'error',
      code: 'invalidCode',
      message: 'Valid code is required.'
    })

    expect(insertSpy).not.toHaveBeenCalled()
  })

  it('returns create error when database insert returns undefined', async () => {
    vi.spyOn(CmsDbQuery, 'insert').mockResolvedValueOnce(undefined)

    const result = await apiCmsRoleCreate(
      { code: 'editor', name: 'Editor' },
      dbInstance
    )

    expect(result).toEqual({
      status: 'error',
      code: 'create',
      message: 'Failed to create CMS role.'
    })
  })
})
