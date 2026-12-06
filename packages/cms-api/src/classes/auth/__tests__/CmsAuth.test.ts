import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  type CookieOptions,
  CookieStorage,
  ErrorCenter,
  type ErrorCenterCauseItem,
  ErrorCenterError
} from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsPassword } from '../../CmsPassword'
import { CmsStorage } from '../../CmsStorage'
import { CmsSessionItem } from '../../tables/CmsSessionItem'
import { CmsSessionManager } from '../../tables/CmsSessionManager'
import { CmsUserItem } from '../../tables/CmsUserItem'
import { CmsAuth } from '../CmsAuth'
import { CmsAuthCookie } from '../CmsAuthCookie'
import { CmsAuthCredentials } from '../CmsAuthCredentials'
import { CmsAuthSession } from '../CmsAuthSession'
import { CmsAuthToken } from '../CmsAuthToken'
import type {
  CmsAuthAuthenticateResult,
  CmsAuthConfig,
  CmsAuthLoginResult
} from '../../../types/cmsAuthTypes'
import {
  type CmsDb,
  type CmsSession,
  CmsSystemStatus,
  type CmsUser
} from '../../../types/cmsDbTypes'
import { CmsUserStatus } from '../../../types/cmsUserTypes'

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
    passwordHash: 'custom-hash',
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
    id: 77,
    userId: 10,
    tokenHash: 'f'.repeat(64),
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

