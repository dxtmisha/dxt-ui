import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { type CookieOptions, CookieStorage, ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsAuthPasswordReset } from '../../../../classes/auth/CmsAuthPasswordReset'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsEmail } from '../../../../classes/CmsEmail'
import { CmsPassword } from '../../../../classes/CmsPassword'
import { CmsSms } from '../../../../classes/CmsSms'
import { CmsStorage } from '../../../../classes/CmsStorage'
import { CmsSessionManager } from '../../../../classes/tables/CmsSessionManager'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsAuthPasswordResetConfirm } from '../apiCmsAuthPasswordResetConfirm'
import { apiCmsAuthPasswordResetRequest } from '../apiCmsAuthPasswordResetRequest'
import { apiCmsAuthPasswordResetVerify } from '../apiCmsAuthPasswordResetVerify'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import {
  type CmsDb,
  CmsSystemStatus,
  type CmsUser
} from '../../../../types/cmsDbTypes'
import type {
  CmsEmailNormalizedMessage,
  CmsSmsNormalizedMessage
} from '../../../../types/cmsNotificationTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetConfirmResult,
  type CmsPasswordResetRequestResult,
  type CmsPasswordResetVerifyResult
} from '../../../../types/cmsPasswordResetTypes'
import { CmsUserStatus } from '../../../../types/cmsUserTypes'

function makeUser(overrides: Partial<CmsUser> = {}): CmsUser {
  const now = new Date('2026-12-23T10:00:00.000Z')
  return {
    id: 21,
    username: 'bob',
    email: 'bob@example.com',
    phone: '84905556677',
    firstName: 'Bob',
    lastName: null,
    middleName: null,
    avatar: null,
    bio: null,
    passwordHash: 'mock:OldPass123!',
    status: CmsUserStatus.active,
    emailVerifiedAt: now,
    phoneVerifiedAt: now,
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

describe('apiCmsAuthPasswordReset*', () => {
  let databaseInstance: CmsDbInstance
  let sentEmails: CmsEmailNormalizedMessage[]
  let sentSms: CmsSmsNormalizedMessage[]
  let writtenCookies: Array<{ key: string, value: string, options?: CookieOptions }>

  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    CmsAuth.reset()
    CmsAuthPasswordReset.reset()
    CmsEmail.reset()
    CmsSms.reset()
    CmsStorage.reset()
    CookieStorage.reset()
    sentEmails = []
    sentSms = []
    writtenCookies = []

    CookieStorage.init(
      undefined,
      () => '',
      (key, value, _cookie, options) => {
        writtenCookies.push({ key, value, options })
      }
    )

    CmsEmail.init(async (message) => {
      sentEmails.push(message)
      return { sent: true }
    })

    CmsSms.init(async (message) => {
      sentSms.push(message)
      return { sent: true }
    })

    CmsPassword.init(
      password => `mock:${password}`,
      (password, hash) => hash === `mock:${password}`
    )

    CmsAuthPasswordReset.init({
      resetUrl: 'https://example.com/reset-password',
      resendCooldownMs: 0
    })

    databaseInstance = new CmsDbInstance('postgres://test')
    vi.spyOn(databaseInstance, 'get').mockReturnValue({} as CmsDb)
  })

  afterEach(() => {
    CmsAuth.reset()
    CmsAuthPasswordReset.reset()
    CmsEmail.reset()
    CmsSms.reset()
    CmsStorage.reset()
    CmsPassword.reset()
    CookieStorage.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('completes email request, verify, and confirm envelopes and clears session cookie when revoking sessions', async () => {
    const userRecord = makeUser()
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(userRecord)
    vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(userRecord)
    vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValue(2)

    const requestResponse = await apiCmsAuthPasswordResetRequest(
      { channel: 'email', identifier: 'bob@example.com' },
      databaseInstance
    )
    expectTypeOf(requestResponse).toEqualTypeOf<CmsApiResponse<CmsPasswordResetRequestResult>>()
    expect(requestResponse).toMatchObject({
      status: 'success',
      data: {
        accepted: true,
        channel: CmsPasswordResetChannel.email
      }
    })

    const token = sentEmails[0]?.text?.match(/token=([A-Za-z0-9_-]+)/)?.[1] ?? ''

    const verifyResponse = await apiCmsAuthPasswordResetVerify(
      { channel: 'email', token },
      databaseInstance
    )
    expectTypeOf(verifyResponse).toEqualTypeOf<CmsApiResponse<CmsPasswordResetVerifyResult>>()
    expect(verifyResponse).toMatchObject({
      status: 'success',
      data: {
        valid: true,
        channel: CmsPasswordResetChannel.email
      }
    })

    const confirmResponse = await apiCmsAuthPasswordResetConfirm(
      { channel: 'email', token, password: 'BrandNewPassword!1' },
      databaseInstance
    )
    expectTypeOf(confirmResponse).toEqualTypeOf<CmsApiResponse<CmsPasswordResetConfirmResult>>()
    expect(confirmResponse).toEqual({
      status: 'success',
      data: {
        reset: true,
        revokedSessionsCount: 2
      }
    })
    expect(writtenCookies).toHaveLength(1)
    expect(writtenCookies[0]?.value).toBe('')
  })

  it('completes SMS flow and skips cookie clearing when revokeSessions is false', async () => {
    const userRecord = makeUser()
    vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(userRecord)
    vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(userRecord)
    const revokeSpy = vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValue(1)

    const requestResponse = await apiCmsAuthPasswordResetRequest(
      { channel: 'sms', identifier: '+84 90 555 6677' },
      databaseInstance
    )
    expect(requestResponse.status).toBe('success')

    const code = sentSms[0]?.text.match(/\b(\d{6})\b/)?.[1] ?? ''

    const confirmResponse = await apiCmsAuthPasswordResetConfirm(
      {
        channel: 'sms',
        phone: '+84 90 555 6677',
        code,
        password: 'NewSmsPassword!1',
        revokeSessions: false
      },
      databaseInstance
    )

    expect(confirmResponse).toEqual({
      status: 'success',
      data: {
        reset: true,
        revokedSessionsCount: 0
      }
    })
    expect(revokeSpy).not.toHaveBeenCalled()
    expect(writtenCookies).toHaveLength(0)
  })

  it('returns standard error envelopes for invalid channel, unconfigured channel, invalid token, and SSR runtime', async () => {
    vi.stubGlobal('window', undefined)
    vi.stubGlobal('document', undefined)

    const invalidChannel = await apiCmsAuthPasswordResetRequest(
      { channel: 'push' as CmsPasswordResetChannel, identifier: 'bob' },
      databaseInstance
    )
    expect(invalidChannel).toMatchObject({ status: 'error', code: 'invalidResetChannel' })

    CmsEmail.reset()
    const unavailable = await apiCmsAuthPasswordResetRequest(
      { channel: 'email', identifier: 'bob@example.com' },
      databaseInstance
    )
    expect(unavailable).toMatchObject({ status: 'error', code: 'resetChannelUnavailable' })

    const invalidToken = await apiCmsAuthPasswordResetVerify(
      { channel: 'email', token: 'missing-token' },
      databaseInstance
    )
    expect(invalidToken).toMatchObject({ status: 'error', code: 'invalidResetToken' })

    const shortPassword = await apiCmsAuthPasswordResetConfirm(
      { channel: 'email', token: 'missing-token', password: '123' },
      databaseInstance
    )
    expect(shortPassword).toMatchObject({ status: 'error', code: 'invalidPassword' })
  })
})
