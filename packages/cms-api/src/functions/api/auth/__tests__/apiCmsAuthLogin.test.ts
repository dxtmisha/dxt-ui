import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { type CookieOptions, CookieStorage, ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsAuthToken } from '../../../../classes/auth/CmsAuthToken'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsPassword } from '../../../../classes/CmsPassword'
import { CmsStorage } from '../../../../classes/CmsStorage'
import { CmsUserItem } from '../../../../classes/tables/CmsUserItem'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsAuthLogin } from '../apiCmsAuthLogin'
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
    lastName: 'User',
    middleName: null,
    avatar: null,
    bio: null,
    passwordHash: 'mock:StrongPass123!',
    status: CmsUserStatus.active,
    emailVerifiedAt: now,
    phoneVerifiedAt: null,
    twoFactorEnabled: false,
    lastLoginAt: null,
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

describe('apiCmsAuthLogin', () => {
  let databaseInstance: CmsDbInstance
  let writtenCookies: Array<{ key: string, value: string, options?: CookieOptions }>

  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    CmsAuth.reset()
    CmsStorage.reset()
    CookieStorage.reset()
    writtenCookies = []

    CookieStorage.init(
      undefined,
      () => '',
      (key, value, _cookie, options) => {
        writtenCookies.push({ key, value, options })
      }
    )
    CmsPassword.init(
      password => `mock:${password}`,
      (password, hash) => hash === `mock:${password}`
    )

    databaseInstance = new CmsDbInstance('postgres://test')
    vi.spyOn(databaseInstance, 'get').mockReturnValue({} as CmsDb)
  })

  afterEach(() => {
    CmsAuth.reset()
    CmsPassword.reset()
    CmsStorage.reset()
    CookieStorage.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('authenticates user, writes HttpOnly cookie, and returns safe CmsAuthSessionData envelope', async () => {
    const userRecord = makeUser()
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(userRecord)
    const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockImplementation(async (_db, _table, values) => makeSession({
      ...(values as Partial<CmsSession>)
    }))
    vi.spyOn(CmsDbQuery, 'update').mockImplementation(async (_db, _table, _where, values) => ({
      ...userRecord,
      ...(values as Partial<CmsUser>)
    }))
    vi.spyOn(CmsUserItem.prototype, 'getRoleItems').mockResolvedValue([])

    const response = await apiCmsAuthLogin(
      {
        identifier: 'ADMIN@EXAMPLE.COM',
        password: 'StrongPass123!',
        ipAddress: '203.0.113.10',
        userAgent: 'Vitest/1.0'
      },
      { cookieName: 'custom_sid' },
      databaseInstance
    )

    expectTypeOf(response).toEqualTypeOf<CmsApiResponse<CmsAuthSessionData>>()
    expect(response.status).toBe('success')
    expect(writtenCookies).toHaveLength(1)
    expect(writtenCookies[0]?.key).toBe('custom_sid')

    const inserted = insertSpy.mock.calls[0]?.[2] as Partial<CmsSession>
    expect(inserted.tokenHash).toBe(await CmsAuthToken.hash(writtenCookies[0]!.value))

    if (response.status === 'success') {
      expect(response.data.user.email).toBe('admin@example.com')
      expect('passwordHash' in (response.data.user as Record<string, unknown>)).toBe(false)
      expect('tokenHash' in (response.data.session as Record<string, unknown>)).toBe(false)
    }
  })

  it('converts invalidCredentials, accountInactive, and rateLimited into standard error envelopes', async () => {
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(makeUser({ status: CmsUserStatus.blocked }))
    const authConfig = {
      rateLimitOptions: { maxAttempts: 2, windowMs: 60_000, lockoutMs: 60_000 }
    }

    const wrongPass = await apiCmsAuthLogin(
      { identifier: 'admin@example.com', password: 'Wrong' },
      authConfig,
      databaseInstance
    )
    expect(wrongPass).toMatchObject({ status: 'error', code: 'invalidCredentials' })

    const blockedAccount = await apiCmsAuthLogin(
      { identifier: 'admin@example.com', password: 'StrongPass123!' },
      authConfig,
      databaseInstance
    )
    expect(blockedAccount).toMatchObject({ status: 'error', code: 'accountInactive' })

    const lockedOut = await apiCmsAuthLogin(
      { identifier: 'admin@example.com', password: 'StrongPass123!' },
      authConfig,
      databaseInstance
    )
    expect(lockedOut).toMatchObject({ status: 'error', code: 'rateLimited' })
  })

  it('operates cleanly in SSR runtime without browser globals', async () => {
    vi.stubGlobal('window', undefined)
    vi.stubGlobal('document', undefined)

    const response = await apiCmsAuthLogin(
      { identifier: '', password: '' },
      undefined,
      databaseInstance
    )

    expect(response).toMatchObject({ status: 'error', code: 'invalidCredentials' })
  })
})
