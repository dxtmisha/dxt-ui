import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetRequestData,
  type CmsPasswordResetRequestPayload
} from '../../../../../../cms/src/types/user/cmsPasswordResetTypes'
import { createCmsError, createCmsSuccess, createCmsSuccessData } from '../fixtures/cmsEmulatorFixtures'

/** Default email reset token lifetime in milliseconds (30 minutes) / Время жизни email-токена сброса по умолчанию (30 минут) */
const EMAIL_TOKEN_TTL_MS = 1_800_000
/** Default SMS reset code lifetime in milliseconds (10 minutes) / Время жизни SMS-кода сброса по умолчанию (10 минут) */
const SMS_CODE_TTL_MS = 600_000

/** Delay before the next send / Пауза до следующей отправки */
const RESEND_COOLDOWN_MS = 30 * 1000

/**
 * Emulator for `POST /api/cms/auth/password-reset/request` (`apiCmsAuthPasswordResetRequest`).
 *
 * Эмулятор для `POST /api/cms/auth/password-reset/request` (`apiCmsAuthPasswordResetRequest`).
 */
export const apiCmsAuthPasswordResetRequestEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-password-reset-request',
  description: 'CMS password reset request endpoint (POST /api/cms/auth/password-reset/request)',
  emulator: {
    path: CmsApiPath.getUrl('auth:passwordResetRequest'),
    method: ApiMethodItem.post,
    lag: 2000
  },
  responses: {
    default: (request: unknown) => {
      const payload = (request ?? {}) as Partial<CmsPasswordResetRequestPayload>
      const channel = payload.channel
      const identifier = String(payload.identifier ?? '').trim()

      if (channel !== 'email' && channel !== 'sms') {
        return createCmsError('invalidResetChannel', 'Password reset channel must be either "email" or "sms".')
      }

      if (!identifier) {
        return createCmsError('validation', 'Validation failed', {
          errors: {
            identifier: ['Email or phone number is required']
          }
        })
      }

      if (identifier === 'error@example.com' || identifier === '+84000000000') {
        return createCmsError('SERVER_ERROR', 'Internal server error')
      }

      if (identifier === 'ratelimit@example.com') {
        return {
          ...createCmsError('rateLimited', 'Too many authentication attempts. Please try again later.'),
          retryAfterMs: RESEND_COOLDOWN_MS
        }
      }

      return createCmsSuccessData<CmsPasswordResetRequestData>({
        accepted: true,
        channel,
        expiresInMs: channel === 'email' ? EMAIL_TOKEN_TTL_MS : SMS_CODE_TTL_MS,
        resendAfterMs: RESEND_COOLDOWN_MS
      })
    },
    emailAccepted: createCmsSuccessData<CmsPasswordResetRequestData>({
      accepted: true,
      channel: CmsPasswordResetChannel.email,
      expiresInMs: EMAIL_TOKEN_TTL_MS,
      resendAfterMs: RESEND_COOLDOWN_MS
    }),
    smsAccepted: createCmsSuccessData<CmsPasswordResetRequestData>({
      accepted: true,
      channel: CmsPasswordResetChannel.sms,
      expiresInMs: SMS_CODE_TTL_MS,
      resendAfterMs: RESEND_COOLDOWN_MS
    }),
    invalidResetChannel: createCmsError('invalidResetChannel', 'Password reset channel must be either "email" or "sms".'),
    resetChannelUnavailable: createCmsError('resetChannelUnavailable', 'Password reset delivery channel is not configured.'),
    validationError: createCmsError('validation', 'Validation failed', {
      errors: {
        identifier: ['Invalid email or phone number format']
      }
    }),
    rateLimited: {
      ...createCmsError('rateLimited', 'Too many authentication attempts. Please try again later.'),
      retryAfterMs: RESEND_COOLDOWN_MS
    },
    cryptoUnavailable: createCmsError('cryptoUnavailable', 'Web Crypto API (crypto.subtle and crypto.getRandomValues) is unavailable.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error'),
    serviceUnavailable: createCmsError('SERVICE_UNAVAILABLE', 'Password reset service is temporarily unavailable.'),
    emptyData: createCmsSuccess<CmsPasswordResetRequestData | undefined>(undefined),
    warning: createCmsError('PARTIAL_WARNING', 'Password reset request accepted with warnings', { status: 'warning' }),
    malformed: {}
  }
}
