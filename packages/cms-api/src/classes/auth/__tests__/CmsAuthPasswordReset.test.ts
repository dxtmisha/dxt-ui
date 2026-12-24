import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  ErrorCenter,
  type ErrorCenterCauseItem,
  ErrorCenterError
} from '@dxtmisha/functional-basic'

import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsEmail } from '../../CmsEmail'
import { CmsPassword } from '../../CmsPassword'
import { CmsSms } from '../../CmsSms'
import { CmsStorage } from '../../CmsStorage'
import { CmsSessionManager } from '../../tables/CmsSessionManager'
import { CmsAuthPasswordReset } from '../CmsAuthPasswordReset'
import { CmsAuthToken } from '../CmsAuthToken'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import {
  type CmsDb,
  CmsSystemStatus,
  type CmsUser
} from '../../../types/cmsDbTypes'
import type {
  CmsEmailNormalizedMessage,
  CmsSmsNormalizedMessage
} from '../../../types/cmsNotificationTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetConfig,
  type CmsPasswordResetConfirmResult,
  type CmsPasswordResetRecord,
  type CmsPasswordResetRequestResult,
  type CmsPasswordResetVerifyResult
} from '../../../types/cmsPasswordResetTypes'
import { CmsUserStatus } from '../../../types/cmsUserTypes'

