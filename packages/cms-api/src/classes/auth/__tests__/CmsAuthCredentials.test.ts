import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsPassword } from '../../CmsPassword'
import { CmsStorage } from '../../CmsStorage'
import { CmsUserItem } from '../../tables/CmsUserItem'
import { CmsAuthCredentials } from '../CmsAuthCredentials'
import { CmsAuthRateLimiter } from '../CmsAuthRateLimiter'
import { type CmsDb, CmsSystemStatus, type CmsUser } from '../../../types/cmsDbTypes'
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

describe('CmsAuthCredentials', () => {
  let mockDb: CmsDb
  let databaseInstance: CmsDbInstance

  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    CmsStorage.reset()
    CmsPassword.init(
      password => `mock:${password}`,
      (password, hash) => hash === `mock:${password}`
    )

    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance('postgres://test')
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    CmsPassword.reset()
    CmsStorage.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('exposes expected default state and method return types', () => {
      const credentials = new CmsAuthCredentials()

      expectTypeOf(credentials.isRateLimitEnabled()).toEqualTypeOf<boolean>()
      expectTypeOf(credentials.getRateLimiter()).toEqualTypeOf<CmsAuthRateLimiter>()
      expectTypeOf(credentials.verify).returns.toEqualTypeOf<Promise<CmsUserItem>>()

      expect(credentials.isRateLimitEnabled()).toBe(true)
      expect(credentials.getRateLimiter()).toBeInstanceOf(CmsAuthRateLimiter)
    })

    it('verifies active user by trimmed email and resets both identifier and IP rate limits on success', async () => {
      const rateLimiter = new CmsAuthRateLimiter(3, 60_000, 60_000, 'auth:cred-email')
      const credentials = new CmsAuthCredentials(rateLimiter, true, databaseInstance)
      const userRecord = makeUser()

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(userRecord)
      const resetSpy = vi.spyOn(rateLimiter, 'resetKey')

      // Record an earlier failure to verify reset on success
      await rateLimiter.consumeFailure('login:id:admin@example.com')
      await rateLimiter.consumeFailure('login:ip:203.0.113.10')

      const verifiedUser = await credentials.verify({
        identifier: '  ADMIN@EXAMPLE.COM  ',
        password: 'StrongPass123!',
        ipAddress: '  203.0.113.10  '
      })

      expect(verifiedUser).toBeInstanceOf(CmsUserItem)
      expect(verifiedUser.getId()).toBe(10)
      expect(resetSpy).toHaveBeenCalledTimes(2)
      expect(resetSpy).toHaveBeenCalledWith('login:id:admin@example.com')
      expect(resetSpy).toHaveBeenCalledWith('login:ip:203.0.113.10')
      expect((await rateLimiter.getStatus('login:id:admin@example.com')).remaining).toBe(3)
      expect((await rateLimiter.getStatus('login:ip:203.0.113.10')).remaining).toBe(3)
    })

    it('verifies active user by username when identifier does not contain @', async () => {
      const rateLimiter = new CmsAuthRateLimiter(3, 60_000, 60_000, 'auth:cred-user')
      const credentials = new CmsAuthCredentials(rateLimiter, true, databaseInstance)
      const loadByUsernameSpy = vi.spyOn(CmsUserItem.prototype, 'loadByUsername')
      const loadByEmailSpy = vi.spyOn(CmsUserItem.prototype, 'loadByEmail')

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makeUser({ username: 'AdminUser' }))

      const verifiedUser = await credentials.verify({
        identifier: '  AdminUser  ',
        password: 'StrongPass123!'
      })

      expect(verifiedUser.getId()).toBe(10)
      expect(loadByUsernameSpy).toHaveBeenCalledWith('AdminUser')
      expect(loadByEmailSpy).not.toHaveBeenCalled()
    })
  })

  describe('Boundary values, rate limiting thresholds, and account status checks', () => {
    it('enforces lockout on repeated failures and skips database lookup once locked out', async () => {
      const rateLimiter = new CmsAuthRateLimiter(2, 60_000, 60_000, 'auth:cred-lockout')
      const credentials = new CmsAuthCredentials(rateLimiter, true, databaseInstance)
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(makeUser())

      await expect(credentials.verify({
        identifier: 'admin@example.com',
        password: 'WrongPassword1',
        ipAddress: '2001:DB8::1'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidCredentials')

      await expect(credentials.verify({
        identifier: 'ADMIN@example.com',
        password: 'WrongPassword2',
        ipAddress: '2001:db8::1'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidCredentials')

      expect(findOneSpy).toHaveBeenCalledTimes(2)

      // 3rd attempt must be blocked by rate limiter before hitting the database
      await expect(credentials.verify({
        identifier: 'admin@example.com',
        password: 'StrongPass123!'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'rateLimited')

      expect(findOneSpy).toHaveBeenCalledTimes(2)
    })

    it('bypasses rate-limit verification, failure consumption, and resets when enableRateLimit is false', async () => {
      const rateLimiter = new CmsAuthRateLimiter(1, 60_000, 60_000, 'auth:cred-disabled')
      const credentials = new CmsAuthCredentials(rateLimiter, false, databaseInstance)

      const verifySpy = vi.spyOn(rateLimiter, 'verify')
      const consumeSpy = vi.spyOn(rateLimiter, 'consumeFailure')
      const resetSpy = vi.spyOn(rateLimiter, 'resetKey')

      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(makeUser())
        .mockResolvedValueOnce(makeUser())

      await expect(credentials.verify({
        identifier: 'admin@example.com',
        password: 'WrongPassword',
        ipAddress: '192.0.2.1'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidCredentials')

      const verifiedUser = await credentials.verify({
        identifier: 'admin@example.com',
        password: 'StrongPass123!',
        ipAddress: '192.0.2.1'
      })

      expect(verifiedUser.getId()).toBe(10)
      expect(verifySpy).not.toHaveBeenCalled()
      expect(consumeSpy).not.toHaveBeenCalled()
      expect(resetSpy).not.toHaveBeenCalled()
    })

    it.each([
      CmsUserStatus.invited,
      CmsUserStatus.blocked,
      CmsUserStatus.suspended
    ])('rejects non-active user status %s with accountInactive and consumes rate limit', async (status) => {
      const rateLimiter = new CmsAuthRateLimiter(3, 60_000, 60_000, `auth:cred-status-${status}`)
      const credentials = new CmsAuthCredentials(rateLimiter, true, databaseInstance)

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makeUser({ status }))

      await expect(credentials.verify({
        identifier: 'admin@example.com',
        password: 'StrongPass123!'
      })).rejects.toSatisfy((error) => {
        return error instanceof ErrorCenterError
          && error.getCode() === 'accountInactive'
          && (error.getDetails() as { userId?: number } | undefined)?.userId === 10
      })

      expect((await rateLimiter.getStatus('login:id:admin@example.com')).remaining).toBe(2)
    })
  })

  describe('Empty, whitespace-only, and invalid credential inputs', () => {
    it.each([
      { label: 'empty identifier', identifier: '', password: 'StrongPass123!' },
      { label: 'whitespace-only identifier', identifier: '   \t\n ', password: 'StrongPass123!' },
      { label: 'non-string identifier', identifier: 123 as unknown as string, password: 'StrongPass123!' },
      { label: 'empty password', identifier: 'admin@example.com', password: '' },
      { label: 'non-string password', identifier: 'admin@example.com', password: null as unknown as string }
    ])('throws invalidCredentials without querying DB for $label while tracking IP rate limit', async ({ identifier, password }) => {
      const rateLimiter = new CmsAuthRateLimiter(3, 60_000, 60_000, 'auth:cred-invalid-input')
      const credentials = new CmsAuthCredentials(rateLimiter, true, databaseInstance)
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')

      await expect(credentials.verify({
        identifier,
        password,
        ipAddress: '198.51.100.2'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidCredentials')

      expect(findOneSpy).not.toHaveBeenCalled()
      expect((await rateLimiter.getStatus('login:ip:198.51.100.2')).remaining).toBe(2)
    })

    it('preserves intentional whitespace in passwords and ignores blank ipAddress', async () => {
      const rateLimiter = new CmsAuthRateLimiter(3, 60_000, 60_000, 'auth:cred-whitespace')
      const credentials = new CmsAuthCredentials(rateLimiter, true, databaseInstance)
      const consumeSpy = vi.spyOn(rateLimiter, 'consumeFailure')

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(
        makeUser({ passwordHash: 'mock:  Pass With Spaces  ' })
      )

      const userItem = await credentials.verify({
        identifier: 'admin@example.com',
        password: '  Pass With Spaces  ',
        ipAddress: '   '
      })
      expect(userItem.getId()).toBe(10)

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(
        makeUser({ passwordHash: 'mock:Pass' })
      )
      await expect(credentials.verify({
        identifier: 'admin@example.com',
        password: '  Pass  ',
        ipAddress: null
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidCredentials')

      expect(consumeSpy).toHaveBeenCalledTimes(1)
      expect(consumeSpy).toHaveBeenCalledWith('login:id:admin@example.com')
    })
  })

  describe('Security boundaries and dummy password timing equalization', () => {
    it('executes dummy password verification when user is not found or has no passwordHash', async () => {
      const rateLimiter = new CmsAuthRateLimiter(5, 60_000, 60_000, 'auth:cred-dummy')
      const credentials = new CmsAuthCredentials(rateLimiter, true, databaseInstance)
      const passwordVerifySpy = vi.spyOn(CmsPassword, 'verify')

      // Case 1: unknown user
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(null)
      await expect(credentials.verify({
        identifier: 'unknown@example.com',
        password: 'CandidatePassword1'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidCredentials')

      expect(passwordVerifySpy).toHaveBeenCalledTimes(1)
      expect(passwordVerifySpy.mock.calls[0]?.[0]).toBe('CandidatePassword1')

      // Case 2: SSO/invited user without passwordHash
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makeUser({ passwordHash: null }))
      await expect(credentials.verify({
        identifier: 'admin@example.com',
        password: 'CandidatePassword2'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidCredentials')

      expect(passwordVerifySpy).toHaveBeenCalledTimes(2)
      expect(passwordVerifySpy.mock.calls[1]?.[0]).toBe('CandidatePassword2')
    })

    it('swallows format errors from custom password providers during dummy timing equalization', async () => {
      CmsPassword.init(
        password => `argon2:${password}`,
        (_password, hash) => {
          if (!hash.startsWith('argon2:')) {
            throw new Error('Invalid Argon2 hash format')
          }

          return true
        }
      )

      const rateLimiter = new CmsAuthRateLimiter(3, 60_000, 60_000, 'auth:cred-argon-dummy')
      const credentials = new CmsAuthCredentials(rateLimiter, true, databaseInstance)

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(null)

      await expect(credentials.verify({
        identifier: 'missing@example.com',
        password: 'SomePassword'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidCredentials')
    })
  })

  describe('Multilingual, Unicode, instance isolation, and SSR isomorphism', () => {
    it('supports Unicode passwords and isolates multiple CmsAuthCredentials instances in SSR runtime', async () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)

      const limiterA = new CmsAuthRateLimiter(2, 60_000, 60_000, 'auth:cred-iso-a')
      const limiterB = new CmsAuthRateLimiter(2, 60_000, 60_000, 'auth:cred-iso-b')
      const credentialsA = new CmsAuthCredentials(limiterA, true, databaseInstance)
      const credentialsB = new CmsAuthCredentials(limiterB, true, databaseInstance)

      const unicodePassword = 'Пароль-tiếngViệt-🚀'
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(
        makeUser({ passwordHash: `mock:${unicodePassword}` })
      )

      await expect(credentialsA.verify({
        identifier: 'admin@example.com',
        password: 'wrong'
      })).rejects.toThrow()
      await expect(credentialsA.verify({
        identifier: 'admin@example.com',
        password: 'wrong'
      })).rejects.toThrow()

      // Instance A is locked out, while Instance B with its own storage group remains unaffected
      await expect(credentialsA.verify({
        identifier: 'admin@example.com',
        password: unicodePassword
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'rateLimited')

      const verifiedUserB = await credentialsB.verify({
        identifier: 'admin@example.com',
        password: unicodePassword
      })
      expect(verifiedUserB.getId()).toBe(10)
    })
  })
})