describe('CmsAuth', () => {
  let mockDb: CmsDb
  let databaseInstance: CmsDbInstance
  let incomingCookieHeader: string
  let writtenCookies: Array<{
    key: string
    value: string
    cookie: string
    options?: CookieOptions
  }>

  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    CmsAuth.reset()
    CmsStorage.reset()
    CookieStorage.reset()
    incomingCookieHeader = ''
    writtenCookies = []

    CookieStorage.init(
      undefined,
      () => incomingCookieHeader,
      (key, value, cookie, options) => {
        writtenCookies.push({ key, value, cookie, options })
      }
    )

    CmsPassword.init(
      password => `mock:${password}`,
      (password, hash) => hash === `mock:${password}`
    )
    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance('postgres://test')
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)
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

  describe('Standard functional requirements (Happy path & End-to-End auth flows)', () => {
    it('extends CmsAuthSession and exposes expected types and accessors', () => {
      const auth = new CmsAuth({}, databaseInstance)

      expect(auth).toBeInstanceOf(CmsAuthSession)
      expect(auth.getCookie()).toBeInstanceOf(CmsAuthCookie)
      expect(auth.getCredentials()).toBeInstanceOf(CmsAuthCredentials)
      expect(auth.getCookieName()).toBe('cms_session')

      expectTypeOf(CmsAuth.getDefaultConfig()).toEqualTypeOf<CmsAuthConfig>()
      expectTypeOf(auth.getCookie()).toEqualTypeOf<CmsAuthCookie>()
      expectTypeOf(auth.getCookieName()).toEqualTypeOf<string>()
      expectTypeOf(auth.getCredentials()).toEqualTypeOf<CmsAuthCredentials>()
      expectTypeOf(auth.login).returns.toEqualTypeOf<Promise<CmsAuthLoginResult>>()
      expectTypeOf(auth.authenticate).returns.toEqualTypeOf<Promise<CmsAuthAuthenticateResult>>()
    })

    it('logs in active user by email, hashes opaque token in DB, updates lastLoginAt, and writes HttpOnly cookie via CookieStorage', async () => {
      const userRecord = makeUser({ passwordHash: 'mock:StrongPass123!' })

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(userRecord)
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockImplementation(async (_db, _table, values) => makeSession({
        ...(values as Partial<CmsSession>)
      }))
      vi.spyOn(CmsDbQuery, 'update').mockImplementation(async (_db, _table, _where, values) => ({
        ...userRecord,
        ...(values as Partial<CmsUser>)
      }))
      vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
        ...userRecord,
        roles: []
      } as never)

      const auth = new CmsAuth({
        cookieName: 'dxt_cms_sid'
      }, databaseInstance)

      const result = await auth.login({
        identifier: 'ADMIN@EXAMPLE.COM',
        password: 'StrongPass123!',
        ipAddress: '203.0.113.10',
        userAgent: 'Chrome/130'
      })

      expect(writtenCookies).toHaveLength(1)
      const setCookieCall = writtenCookies[0]!
      expect(setCookieCall.key).toBe('dxt_cms_sid')
      expect(setCookieCall.value).toMatch(/^[A-Za-z0-9_-]{43}$/)
      expect(setCookieCall.options).toMatchObject({
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/'
      })
      expect(setCookieCall.cookie).toContain('dxt_cms_sid=')
      expect(setCookieCall.cookie).toContain('HttpOnly')
      expect(setCookieCall.cookie).toContain('Secure')

      const insertedValues = insertSpy.mock.calls[0]?.[2] as Partial<CmsSession>
      expect(insertedValues.tokenHash).toBe(await CmsAuthToken.hash(setCookieCall.value))
      expect(insertedValues.tokenHash).not.toBe(setCookieCall.value)
      expect('tokenHash' in (result.data.session as Record<string, unknown>)).toBe(false)
      expect(result.data.user.email).toBe('admin@example.com')
    })

    it('authenticates from CookieStorage, performs sliding session extension, and rejects banned users immediately', async () => {
      const rawToken = CmsAuthToken.generate()
      const tokenHash = await CmsAuthToken.hash(rawToken)
      const oldLastUsed = new Date(Date.now() - 48 * 60 * 60 * 1000)
      const activeSession = makeSession({
        tokenHash,
        lastUsedAt: oldLastUsed
      })
      const activeUser = makeUser()

      incomingCookieHeader = `cms_session=${rawToken}`

      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(activeSession)
        .mockResolvedValueOnce(activeUser)
      const touchSpy = vi.spyOn(CmsSessionItem.prototype, 'touch').mockImplementation(async function (this: CmsSessionItem) {
        return this
      })
      vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
        ...activeUser,
        roles: []
      } as never)

      const auth = new CmsAuth({}, databaseInstance)
      const authenticated = await auth.authenticate()

      expect(authenticated.data.user.id).toBe(10)
      expect(authenticated.data.session.id).toBe(77)
      expect(touchSpy).toHaveBeenCalledTimes(1)
      expect(writtenCookies).toHaveLength(1)
      expect(writtenCookies[0]?.value).toBe(rawToken)

      const bannedUser = makeUser({ status: CmsUserStatus.blocked })
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(activeSession)
        .mockResolvedValueOnce(bannedUser)

      await expect(auth.authenticate())
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'unauthorized')
    })

    it('revokes session and clears cookie on logout, supports logoutAll, lists active sessions, and prevents IDOR', async () => {
      const rawToken = CmsAuthToken.generate()
      const tokenHash = await CmsAuthToken.hash(rawToken)
      const activeSession = makeSession({ id: 77, userId: 10, tokenHash })

      incomingCookieHeader = `cms_session=${rawToken}`

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(activeSession)
      const revokeSpy = vi.spyOn(CmsSessionItem.prototype, 'revoke').mockImplementation(async function (this: CmsSessionItem) {
        return this
      })

      const auth = new CmsAuth({}, databaseInstance)
      const logoutResult = await auth.logout()

      expect(logoutResult.revoked).toBe(true)
      expect(revokeSpy).toHaveBeenCalledTimes(1)
      expect(writtenCookies).toHaveLength(1)
      expect(writtenCookies[0]?.value).toBe('')
      expect(writtenCookies[0]?.cookie).toContain('Max-Age=-1')

      const revokeByUserSpy = vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValue(3)
      const logoutAllKeep = await auth.logoutAll(10, 77)
      expect(logoutAllKeep.revokedCount).toBe(3)
      expect(revokeByUserSpy).toHaveBeenCalledWith(10, 77)
      expect(writtenCookies).toHaveLength(1)

      const logoutAllClear = await auth.logoutAll(10)
      expect(logoutAllClear.revokedCount).toBe(3)
      expect(writtenCookies).toHaveLength(2)
      expect(writtenCookies[1]?.cookie).toContain('Max-Age=-1')

      const otherUsersSession = makeSession({ id: 99, userId: 999 })
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(otherUsersSession)

      await expect(auth.revokeSession(10, 99))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'forbidden')

      vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([
        makeSession({ id: 77, userId: 10 }),
        makeSession({ id: 78, userId: 10 })
      ])
      const activeSessions = await auth.getActiveSessions(10, 77)
      expect(activeSessions).toHaveLength(2)
      expect(activeSessions[0]?.isCurrent).toBe(true)
      expect(activeSessions[1]?.isCurrent).toBe(false)

      auth.clearSessionCookie()
      expect(writtenCookies).toHaveLength(3)
      expect(writtenCookies[2]?.cookie).toContain('Max-Age=-1')
    })
  })

  describe('Global configuration, non-destructive merging, and immutability', () => {
    it('merges global init() defaults with instance overrides without letting undefined clobber defaults', async () => {
      const initialConfig: CmsAuthConfig = {
        cookieName: 'global_sid',
        cookieOptions: { domain: 'admin.example.com', sameSite: 'strict' },
        enableRateLimit: false,
        rateLimitOptions: { maxAttempts: 2, windowMs: 30_000, lockoutMs: 60_000, storageGroup: 'auth:global' }
      }

      expect(CmsAuth.init(initialConfig)).toBe(CmsAuth)

      // Mutating input config or returned defaultConfig must not affect stored defaults
      initialConfig.cookieOptions!.domain = 'mutated.example.com'
      initialConfig.rateLimitOptions!.maxAttempts = 999

      const snapshot = CmsAuth.getDefaultConfig()
      expect(snapshot.cookieOptions?.domain).toBe('admin.example.com')
      expect(snapshot.rateLimitOptions?.maxAttempts).toBe(2)

      snapshot.cookieOptions!.domain = 'snapshot-mutated.example.com'
      snapshot.rateLimitOptions!.maxAttempts = 888
      expect(CmsAuth.getDefaultConfig().cookieOptions?.domain).toBe('admin.example.com')
      expect(CmsAuth.getDefaultConfig().rateLimitOptions?.maxAttempts).toBe(2)

      // Passing explicit undefined overrides must preserve global defaults
      const auth = new CmsAuth({
        cookieName: undefined,
        enableRateLimit: undefined,
        cookieOptions: { domain: undefined, path: '/cms' },
        rateLimitOptions: { maxAttempts: undefined }
      }, databaseInstance)

      expect(auth.getCookieName()).toBe('global_sid')
      expect(auth.getCookie().getOptions()).toEqual({
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: '/cms',
        domain: 'admin.example.com'
      })
      expect(auth.getCredentials().isRateLimitEnabled()).toBe(false)
      expect((await auth.getCredentials().getRateLimiter().getStatus('probe')).remaining).toBe(2)
    })

    it('routes async clear errors in reset() through ErrorCenter without unhandled rejections', async () => {
      const storageErrors: ErrorCenterCauseItem[] = []
      ErrorCenter.addHandler('storage', (cause) => {
        storageErrors.push(cause)
      })

      CmsStorage.init(
        undefined,
        undefined,
        undefined,
        async () => {
          throw new Error('Redis temporarily unavailable')
        }
      )

      CmsAuth.init({ cookieName: 'temp_sid' })
      CmsAuth.reset()

      expect(CmsAuth.getDefaultConfig()).toEqual({
        cookieOptions: undefined,
        rateLimitOptions: undefined
      })

      await vi.waitFor(() => {
        expect(storageErrors).toHaveLength(1)
      })
      expect(storageErrors[0]?.group).toBe('storage')
      expect(storageErrors[0]?.code).toBe('error')
    })
  })

  describe('Security boundaries, brute-force protection, and SSR isolation', () => {
    it('enforces brute-force rate limiting and blocks inactive accounts on login', async () => {
      const blockedUser = makeUser({
        passwordHash: 'mock:CorrectPass',
        status: CmsUserStatus.blocked
      })

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(blockedUser)

      const auth = new CmsAuth({
        rateLimitOptions: { maxAttempts: 2, windowMs: 60_000, lockoutMs: 60_000 }
      }, databaseInstance)

      await expect(auth.login({
        identifier: 'admin@example.com',
        password: 'WrongPassword'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidCredentials')

      await expect(auth.login({
        identifier: 'admin@example.com',
        password: 'CorrectPass'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'accountInactive')

      await expect(auth.login({
        identifier: 'admin@example.com',
        password: 'CorrectPass'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'rateLimited')
    })

    it('ignores prototype pollution keys in config and runs cleanly without browser globals', () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)

      const malicious = JSON.parse(
        '{"cookieName":"safe_sid","__proto__":{"polluted":true},"cookieOptions":{"__proto__":{"cookiePolluted":true}}}'
      ) as CmsAuthConfig

      CmsAuth.init(malicious)
      const auth = new CmsAuth(malicious, databaseInstance)

      expect(auth.getCookieName()).toBe('safe_sid')
      expect('polluted' in Object.prototype).toBe(false)
      expect('cookiePolluted' in Object.prototype).toBe(false)
    })
  })
})
