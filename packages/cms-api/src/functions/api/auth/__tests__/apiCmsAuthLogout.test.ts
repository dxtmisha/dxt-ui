import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { CookieStorage, ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsAuthToken } from '../../../../classes/auth/CmsAuthToken'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsSessionItem } from '../../../../classes/tables/CmsSessionItem'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsAuthLogout, type ApiCmsAuthLogoutData } from '../apiCmsAuthLogout'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import {
  type CmsDb,
  type CmsSession,
  CmsSystemStatus
} from '../../../../types/cmsDbTypes'

function makeSession(overrides: Partial<CmsSession> = {}): CmsSession {
  const now = new Date('2026-12-06T10:00:00.000Z')
  return {
    id: 55,
    userId: 10,
    tokenHash: 'a'.repeat(64),
    expiresAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
    lastUsedAt: now,
    revokedAt: null,
    ipAddress: '127.0.0.1',
    userAgent: 'Vitest',
    metadata: {},
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('apiCmsAuthLogout', () => {
  let databaseInstance: CmsDbInstance
  let incomingCookieHeader: string
  let writtenCookies: Array<{ key: string, value: string, cookie: string }>

  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    CmsAuth.reset()
    CookieStorage.reset()
    incomingCookieHeader = ''
    writtenCookies = []

    CookieStorage.init(
      undefined,
      () => incomingCookieHeader,
      (key, value, cookie) => {
        writtenCookies.push({ key, value, cookie })
      }
    )

    databaseInstance = new CmsDbInstance('postgres://test')
    vi.spyOn(databaseInstance, 'get').mockReturnValue({} as CmsDb)
  })

  afterEach(() => {
    CmsAuth.reset()
    CookieStorage.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('revokes active cookie session, clears cookie, and returns { revoked: true }', async () => {
    const rawToken = CmsAuthToken.generate()
    incomingCookieHeader = `cms_session=${rawToken}`

    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(
      makeSession({ tokenHash: await CmsAuthToken.hash(rawToken) })
    )
    const revokeSpy = vi.spyOn(CmsSessionItem.prototype, 'revoke').mockImplementation(async function (this: CmsSessionItem) {
      return this
    })

    const response = await apiCmsAuthLogout(undefined, undefined, databaseInstance)

    expectTypeOf(response).toEqualTypeOf<CmsApiResponse<ApiCmsAuthLogoutData>>()
    expect(response).toEqual({
      status: 'success',
      data: { revoked: true }
    })
    expect(revokeSpy).toHaveBeenCalledTimes(1)
    expect(writtenCookies).toHaveLength(1)
    expect(writtenCookies[0]?.cookie).toContain('Max-Age=-1')
  })

  it('clears cookie and returns { revoked: false } when no token or already revoked', async () => {
    const emptyResponse = await apiCmsAuthLogout({}, { cookieName: 'custom_sid' }, databaseInstance)
    expect(emptyResponse).toEqual({
      status: 'success',
      data: { revoked: false }
    })
    expect(writtenCookies[0]?.key).toBe('custom_sid')
    expect(writtenCookies[0]?.cookie).toContain('Max-Age=-1')

    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makeSession({ revokedAt: new Date() }))
    const alreadyRevoked = await apiCmsAuthLogout({ token: 'raw-token' }, undefined, databaseInstance)
    expect(alreadyRevoked).toEqual({
      status: 'success',
      data: { revoked: false }
    })
  })

  it('wraps unexpected database errors into standard CmsApiErrorResponse in SSR runtime', async () => {
    vi.stubGlobal('window', undefined)
    vi.stubGlobal('document', undefined)
    vi.spyOn(CmsDbQuery, 'findOne').mockRejectedValueOnce(new Error('DB connection lost'))

    const response = await apiCmsAuthLogout({ token: 'valid-token' }, undefined, databaseInstance)
    expect(response.status).toBe('error')
  })
})
