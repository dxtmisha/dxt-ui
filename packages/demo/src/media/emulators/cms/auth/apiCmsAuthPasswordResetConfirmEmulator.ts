import {
  ApiMethodItem,
  isString,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type {
  CmsPasswordResetChannel,
  CmsPasswordResetConfirmData,
  CmsPasswordResetEmailConfirmPayload,
  CmsPasswordResetSmsConfirmPayload
} from '../../../../../../cms/src/types/user/cmsPasswordResetTypes'
import { createCmsError, createCmsSuccess, createCmsSuccessData } from '../fixtures/cmsEmulatorFixtures'

/** Minimum required length for the new password / Минимальная требуемая длина нового пароля */
const MIN_PASSWORD_LENGTH = 8
/** Minimum accepted SMS verification code length / Минимальная допустимая длина SMS-кода подтверждения */
const MIN_SMS_CODE_LENGTH = 4

/**
 * Emulator for `POST /api/cms/auth/password-reset/confirm` (`apiCmsAuthPasswordResetConfirm`).
 *
 * Эмулятор для `POST /api/cms/auth/password-reset/confirm` (`apiCmsAuthPasswordResetConfirm`).
 */
export const apiCmsAuthPasswordResetConfirmEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-password-reset-confirm',
  description: 'CMS password reset confirm endpoint (POST /api/cms/auth/password-reset/confirm)',
  emulator: {
    path: CmsApiPath.getUrl('auth:passwordResetConfirm'),
    method: ApiMethodItem.post,
    lag: 2000
  },
  responses: {
    default: (request: unknown) => {
      const payload = (request ?? {}) as Partial<
        Omit<CmsPasswordResetEmailConfirmPayload, 'channel'>
        & Omit<CmsPasswordResetSmsConfirmPayload, 'channel'>
      > & { channel?: CmsPasswordResetChannel }
      const channel = payload.channel

      if (channel !== 'email' && channel !== 'sms') {
        return createCmsError('invalidResetChannel', 'Password reset channel must be either "email" or "sms".')
      }

      if (!isString(payload.password) || payload.password.length < MIN_PASSWORD_LENGTH) {
        return createCmsError('validation', 'Validation failed', {
          errors: {
            password: ['Password must be at least 8 characters']
          }
        })
      }

      if (channel === 'email') {
        const token = String(payload.token ?? '').trim()

        if (!token || token === 'invalid' || token === 'expired') {
          return createCmsError('invalidResetToken', 'Password reset token or code is invalid or expired.')
        }

        return createCmsSuccessData<CmsPasswordResetConfirmData>({
          reset: true,
          revokedSessionsCount: 2
        })
      }

      const phone = String(payload.phone ?? '').trim()
      const code = String(payload.code ?? '').trim()

      if (!phone || !code || code === '000000' || code.length < MIN_SMS_CODE_LENGTH) {
        return createCmsError('invalidResetToken', 'Password reset token or code is invalid or expired.')
      }

      return createCmsSuccessData<CmsPasswordResetConfirmData>({
        reset: true,
        revokedSessionsCount: 2
      })
    },
    success: createCmsSuccessData<CmsPasswordResetConfirmData>({
      reset: true,
      revokedSessionsCount: 2
    }),
    noneRevoked: createCmsSuccessData<CmsPasswordResetConfirmData>({
      reset: true,
      revokedSessionsCount: 0
    }),
    singleRevoked: createCmsSuccessData<CmsPasswordResetConfirmData>({
      reset: true,
      revokedSessionsCount: 1
    }),
    manyRevoked: createCmsSuccessData<CmsPasswordResetConfirmData>({
      reset: true,
      revokedSessionsCount: 24
    }),
    invalidResetToken: createCmsError('invalidResetToken', 'Password reset token or code is invalid or expired.'),
    invalidResetChannel: createCmsError('invalidResetChannel', 'Password reset channel must be either "email" or "sms".'),
    validationError: createCmsError('validation', 'Validation failed', {
      errors: {
        password: ['Password must be at least 8 characters']
      }
    }),
    accountInactive: createCmsError('accountInactive', 'User account is not active.'),
    rateLimited: createCmsError('rateLimited', 'Too many authentication attempts. Please try again later.'),
    cryptoUnavailable: createCmsError('cryptoUnavailable', 'Web Crypto API (crypto.subtle and crypto.getRandomValues) is unavailable.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error'),
    serviceUnavailable: createCmsError('SERVICE_UNAVAILABLE', 'Password reset service is temporarily unavailable.'),
    emptyData: createCmsSuccess<CmsPasswordResetConfirmData | undefined>(undefined),
    warning: createCmsError('PARTIAL_WARNING', 'Password reset completed with warnings', { status: 'warning' }),
    malformed: {}
  }
}
