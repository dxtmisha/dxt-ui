import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CookieStorage, ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsSessionItem } from '../../../../classes/tables/CmsSessionItem'
import { CmsUserItem } from '../../../../classes/tables/CmsUserItem'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsAuthLogin } from '../apiCmsAuthLogin'
import { apiCmsAuthLogout } from '../apiCmsAuthLogout'
import { apiCmsAuthLogoutAll } from '../apiCmsAuthLogoutAll'
import { apiCmsAuthMe } from '../apiCmsAuthMe'
import { apiCmsAuthSessionList } from '../apiCmsAuthSessionList'
import { apiCmsAuthSessionRevoke } from '../apiCmsAuthSessionRevoke'
import { CmsSystemStatus } from '../../../../types/cmsDbTypes'
import { CmsUserStatus } from '../../../../types/cmsUserTypes'
import type { CmsAuthSessionData, CmsSessionPublic } from '../../../../types/cmsAuthTypes'

function makeSessionData(): CmsAuthSessionData {
  const now = new Date('2026-12-06T10:00:00.000Z')
  const session: CmsSessionPublic = {
    id: 55,
    userId: 10,
    expiresAt: new Date('2026-12-13T10:00:00.000Z'),
    lastUsedAt: now,
    revokedAt: null,
    ipAddress: '127.0.0.1',
    userAgent: 'Vitest',
    metadata: {},
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now
  }

  return {
    user: {
      id: 10,
      username: 'admin',
      email: 'admin@example.com',
      phone: null,
      firstName: 'Admin',
      lastName: null,
      middleName: null,
      avatar: null,
      bio: null,
      status: CmsUserStatus.active,
      emailVerifiedAt: now,
      phoneVerifiedAt: null,
      twoFactorEnabled: false,
      lastLoginAt: now,
      metadata: {},
      createdOrigin: null,
      systemStatus: CmsSystemStatus.active,
      createdAt: now,
      updatedAt: now,
      roles: [],
      rolesData: []
    },
    session
  }
}

describe('apiCmsAuth*', () => {
  beforeEach(() => {
    registerCmsErrorCauses()
    CmsAuth.reset()
    CookieStorage.reset()
  })

  afterEach(() => {
    CmsAuth.reset()
    CookieStorage.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
  })

  it('apiCmsAuthLogin returns standard CmsApiResponse without exposing raw tokens', async () => {
    const data = makeSessionData()

    vi.spyOn(CmsAuth.prototype, 'login').mockResolvedValue({
      user: new CmsUserItem({ id: 10 }),
      session: new CmsSessionItem({ id: 55 }),
      data
    })

    const response = await apiCmsAuthLogin({
      identifier: 'admin@example.com',
      password: 'Password123!'
    })

    expect(response.status).toBe('success')
    if (response.status === 'success') {
      expect(response.data).toEqual(data)
    }
  })

  it('apiCmsAuthMe returns authenticated session or standard unauthorized error envelope', async () => {
    const data = makeSessionData()

    vi.spyOn(CmsAuth.prototype, 'authenticate').mockResolvedValueOnce({
      user: new CmsUserItem({ id: 10 }),
      session: new CmsSessionItem({ id: 55 }),
      data
    })

    const okResponse = await apiCmsAuthMe()
    expect(okResponse.status).toBe('success')
    if (okResponse.status === 'success') {
      expect(okResponse.data).toEqual(data)
    }

    // Missing cookie -> unauthorized error envelope
    vi.restoreAllMocks()
    const errorResponse = await apiCmsAuthMe()
    expect(errorResponse.status).toBe('error')
    if (errorResponse.status === 'error') {
      expect(errorResponse.code).toBe('unauthorized')
    }
  })

  it('apiCmsAuthLogout, apiCmsAuthLogoutAll, apiCmsAuthSessionList, and apiCmsAuthSessionRevoke return standard CmsApiResponse envelopes', async () => {
    const data = makeSessionData()

    vi.spyOn(CmsAuth.prototype, 'logout').mockResolvedValue({
      revoked: true
    })
    const logoutResponse = await apiCmsAuthLogout()
    expect(logoutResponse).toEqual({ status: 'success', data: { revoked: true } })

    vi.spyOn(CmsAuth.prototype, 'authenticate').mockResolvedValue({
      user: new CmsUserItem({ id: 10 }),
      session: new CmsSessionItem({ id: 55 }),
      data
    })
    vi.spyOn(CmsAuth.prototype, 'logoutAll').mockResolvedValue({
      revokedCount: 2
    })

    const logoutAllResponse = await apiCmsAuthLogoutAll({ keepCurrent: true })
    expect(logoutAllResponse).toEqual({ status: 'success', data: { revokedCount: 2 } })

    vi.spyOn(CmsAuth.prototype, 'getActiveSessions').mockResolvedValue([
      { ...data.session, isCurrent: true }
    ])
    const listResponse = await apiCmsAuthSessionList()
    expect(listResponse.status).toBe('success')
    if (listResponse.status === 'success') {
      expect(listResponse.data).toHaveLength(1)
      expect(listResponse.data[0]?.isCurrent).toBe(true)
    }

    vi.spyOn(CmsAuth.prototype, 'revokeSession').mockResolvedValue(true)
    const clearCookieSpy = vi.spyOn(CmsAuth.prototype, 'clearSessionCookie')
    const revokeSelfResponse = await apiCmsAuthSessionRevoke({ sessionId: 55 })
    expect(revokeSelfResponse).toEqual({ status: 'success', data: { revoked: true } })
    expect(clearCookieSpy).toHaveBeenCalledTimes(1)
  })
})
