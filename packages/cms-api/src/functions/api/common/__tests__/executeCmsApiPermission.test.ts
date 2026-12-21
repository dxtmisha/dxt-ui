import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

const mockAuthenticate = vi.fn()

vi.mock('../../../../classes/auth/CmsAuth', () => ({
  CmsAuth: vi.fn().mockImplementation(function () {
    return {
      authenticate: mockAuthenticate
    }
  })
}))

import { executeCmsApiPermission } from '../executeCmsApiPermission'
import { CMS_AUTH_ERROR_GROUP } from '../../../../media/errors/cmsAuthErrorCauseList'
import type { CmsAuthAuthenticateResult } from '../../../../types/cmsAuthTypes'

function createMockAuthResult(overrides?: {
  hasPermission?: (code: string) => Promise<boolean>
  hasAnyPermission?: (codes: readonly string[]) => Promise<boolean>
}): CmsAuthAuthenticateResult {
  return {
    user: {
      hasPermission: overrides?.hasPermission ?? vi.fn().mockResolvedValue(false),
      hasAnyPermission: overrides?.hasAnyPermission ?? vi.fn().mockResolvedValue(false)
    },
    session: {},
    data: {}
  } as unknown as CmsAuthAuthenticateResult
}

describe('executeCmsApiPermission', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('allows execution when string permission matches and passes authResult to callback', async () => {
    const authResult = createMockAuthResult({
      hasPermission: vi.fn().mockResolvedValue(true)
    })
    mockAuthenticate.mockResolvedValue(authResult)

    const callback = vi.fn().mockResolvedValue({
      status: 'success',
      data: { id: 42 }
    })

    const response = await executeCmsApiPermission('roles:read', callback)

    expect(authResult.user.hasPermission).toHaveBeenCalledWith('roles:read')
    expect(callback).toHaveBeenCalledTimes(1)
    expect(callback).toHaveBeenCalledWith(authResult)
    expect(response).toEqual({
      status: 'success',
      data: { id: 42 }
    })
  })

  it('returns forbidden when string permission is denied', async () => {
    const authResult = createMockAuthResult({
      hasPermission: vi.fn().mockResolvedValue(false)
    })
    mockAuthenticate.mockResolvedValue(authResult)

    const callback = vi.fn()
    const response = await executeCmsApiPermission('roles:delete', callback)

    expect(callback).not.toHaveBeenCalled()
    expect(response.status).toBe('error')
    if (response.status === 'error') {
      expect(response.code).toBe('forbidden')
    }
  })

  it('checks array permissions via hasAnyPermission', async () => {
    const hasAnyPermission = vi.fn().mockResolvedValue(true)
    const authResult = createMockAuthResult({ hasAnyPermission })
    mockAuthenticate.mockResolvedValue(authResult)

    const callback = vi.fn().mockResolvedValue({
      status: 'success',
      data: 'ok'
    })

    const response = await executeCmsApiPermission(['roles:read', 'admin:all'], callback)

    expect(hasAnyPermission).toHaveBeenCalledWith(['roles:read', 'admin:all'])
    expect(callback).toHaveBeenCalledTimes(1)
    expect(response).toEqual({
      status: 'success',
      data: 'ok'
    })
  })

  it('supports async predicate function receiving (user, authResult)', async () => {
    const authResult = createMockAuthResult()
    mockAuthenticate.mockResolvedValue(authResult)

    const predicate = vi.fn().mockResolvedValue(true)
    const callback = vi.fn().mockResolvedValue({
      status: 'success',
      data: 'allowed'
    })

    const response = await executeCmsApiPermission(predicate, callback)

    expect(predicate).toHaveBeenCalledWith(authResult.user, authResult)
    expect(callback).toHaveBeenCalledTimes(1)
    expect(response).toEqual({
      status: 'success',
      data: 'allowed'
    })
  })

  it('returns forbidden when predicate function returns false', async () => {
    const authResult = createMockAuthResult()
    mockAuthenticate.mockResolvedValue(authResult)

    const callback = vi.fn()
    const response = await executeCmsApiPermission(() => false, callback)

    expect(callback).not.toHaveBeenCalled()
    expect(response.status).toBe('error')
    if (response.status === 'error') {
      expect(response.code).toBe('forbidden')
    }
  })

  it('returns unauthorized when caller is not authenticated', async () => {
    mockAuthenticate.mockImplementation(() => {
      ErrorCenterThrow.on({
        group: CMS_AUTH_ERROR_GROUP,
        code: 'unauthorized'
      })
    })

    const callback = vi.fn()
    const response = await executeCmsApiPermission('roles:read', callback)

    expect(callback).not.toHaveBeenCalled()
    expect(response.status).toBe('error')
    if (response.status === 'error') {
      expect(response.code).toBe('unauthorized')
    }
  })
})
