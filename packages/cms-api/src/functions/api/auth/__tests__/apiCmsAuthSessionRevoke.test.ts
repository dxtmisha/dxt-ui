import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { CookieStorage, ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsAuthToken } from '../../../../classes/auth/CmsAuthToken'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsSessionItem } from '../../../../classes/tables/CmsSessionItem'
import { CmsUserItem } from '../../../../classes/tables/CmsUserItem'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsAuthSessionRevoke, type ApiCmsAuthSessionRevokeData } from '../apiCmsAuthSessionRevoke'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import {
  type CmsDb,
  type CmsSession,
  CmsSystemStatus,
  type CmsUser
} from '../../../../types/cmsDbTypes'
import { CmsUserStatus } from '../../../../types/cmsUserTypes'

function makeUser(): CmsUser {
  const now = new Date('2026-12-06T10:00:00.000Z')
  return {
    id: 10,
    username: 'admin',
    email: 'admin@example.com',
    phone: null,
    firstName: 'Admin',
    lastName: null,
    middleName: null,
    avatar: null,
    bio: null,
    passwordHash: null,
    status: CmsUserStatus.active,
    emailVerifiedAt: now,
    phoneVerifiedAt: null,
    twoFactorEnabled: false,
    lastLoginAt: now,
    metadata: {},
    createdOrigin: null,
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now
  }
}

function makeSession(overrides: Partial<CmsSession> = {}): CmsSession {
  const now = new Date('2026-12-06T10:00:00.000Z')
  return {
    id: 55,
    userId: 10,
    tokenHash: 'a'.repeat(64),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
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

describe('apiCmsAuthSessionRevoke', () => {
  let databaseInstance: CmsDbInstance
  let incomingCookieHeader: string
  let writtenCookies: Array<{ key: string, cookie: string }>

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
      (key, _value, cookie) => {
        writtenCookies.push({ key, cookie })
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

  it('revokes another owned session without clearing the caller cookie and skips touch()', async () => {
    const rawToken = CmsAuthToken.generate()
    incomingCookieHeader = `cms_session=${rawToken}`

    const userRecord = makeUser()
    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession({ id: 55, userId: 10 }))
      .mockResolvedValueOnce(userRecord)
      .mockResolvedValueOnce(makeSession({ id: 56, userId: 10 }))
    vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
      ...userRecord,
      roles: []
    } as never)
    const touchSpy = vi.spyOn(CmsSessionItem.prototype, 'touch')
    const revokeSpy = vi.spyOn(CmsSessionItem.prototype, 'revoke').mockImplementation(async function (this: CmsSessionItem) {
      return this
    })

    const response = await apiCmsAuthSessionRevoke(
      { sessionId: 56 },
      undefined,
      databaseInstance
    )

    expectTypeOf(response).toEqualTypeOf<CmsApiResponse<ApiCmsAuthSessionRevokeData>>()
    expect(response).toEqual({
      status: 'success',
      data: { revoked: true }
    })
    expect(touchSpy).not.toHaveBeenCalled()
    expect(revokeSpy).toHaveBeenCalledTimes(1)
    expect(writtenCookies).toHaveLength(0)
  })

  it('clears the caller cookie when revoking the caller own current session', async () => {
    const rawToken = CmsAuthToken.generate()
    incomingCookieHeader = `cms_session=${rawToken}`

    const userRecord = makeUser()
    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession({ id: 55, userId: 10 }))
      .mockResolvedValueOnce(userRecord)
      .mockResolvedValueOnce(makeSession({ id: 55, userId: 10 }))
    vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
      ...userRecord,
      roles: []
    } as never)
    vi.spyOn(CmsSessionItem.prototype, 'revoke').mockImplementation(async function (this: CmsSessionItem) {
      return this
    })

    const response = await apiCmsAuthSessionRevoke(
      { sessionId: 55 },
      undefined,
      databaseInstance
    )

    expect(response).toEqual({
      status: 'success',
      data: { revoked: true }
    })
    expect(writtenCookies).toHaveLength(1)
    expect(writtenCookies[0]?.cookie).toContain('Max-Age=-1')
  })

  it('enforces IDOR protection, notFound, invalidId, and unauthorized error envelopes', async () => {
    // 1. Unauthenticated
    const unauthorizedResponse = await apiCmsAuthSessionRevoke(
      { sessionId: 55 },
      undefined,
      databaseInstance
    )
    expect(unauthorizedResponse).toMatchObject({ status: 'error', code: 'unauthorized' })

    const rawToken = CmsAuthToken.generate()
    const userRecord = makeUser()
    vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
      ...userRecord,
      roles: []
    } as never)

    // 2. Invalid sessionId
    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession({ id: 55, userId: 10 }))
      .mockResolvedValueOnce(userRecord)
    expect(await apiCmsAuthSessionRevoke({ token: rawToken, sessionId: 0 }, undefined, databaseInstance))
      .toMatchObject({ status: 'error', code: 'invalidId' })

    // 3. Not found
    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession({ id: 55, userId: 10 }))
      .mockResolvedValueOnce(userRecord)
      .mockResolvedValueOnce(null)
    expect(await apiCmsAuthSessionRevoke({ token: rawToken, sessionId: 999 }, undefined, databaseInstance))
      .toMatchObject({ status: 'error', code: 'notFound' })

    // 4. Cross-user IDOR attempt -> forbidden
    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession({ id: 55, userId: 10 }))
      .mockResolvedValueOnce(userRecord)
      .mockResolvedValueOnce(makeSession({ id: 99, userId: 999 }))
    expect(await apiCmsAuthSessionRevoke({ token: rawToken, sessionId: 99 }, undefined, databaseInstance))
      .toMatchObject({ status: 'error', code: 'forbidden' })
  })
})