function makeUser(overrides: Partial<CmsUser> = {}): CmsUser {
  const now = new Date('2026-12-23T10:00:00.000Z')
  return {
    id: 10,
    username: 'alice',
    email: 'alice@example.com',
    phone: '84901234567',
    firstName: 'Alice',
    lastName: 'Smith',
    middleName: null,
    avatar: null,
    bio: null,
    passwordHash: 'mock:OldPassword123!',
    status: CmsUserStatus.active,
    emailVerifiedAt: now,
    phoneVerifiedAt: now,
    twoFactorEnabled: false,
    lastLoginAt: null,
    metadata: { locale: 'en' },
    createdOrigin: null,
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('CmsAuthPasswordReset', () => {
  let databaseInstance: CmsDbInstance
  let sentEmails: CmsEmailNormalizedMessage[]
  let sentSms: CmsSmsNormalizedMessage[]
  let capturedErrors: ErrorCenterCauseItem[]

  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-23T10:00:00.000Z'))
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    CmsAuthPasswordReset.reset()
    CmsEmail.reset()
    CmsSms.reset()
    CmsStorage.reset()
    CmsPassword.reset()

    sentEmails = []
    sentSms = []
    capturedErrors = []

    ErrorCenter.addCallback((cause) => {
      capturedErrors.push(cause)
    })

    CmsEmail.init(async (message) => {
      sentEmails.push(message)
      return { sent: true, id: 'email-1' }
    }, 'noreply@example.com')

    CmsSms.init(async (message) => {
      sentSms.push(message)
      return { sent: true, id: 'sms-1' }
    }, 'CMS')

    CmsPassword.init(
      password => `mock:${password}`,
      (password, hash) => hash === `mock:${password}`
    )

    databaseInstance = new CmsDbInstance('postgres://test')
    vi.spyOn(databaseInstance, 'get').mockReturnValue({} as CmsDb)
  })

  afterEach(() => {
    vi.useRealTimers()
    CmsAuthPasswordReset.reset()
    CmsEmail.reset()
    CmsSms.reset()
    CmsStorage.reset()
    CmsPassword.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Email password reset flow', () => {
    it('issues hashed opaque email token, builds reset URL, verifies without consuming, confirms, updates password, revokes sessions, and blocks replay', async () => {
      const userRecord = makeUser({ firstName: 'Alice <script>alert(1)</script>' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(userRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockImplementation(async (_db, _table, _where, values) => ({
        ...userRecord,
        ...(values as Partial<CmsUser>)
      }))
      const revokeSpy = vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValue(3)

      const storageSetSpy = vi.spyOn(CmsStorage, 'set')

      const reset = new CmsAuthPasswordReset({
        resetUrl: 'https://example.com/reset-password'
      }, databaseInstance)

      const requestResult = await reset.request({
        channel: 'email',
        identifier: '  ALICE@Example.com ',
        ipAddress: '203.0.113.10'
      })

      expectTypeOf(requestResult).toEqualTypeOf<CmsPasswordResetRequestResult>()
      expect(requestResult).toEqual({
        accepted: true,
        channel: CmsPasswordResetChannel.email,
        expiresInMs: 30 * 60 * 1000,
        resendAfterMs: expect.any(Number)
      })
      expect(sentEmails).toHaveLength(1)
      expect(sentEmails[0]?.to).toEqual(['alice@example.com'])
      expect(sentEmails[0]?.group).toBe('auth:password-reset')
      expect(sentEmails[0]?.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
      expect(sentEmails[0]?.html).not.toContain('<script>')

      const urlMatch = sentEmails[0]?.text?.match(/https:\/\/example\.com\/reset-password\?token=([A-Za-z0-9_-]+)/)
      expect(urlMatch).not.toBeNull()
      const rawToken = urlMatch![1]!
      const tokenHash = await CmsAuthToken.hash(rawToken)

      // Raw token is never stored in CmsStorage
      const storedSerialized = JSON.stringify(storageSetSpy.mock.calls)
      expect(storedSerialized).not.toContain(rawToken)
      expect(storedSerialized).toContain(tokenHash)

      const verifyResult = await reset.verify({
        channel: 'email',
        token: rawToken,
        ipAddress: '203.0.113.10'
      })

      expectTypeOf(verifyResult).toEqualTypeOf<CmsPasswordResetVerifyResult>()
      expect(verifyResult.valid).toBe(true)
      expect(verifyResult.channel).toBe(CmsPasswordResetChannel.email)

      const confirmResult = await reset.confirm({
        channel: 'email',
        token: rawToken,
        password: 'NewStrongPassword!1',
        ipAddress: '203.0.113.10'
      })

      expectTypeOf(confirmResult).toEqualTypeOf<CmsPasswordResetConfirmResult>()
      expect(confirmResult).toEqual({
        reset: true,
        revokedSessionsCount: 3
      })
      expect(updateSpy).toHaveBeenCalledWith(
        expect.anything(),
        expect.anything(),
        expect.anything(),
        expect.objectContaining({
          passwordHash: 'mock:NewStrongPassword!1'
        }),
        expect.anything()
      )
      expect(revokeSpy).toHaveBeenCalledWith(10)
      expect(findOneSpy).toHaveBeenCalled()

      // Replay fails after consumption
      await expect(reset.confirm({
        channel: 'email',
        token: rawToken,
        password: 'AnotherPassword!2'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken')
    })

    it('allows only one winner when confirm() is called concurrently with the same token', async () => {
      const userRecord = makeUser()
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(userRecord)
      vi.spyOn(CmsDbQuery, 'update').mockImplementation(async (_db, _table, _where, values) => ({
        ...userRecord,
        ...(values as Partial<CmsUser>)
      }))
      vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValue(1)

      const reset = new CmsAuthPasswordReset({
        resetUrl: 'https://example.com/reset-password'
      }, databaseInstance)

      await reset.request({
        channel: 'email',
        identifier: 'alice@example.com'
      })
      const rawToken = sentEmails[0]?.text?.match(/token=([A-Za-z0-9_-]+)/)?.[1] ?? ''

      const outcomes = await Promise.allSettled([
        reset.confirm({ channel: 'email', token: rawToken, password: 'WinnerPassword!1' }),
        reset.confirm({ channel: 'email', token: rawToken, password: 'LoserPassword!2' })
      ])

      const fulfilled = outcomes.filter(outcome => outcome.status === 'fulfilled')
      const rejected = outcomes.filter(outcome => outcome.status === 'rejected')

      expect(fulfilled).toHaveLength(1)
      expect(rejected).toHaveLength(1)
      expect((rejected[0] as PromiseRejectedResult).reason).toSatisfy(
        error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken'
      )
    })

    it('supports token-only default email template, custom buildResetUrl, custom buildEmailMessage, and rejects unsafe resetUrl protocol', async () => {
      const userRecord = makeUser()
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(userRecord)

      const tokenOnlyReset = new CmsAuthPasswordReset({ resendCooldownMs: 0 }, databaseInstance)
      await tokenOnlyReset.request({
        channel: CmsPasswordResetChannel.email,
        identifier: 'alice@example.com'
      })
      expect(sentEmails).toHaveLength(1)
      expect(sentEmails[0]?.text).not.toContain('http')

      const customReset = new CmsAuthPasswordReset({
        resendCooldownMs: 0,
        buildResetUrl: token => `https://custom.example/recover/${token}`,
        buildEmailMessage: context => ({
          subject: 'Custom\r\nSubject',
          text: `Recover link: ${context.resetUrl}`
        })
      }, databaseInstance)

      await customReset.request({
        channel: 'email',
        identifier: 'alice@example.com'
      })
      expect(sentEmails).toHaveLength(2)
      expect(sentEmails[1]?.subject).toBe('Custom Subject')
      expect(sentEmails[1]?.text).toContain('https://custom.example/recover/')
      expect(sentEmails[1]?.html).toBeUndefined()

      // Unsafe protocol is caught, reported through ErrorCenter, token cleaned up, and response remains accepted
      const unsafeReset = new CmsAuthPasswordReset({
        resendCooldownMs: 0,
        resetUrl: 'javascript:alert(1)'
      }, databaseInstance)
      const unsafeResult = await unsafeReset.request({
        channel: 'email',
        identifier: 'alice@example.com'
      })
      expect(unsafeResult.accepted).toBe(true)
      expect(sentEmails).toHaveLength(2)
      expect(capturedErrors.some(error => error.group === 'cms-email' && error.code === 'config')).toBe(true)
    })
  })

  describe('SMS password reset flow', () => {
    it('issues hashed numeric OTP code scoped to normalized phone, verifies, confirms, and tracks failed code attempts', async () => {
      const userRecord = makeUser()
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(userRecord)
      vi.spyOn(CmsDbQuery, 'update').mockImplementation(async (_db, _table, _where, values) => ({
        ...userRecord,
        ...(values as Partial<CmsUser>)
      }))
      const revokeSpy = vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValue(2)
      const storageSetSpy = vi.spyOn(CmsStorage, 'set')

      const reset = new CmsAuthPasswordReset({
        smsCodeLength: 6,
        maxCodeAttempts: 2,
        resendCooldownMs: 0,
        enableRateLimit: false
      }, databaseInstance)

      const requestResult = await reset.request({
        channel: 'sms',
        identifier: '+84 (90) 123-45-67'
      })

      expect(requestResult).toEqual({
        accepted: true,
        channel: CmsPasswordResetChannel.sms,
        expiresInMs: 10 * 60 * 1000,
        resendAfterMs: expect.any(Number)
      })
      expect(sentSms).toHaveLength(1)
      expect(sentSms[0]?.to).toEqual(['84901234567'])
      expect(sentSms[0]?.group).toBe('auth:password-reset')

      const codeMatch = sentSms[0]?.text.match(/\b(\d{6})\b/)
      expect(codeMatch).not.toBeNull()
      const rawCode = codeMatch![1]!
      const scopedHash = await CmsAuthToken.hash(`sms:84901234567:${rawCode}`)

      const storedPayload = storageSetSpy.mock.calls.find(call => call[0] === 'code:sms:84901234567')?.[1] as CmsPasswordResetRecord | undefined
      expect(storedPayload?.tokenHash).toBe(scopedHash)
      expect(JSON.stringify(storedPayload)).not.toContain(rawCode)

      // First wrong attempt increments attempt counter
      await expect(reset.verify({
        channel: 'sms',
        phone: '+84 90 123 4567',
        code: rawCode === '000000' ? '111111' : '000000'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken')

      // Valid verification still works while attempts remain
      const verified = await reset.verify({
        channel: 'sms',
        phone: '84901234567',
        code: rawCode
      })
      expect(verified.valid).toBe(true)

      // Confirm updates password and revokes sessions
      const confirmed = await reset.confirm({
        channel: 'sms',
        phone: '+84 90 123 4567',
        code: rawCode,
        password: 'NewSmsPassword!1'
      })
      expect(confirmed).toEqual({
        reset: true,
        revokedSessionsCount: 2
      })
      expect(revokeSpy).toHaveBeenCalledWith(10)

      // Exhausting maxCodeAttempts deletes the SMS record even before expiration
      await reset.request({
        channel: 'sms',
        identifier: '+84 90 123 4567'
      })
      const nextCode = sentSms[1]?.text.match(/\b(\d{6})\b/)?.[1] ?? ''
      const wrongCode = nextCode === '999999' ? '888888' : '999999'

      await expect(reset.verify({ channel: 'sms', phone: '84901234567', code: wrongCode }))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken')
      await expect(reset.verify({ channel: 'sms', phone: '84901234567', code: wrongCode }))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken')

      // Even the previously valid code is now invalidated
      await expect(reset.verify({ channel: 'sms', phone: '84901234567', code: nextCode }))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken')
    })

    it('supports custom SMS length up to 10 digits and custom buildSmsMessage', async () => {
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(makeUser())

      const reset = new CmsAuthPasswordReset({
        smsCodeLength: 10,
        buildSmsMessage: context => ({
          text: `OTP=${context.code}`
        })
      }, databaseInstance)

      await reset.request({
        channel: CmsPasswordResetChannel.sms,
        identifier: '84901234567'
      })

      expect(sentSms).toHaveLength(1)
      expect(sentSms[0]?.text).toMatch(/^OTP=\d{10}$/)
    })
  })

  describe('Security guarantees, anti-enumeration, cooldown, expiration, and config merging', () => {
    it('does not leak account existence or inactive status on request()', async () => {
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(makeUser({ status: CmsUserStatus.blocked }))
        .mockResolvedValueOnce(makeUser({ status: CmsUserStatus.invited }))

      const reset = new CmsAuthPasswordReset({ resendCooldownMs: 0 }, databaseInstance)

      const missingEmail = await reset.request({ channel: 'email', identifier: 'nobody@example.com' })
      const blockedUser = await reset.request({ channel: 'email', identifier: 'blocked@example.com' })
      const invitedUser = await reset.request({ channel: 'sms', identifier: '84900000000' })

      expect(missingEmail.accepted).toBe(true)
      expect(blockedUser.accepted).toBe(true)
      expect(invitedUser.accepted).toBe(true)
      expect(sentEmails).toHaveLength(0)
      expect(sentSms).toHaveLength(0)
      expect(findOneSpy).toHaveBeenCalledTimes(3)
    })

    it('supersedes previous tokens on repeat request and invalidates both channels on confirm()', async () => {
      const userRecord = makeUser()
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(userRecord)
      vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(userRecord)
      vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValue(0)

      const reset = new CmsAuthPasswordReset({
        resetUrl: 'https://example.com/reset',
        resendCooldownMs: 0,
        enableRateLimit: false
      }, databaseInstance)

      await reset.request({ channel: 'email', identifier: 'alice@example.com' })
      const firstToken = sentEmails[0]?.text?.match(/token=([A-Za-z0-9_-]+)/)?.[1] ?? ''

      await reset.request({ channel: 'email', identifier: 'alice@example.com' })
      const secondToken = sentEmails[1]?.text?.match(/token=([A-Za-z0-9_-]+)/)?.[1] ?? ''

      await reset.request({ channel: 'sms', identifier: '84901234567' })
      const smsCode = sentSms[0]?.text.match(/\b(\d{6})\b/)?.[1] ?? ''

      // First email token is superseded
      await expect(reset.verify({ channel: 'email', token: firstToken }))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken')

      // Confirming via second email token invalidates the pending SMS code too
      await reset.confirm({
        channel: 'email',
        token: secondToken,
        password: 'ValidNewPassword!1'
      })

      await expect(reset.verify({ channel: 'sms', phone: '84901234567', code: smsCode }))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken')
    })

    it('cleans up issued token/code and keeps uniform response when delivery fails or returns sent: false', async () => {
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(makeUser())
      CmsEmail.init(async () => ({ sent: false }))
      CmsSms.init(async () => {
        throw new Error('Twilio outage')
      })

      const reset = new CmsAuthPasswordReset({ resendCooldownMs: 0 }, databaseInstance)

      const emailResult = await reset.request({ channel: 'email', identifier: 'alice@example.com' })
      const smsResult = await reset.request({ channel: 'sms', identifier: '84901234567' })

      expect(emailResult.accepted).toBe(true)
      expect(smsResult.accepted).toBe(true)
      expect(await CmsStorage.get('active:email:10', reset.getStorageGroup())).toBeUndefined()
      expect(await CmsStorage.get('active:sms:10', reset.getStorageGroup())).toBeUndefined()
      expect(capturedErrors.filter(error => error.group === 'cms-email' && error.code === 'send')).toHaveLength(1)
      expect(capturedErrors.filter(error => error.group === 'cms-sms' && error.code === 'send')).toHaveLength(1)
    })

    it('throws explicit errors for unconfigured channels, invalid channels, invalid identifiers, cooldown, rate limits, and expiration', async () => {
      CmsEmail.reset()
      const unconfiguredReset = new CmsAuthPasswordReset({}, databaseInstance)
      await expect(unconfiguredReset.request({
        channel: 'email',
        identifier: 'alice@example.com'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'resetChannelUnavailable')

      await expect(unconfiguredReset.request({
        channel: 'telegram' as CmsPasswordResetChannel,
        identifier: 'alice'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetChannel')

      CmsEmail.init(async (message) => {
        sentEmails.push(message)
        return { sent: true }
      })

      await expect(unconfiguredReset.request({
        channel: 'email',
        identifier: 'not-an-email'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidEmail')

      await expect(unconfiguredReset.request({
        channel: 'sms',
        identifier: 'not-a-phone'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidPhone')

      await expect(unconfiguredReset.request({
        channel: 'sms',
        identifier: null as unknown as string
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidPhone')

      await unconfiguredReset.invalidateByUserId(10, 'email')

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(makeUser())
      const reset = new CmsAuthPasswordReset({
        resetUrl: 'https://example.com/reset',
        resendCooldownMs: 60_000,
        emailTokenTtlMs: 5 * 60 * 1000,
        rateLimitOptions: { maxAttempts: 2, windowMs: 10 * 60 * 1000, lockoutMs: 10 * 60 * 1000 }
      }, databaseInstance)

      await reset.request({ channel: 'email', identifier: 'alice@example.com' })

      // Inside cooldown window
      await expect(reset.request({ channel: 'email', identifier: 'alice@example.com' }))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'rateLimited')

      // Advance past cooldown, send 2nd request
      vi.advanceTimersByTime(61_000)
      await reset.request({ channel: 'email', identifier: 'alice@example.com' })
      const secondToken = sentEmails[1]?.text?.match(/token=([A-Za-z0-9_-]+)/)?.[1] ?? ''

      // 3rd request hits rate limiter even after cooldown expires
      vi.advanceTimersByTime(61_000)
      await expect(reset.request({ channel: 'email', identifier: 'alice@example.com' }))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'rateLimited')

      // Advance past token TTL -> verify fails
      vi.advanceTimersByTime(5 * 60 * 1000)
      await expect(reset.verify({ channel: 'email', token: secondToken }))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken')
    })

    it('validates minPasswordLength and custom validatePassword before consuming token, and supports revokeSessions: false', async () => {
      const userRecord = makeUser()
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(userRecord)
      vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(userRecord)
      const revokeSpy = vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValue(1)

      const reset = new CmsAuthPasswordReset({
        resetUrl: 'https://example.com/reset',
        minPasswordLength: 10,
        validatePassword: password => /[A-Z]/.test(password)
      }, databaseInstance)

      await reset.request({ channel: 'email', identifier: 'alice@example.com' })
      const rawToken = sentEmails[0]?.text?.match(/token=([A-Za-z0-9_-]+)/)?.[1] ?? ''

      await expect(reset.confirm({
        channel: 'email',
        token: rawToken,
        password: 'short'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidPassword')

      await expect(reset.confirm({
        channel: 'email',
        token: rawToken,
        password: 'alllowercasepassword'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidPassword')

      // Token is still valid after password validation failures
      const confirmed = await reset.confirm({
        channel: 'email',
        token: rawToken,
        password: 'ValidLongPassword',
        revokeSessions: false
      })
      expect(confirmed).toEqual({
        reset: true,
        revokedSessionsCount: 0
      })
      expect(revokeSpy).not.toHaveBeenCalled()
    })

    it('rejects reset when user becomes inactive after token issuance', async () => {
      const activeUser = makeUser()
      const blockedUser = makeUser({ status: CmsUserStatus.blocked })
      vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(activeUser)
        .mockResolvedValueOnce(blockedUser)

      const reset = new CmsAuthPasswordReset({ resetUrl: 'https://example.com/reset' }, databaseInstance)
      await reset.request({ channel: 'email', identifier: 'alice@example.com' })
      const rawToken = sentEmails[0]?.text?.match(/token=([A-Za-z0-9_-]+)/)?.[1] ?? ''

      await expect(reset.confirm({
        channel: 'email',
        token: rawToken,
        password: 'ValidNewPassword!1'
      })).rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidResetToken')
      expect(await CmsStorage.get('active:email:10', reset.getStorageGroup())).toBeUndefined()
    })

    it('merges global init() defaults safely, ignores prototype pollution keys, and works in SSR without browser globals', async () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)

      const malicious = JSON.parse(
        '{"storageGroup":"custom:reset","__proto__":{"polluted":true},"rateLimitOptions":{"maxAttempts":3,"__proto__":{"rlPolluted":true}}}'
      ) as CmsPasswordResetConfig

      expect(CmsAuthPasswordReset.init(malicious)).toBe(CmsAuthPasswordReset)
      expect(CmsAuthPasswordReset.getDefaultConfig().storageGroup).toBe('custom:reset')
      expect('polluted' in Object.prototype).toBe(false)
      expect('rlPolluted' in Object.prototype).toBe(false)

      const reset = new CmsAuthPasswordReset({
        storageGroup: undefined,
        enableRateLimit: undefined
      }, databaseInstance)

      expect(reset.getStorageGroup()).toBe('custom:reset')
      expect(reset.isRateLimitEnabled()).toBe(true)
      expect((await reset.getRateLimiter().getStatus('probe')).remaining).toBe(3)

      const storageErrors: ErrorCenterCauseItem[] = []
      ErrorCenter.addHandler('storage', (cause) => {
        storageErrors.push(cause)
      })
      CmsStorage.init(undefined, undefined, undefined, async () => {
        throw new Error('KV down')
      })

      CmsAuthPasswordReset.reset()
      vi.useRealTimers()
      await vi.waitFor(() => {
        expect(storageErrors).toHaveLength(1)
      })
    })
  })
})
