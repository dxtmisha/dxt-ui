import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetEmailVerifyPayload,
  type CmsPasswordResetSmsVerifyPayload,
  type CmsPasswordResetVerifyData
} from '../../../../../../cms/src/types/user/cmsPasswordResetTypes'
import {
  CMS_EMULATOR_EXPIRES_AT,
  createCmsError,
  createCmsSuccess,
  createCmsSuccessData
} from '../fixtures/cmsEmulatorFixtures'

/** Minimum accepted SMS verification code length / Минимальная допустимая длина SMS-кода подтверждения */
const MIN_SMS_CODE_LENGTH = 4

/**
 * Emulator for `POST /api/cms/auth/password-reset/verify` (`apiCmsAuthPasswordResetVerify`).
 *
 * Эмулятор для `POST /api/cms/auth/password-reset/verify` (`apiCmsAuthPasswordResetVerify`).
 */
export const apiCmsAuthPasswordResetVerifyEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-password-reset-verify',
  description: 'CMS password reset verify endpoint (POST /api/cms/auth/password-reset/verify)',
  emulator: {
    path: CmsApiPath.getUrl('auth:passwordResetVerify'),
    method: ApiMethodItem.post,
    lag: 2000
  },
  responses: {
    default: (request: unknown) => {
      const payload = (request ?? {}) as Partial<
        Omit<CmsPasswordResetEmailVerifyPayload, 'channel'>
        & Omit<CmsPasswordResetSmsVerifyPayload, 'channel'>
      > & { channel?: CmsPasswordResetChannel }
      const channel = payload.channel

      if (channel !== 'email' && channel !== 'sms') {
        return createCmsError('invalidResetChannel', 'Password reset channel must be either "email" or "sms".')
      }

      if (channel === 'email') {
        const token = String(payload.token ?? '').trim()

        if (!token || token === 'invalid' || token === 'expired') {
          return createCmsError('invalidResetToken', 'Password reset token or code is invalid or expired.')
        }

        return createCmsSuccessData<CmsPasswordResetVerifyData>({
          valid: true,
          channel: CmsPasswordResetChannel.email,
          expiresAt: CMS_EMULATOR_EXPIRES_AT
        })
      }

      const phone = String(payload.phone ?? '').trim()
      const code = String(payload.code ?? '').trim()

      if (!phone || !code || code === '000000' || code.length < MIN_SMS_CODE_LENGTH) {
        return createCmsError('invalidResetToken', 'Password reset token or code is invalid or expired.')
      }

      return createCmsSuccessData<CmsPasswordResetVerifyData>({
        valid: true,
        channel: CmsPasswordResetChannel.sms,
        expiresAt: CMS_EMULATOR_EXPIRES_AT
      })
    },
    emailValid: createCmsSuccessData<CmsPasswordResetVerifyData>({
      valid: true,
      channel: CmsPasswordResetChannel.email,
      expiresAt: CMS_EMULATOR_EXPIRES_AT
    }),
    smsValid: createCmsSuccessData<CmsPasswordResetVerifyData>({
      valid: true,
      channel: CmsPasswordResetChannel.sms,
      expiresAt: CMS_EMULATOR_EXPIRES_AT
    }),
    invalidResetToken: createCmsError('invalidResetToken', 'Password reset token or code is invalid or expired.'),
    invalidResetChannel: createCmsError('invalidResetChannel', 'Password reset channel must be either "email" or "sms".'),
    validationError: createCmsError('validation', 'Validation failed', {
      errors: {
        code: ['Verification code must contain 6 digits']
      }
    }),
    rateLimited: createCmsError('rateLimited', 'Too many authentication attempts. Please try again later.'),
    cryptoUnavailable: createCmsError('cryptoUnavailable', 'Web Crypto API (crypto.subtle and crypto.getRandomValues) is unavailable.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error'),
    serviceUnavailable: createCmsError('SERVICE_UNAVAILABLE', 'Password reset service is temporarily unavailable.'),
    emptyData: createCmsSuccess<CmsPasswordResetVerifyData | undefined>(undefined),
    warning: createCmsError('PARTIAL_WARNING', 'Verification completed with warnings', { status: 'warning' }),
    malformed: {}
  }
}
