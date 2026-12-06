import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { CookieStorage, ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsAuthToken } from '../../../../classes/auth/CmsAuthToken'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsSessionItem } from '../../../../classes/tables/CmsSessionItem'
import { CmsUserItem } from '../../../../classes/tables/CmsUserItem'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsAuthMe } from '../apiCmsAuthMe'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsAuthSessionData } from '../../../../types/cmsAuthTypes'
import {
  type CmsDb,
  type CmsSession,
  CmsSystemStatus,
  type CmsUser
} from '../../../../types/cmsDbTypes'
import { CmsUserStatus } from '../../../../types/cmsUserTypes'

function makeUser(overrides: Partial<CmsUser> = {}): CmsUser {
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
    passwordHash: 'secret-hash',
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
    ...overrides
  }
}

function makeSession(overrides: Partial<CmsSession> = {}): CmsSession {
  const now = new Date('2026-12-06T10:00:00.000Z')
  return {
    id: 55,
    userId: 10,
    tokenHash: 'a'.repeat(64),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    lastUsedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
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

describe('apiCmsAuthMe', () => {
  let databaseInstance: CmsDbInstance
  let incomingCookieHeader: string
  let writtenCookies: Array<{ key: string, value: string }>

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
      (key, value) => {
        writtenCookies.push({ key, value })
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

  it('returns public user and session payload without secrets and refreshes sliding cookie', async () => {
    const rawToken = CmsAuthToken.generate()
    const userRecord = makeUser()
    incomingCookieHeader = `cms_session=${rawToken}`

    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession())
      .mockResolvedValueOnce(userRecord)
    const touchSpy = vi.spyOn(CmsSessionItem.prototype, 'touch').mockImplementation(async function (this: CmsSessionItem) {
      return this
    })
    vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
      ...userRecord,
      roles: []
    } as never)

    const response = await apiCmsAuthMe(undefined, undefined, databaseInstance)

    expectTypeOf(response).toEqualTypeOf<CmsApiResponse<CmsAuthSessionData>>()
    expect(response.status).toBe('success')
    expect(touchSpy).toHaveBeenCalledTimes(1)
    expect(writtenCookies).toHaveLength(1)
    expect(writtenCookies[0]?.value).toBe(rawToken)

    if (response.status === 'success') {
      expect(response.data.user.id).toBe(10)
      expect(response.data.session.id).toBe(55)
      expect('tokenHash' in (response.data.session as Record<string, unknown>)).toBe(false)
    }
  })

  it('respects skipTouch: true and explicit token override', async () => {
    const rawToken = CmsAuthToken.generate()
    const userRecord = makeUser()

    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession())
      .mockResolvedValueOnce(userRecord)
    const touchSpy = vi.spyOn(CmsSessionItem.prototype, 'touch')
    vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
      ...userRecord,
      roles: []
    } as never)

    const response = await apiCmsAuthMe(
      { token: rawToken, skipTouch: true },
      undefined,
      databaseInstance
    )

    expect(response.status).toBe('success')
    expect(touchSpy).not.toHaveBeenCalled()
    expect(writtenCookies).toHaveLength(0)
  })

  it('returns unauthorized error envelope when session is missing or user is blocked in SSR runtime', async () => {
    vi.stubGlobal('window', undefined)
    vi.stubGlobal('document', undefined)

    const missingResponse = await apiCmsAuthMe(undefined, undefined, databaseInstance)
    expect(missingResponse).toMatchObject({ status: 'error', code: 'unauthorized' })

    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession())
      .mockResolvedValueOnce(makeUser({ status: CmsUserStatus.blocked }))

    const blockedResponse = await apiCmsAuthMe({ token: 'some-token' }, undefined, databaseInstance)
    expect(blockedResponse).toMatchObject({ status: 'error', code: 'unauthorized' })
  })
})
