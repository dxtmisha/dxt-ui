import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  type CookieOptions,
  CookieStorage,
  ErrorCenter,
  ErrorCenterError
} from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsSessionItem } from '../../tables/CmsSessionItem'
import { CmsSessionManager } from '../../tables/CmsSessionManager'
import { CmsUserItem } from '../../tables/CmsUserItem'
import { CmsAuthCookie } from '../CmsAuthCookie'
import { CmsAuthSession } from '../CmsAuthSession'
import { CmsAuthToken } from '../CmsAuthToken'
import type {
  CmsAuthAuthenticateResult,
  CmsAuthLoginResult,
  CmsAuthLogoutAllResult,
  CmsAuthLogoutResult,
  CmsSessionPublicItem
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

describe('CmsAuthSession', () => {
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

    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance('postgres://test')
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    CookieStorage.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('exposes expected method return types and creates hashed DB session with HttpOnly cookie', async () => {
      const cookie = new CmsAuthCookie('dxt_sid')
      const sessionService = new CmsAuthSession(cookie, {}, databaseInstance)

      expectTypeOf(sessionService.getCookie()).toEqualTypeOf<CmsAuthCookie>()
      expectTypeOf(sessionService.getActiveSessions).returns.toEqualTypeOf<Promise<CmsSessionPublicItem[]>>()
      expectTypeOf(sessionService.authenticate).returns.toEqualTypeOf<Promise<CmsAuthAuthenticateResult>>()
      expectTypeOf(sessionService.create).returns.toEqualTypeOf<Promise<CmsAuthLoginResult>>()
      expectTypeOf(sessionService.logout).returns.toEqualTypeOf<Promise<CmsAuthLogoutResult>>()
      expectTypeOf(sessionService.logoutAll).returns.toEqualTypeOf<Promise<CmsAuthLogoutAllResult>>()
      expectTypeOf(sessionService.resolve).returns.toEqualTypeOf<Promise<CmsAuthAuthenticateResult | undefined>>()
      expectTypeOf(sessionService.revokeSession).returns.toEqualTypeOf<Promise<boolean>>()

      expect(sessionService.getCookie()).toBe(cookie)

      const userRecord = makeUser()
      const userItem = new CmsUserItem(userRecord, databaseInstance)
      const now = new Date('2026-12-06T10:00:00.000Z')

      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockImplementation(async (_db, _table, values) => makeSession({
        ...(values as Partial<CmsSession>)
      }))
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockImplementation(async (_db, _table, _where, values) => ({
        ...userRecord,
        ...(values as Partial<CmsUser>)
      }))
      vi.spyOn(userItem, 'toJSON').mockResolvedValue({
        ...userRecord,
        roles: []
      } as never)

      const result = await sessionService.create(userItem, {
        ipAddress: '203.0.113.1',
        userAgent: 'Safari/18',
        metadata: { device: 'Mac' }
      }, now)

      expect(writtenCookies).toHaveLength(1)
      const rawToken = writtenCookies[0]!.value
      expect(rawToken).toMatch(/^[A-Za-z0-9_-]{43}$/)
      expect(insertSpy.mock.calls[0]?.[2]).toMatchObject({
        userId: 10,
        tokenHash: await CmsAuthToken.hash(rawToken),
        ipAddress: '203.0.113.1',
        userAgent: 'Safari/18',
        metadata: { device: 'Mac' }
      })
      expect(updateSpy).toHaveBeenCalledTimes(1)
      expect('tokenHash' in (result.data.session as Record<string, unknown>)).toBe(false)
      expect(result.data.user.id).toBe(10)
    })

    it('supports updateLastLogin: false and falls back to current Date when create() receives Invalid Date', async () => {
      vi.useFakeTimers()
      const fixedNow = new Date('2026-12-06T12:00:00.000Z')
      vi.setSystemTime(fixedNow)

      const sessionService = new CmsAuthSession(new CmsAuthCookie(), {}, databaseInstance)
      const userRecord = makeUser()
      const userItem = new CmsUserItem(userRecord, databaseInstance)

      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockImplementation(async (_db, _table, values) => makeSession({
        ...(values as Partial<CmsSession>)
      }))
      const updateSpy = vi.spyOn(CmsDbQuery, 'update')
      vi.spyOn(userItem, 'toJSON').mockResolvedValue({
        ...userRecord,
        roles: []
      } as never)

      await sessionService.create(userItem, { updateLastLogin: false }, new Date('invalid'))

      expect(updateSpy).not.toHaveBeenCalled()
      expect((insertSpy.mock.calls[0]?.[2] as Partial<CmsSession>).lastUsedAt?.getTime()).toBe(fixedNow.getTime())
    })
  })

  describe('Session resolution, sliding expiration, and boundary thresholds', () => {
    it('resolves via explicit token or cookie, applies slidingRefreshThresholdMs = 0, and respects skipTouch / slidingExpiration: false', async () => {
      vi.useFakeTimers()
      const now = new Date('2026-12-06T12:00:00.000Z')
      vi.setSystemTime(now)

      const rawToken = CmsAuthToken.generate()
      const tokenHash = await CmsAuthToken.hash(rawToken)
      const activeSession = makeSession({
        tokenHash,
        lastUsedAt: now,
        expiresAt: new Date(now.getTime() + 60_000)
      })
      const activeUser = makeUser()

      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(activeSession)
        .mockResolvedValueOnce(activeUser)
        .mockResolvedValueOnce(activeSession)
        .mockResolvedValueOnce(activeUser)
        .mockResolvedValueOnce(activeSession)
        .mockResolvedValueOnce(activeUser)
      const touchSpy = vi.spyOn(CmsSessionItem.prototype, 'touch').mockImplementation(async function (this: CmsSessionItem) {
        return this
      })
      vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
        ...activeUser,
        roles: []
      } as never)

      // 1. slidingRefreshThresholdMs = 0 -> touches immediately on activity
      const zeroThresholdService = new CmsAuthSession(
        new CmsAuthCookie(),
        { sessionTtlMs: 300_000, slidingRefreshThresholdMs: 0 },
        databaseInstance
      )
      const resZero = await zeroThresholdService.resolve({ token: rawToken })
      expect(resZero?.data.session.id).toBe(77)
      expect(touchSpy).toHaveBeenCalledTimes(1)
      expect(writtenCookies).toHaveLength(1)

      // 2. skipTouch: true -> does not touch or rewrite cookie
      await zeroThresholdService.resolve({ token: rawToken, skipTouch: true })
      expect(touchSpy).toHaveBeenCalledTimes(1)
      expect(writtenCookies).toHaveLength(1)

      // 3. slidingExpiration: false -> never extends
      const staticService = new CmsAuthSession(
        new CmsAuthCookie(),
        { slidingExpiration: false, slidingRefreshThresholdMs: 0 },
        databaseInstance
      )
      await staticService.resolve({ token: rawToken })
      expect(touchSpy).toHaveBeenCalledTimes(1)
    })

    it('returns undefined from resolve() and throws unauthorized from authenticate() on missing, expired, or inactive sessions/users', async () => {
      const sessionService = new CmsAuthSession(new CmsAuthCookie(), {}, databaseInstance)

      // Missing token
      expect(await sessionService.resolve()).toBeUndefined()
      await expect(sessionService.authenticate())
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'unauthorized')

      // Expired session
      const rawToken = CmsAuthToken.generate()
      const expiredSession = makeSession({
        expiresAt: new Date(Date.now() - 10_000)
      })
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(expiredSession)
      expect(await sessionService.resolve({ token: rawToken })).toBeUndefined()

      // Active session but blocked user
      const validSession = makeSession({
        expiresAt: new Date(Date.now() + 600_000)
      })
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(validSession)
        .mockResolvedValueOnce(makeUser({ status: CmsUserStatus.blocked }))
      await expect(sessionService.authenticate({ token: rawToken }))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'unauthorized')
    })
  })

  describe('Logout, active session listing, and IDOR-safe revocation', () => {
    it('clears cookie on logout even when session is missing or already revoked', async () => {
      const sessionService = new CmsAuthSession(new CmsAuthCookie(), {}, databaseInstance)

      // No cookie / token -> still clears cookie, revoked: false
      const emptyLogout = await sessionService.logout()
      expect(emptyLogout).toEqual({ revoked: false })
      expect(writtenCookies).toHaveLength(1)
      expect(writtenCookies[0]?.cookie).toContain('Max-Age=-1')

      // Already revoked session -> revoked: false, does not call revoke()
      const alreadyRevoked = makeSession({ revokedAt: new Date() })
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(alreadyRevoked)
      const revokeSpy = vi.spyOn(CmsSessionItem.prototype, 'revoke')

      const revokedLogout = await sessionService.logout({ token: 'some-token' })
      expect(revokedLogout).toEqual({ revoked: false })
      expect(revokeSpy).not.toHaveBeenCalled()
      expect(writtenCookies).toHaveLength(2)
    })

    it('clears cookie in logoutAll when excludeSessionId is omitted, null, or invalid, and preserves when valid', async () => {
      const sessionService = new CmsAuthSession(new CmsAuthCookie(), {}, databaseInstance)
      const revokeByUserSpy = vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValue(2)

      // Valid excludeSessionId -> keeps cookie
      expect(await sessionService.logoutAll(10, 77)).toEqual({ revokedCount: 2 })
      expect(writtenCookies).toHaveLength(0)

      // Omitted / null / 0 -> clears cookie
      expect(await sessionService.logoutAll(10)).toEqual({ revokedCount: 2 })
      expect(await sessionService.logoutAll(10, null)).toEqual({ revokedCount: 2 })
      expect(await sessionService.logoutAll(10, 0)).toEqual({ revokedCount: 2 })
      expect(revokeByUserSpy).toHaveBeenCalledTimes(4)
      expect(writtenCookies).toHaveLength(3)
    })

    it('enforces IDOR protection and notFound/already-revoked handling in revokeSession and lists active sessions', async () => {
      const sessionService = new CmsAuthSession(new CmsAuthCookie(), {}, databaseInstance)

      // Invalid IDs
      await expect(sessionService.revokeSession(0, 77))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidId')
      await expect(sessionService.revokeSession(10, -1))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidId')

      // Not found
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(null)
      await expect(sessionService.revokeSession(10, 404))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'notFound')

      // IDOR mismatch
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makeSession({ id: 99, userId: 999 }))
      await expect(sessionService.revokeSession(10, 99))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'forbidden')

      // Already revoked
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makeSession({ id: 77, userId: 10, revokedAt: new Date() }))
      expect(await sessionService.revokeSession(10, 77)).toBe(false)

      // Owned active session
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makeSession({ id: 77, userId: 10 }))
      const revokeSpy = vi.spyOn(CmsSessionItem.prototype, 'revoke').mockImplementation(async function (this: CmsSessionItem) {
        return this
      })
      expect(await sessionService.revokeSession(10, 77)).toBe(true)
      expect(revokeSpy).toHaveBeenCalledTimes(1)

      // Active sessions list flags current session
      vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([
        makeSession({ id: 77, userId: 10 }),
        makeSession({ id: 78, userId: 10 })
      ])
      const activeList = await sessionService.getActiveSessions(10, 77)
      expect(activeList).toHaveLength(2)
      expect(activeList[0]?.isCurrent).toBe(true)
      expect(activeList[1]?.isCurrent).toBe(false)
    })
  })

  describe('Instance isolation and SSR isomorphism', () => {
    it('isolates cookie transports across instances and operates without browser globals', async () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)
      incomingCookieHeader = 'sid_a=token-a; sid_b=token-b'

      const sessionA = new CmsAuthSession(new CmsAuthCookie('sid_a'), {}, databaseInstance)
      const sessionB = new CmsAuthSession(new CmsAuthCookie('sid_b'), {}, databaseInstance)

      expect(sessionA.getCookie().getToken()).toBe('token-a')
      expect(sessionB.getCookie().getToken()).toBe('token-b')
    })
  })
})
