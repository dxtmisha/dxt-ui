import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type { CmsAuthLoginPayload } from '../../../../../../cms/src/types/user/cmsAuthTypes'
import type { CmsUserSession } from '../../../../../../cms/src/types/user/cmsUserTypes'
import {
  CMS_ADMIN_USER,
  CMS_ADMIN_USER_SESSION,
  CMS_BASE_SESSION,
  CMS_EDITOR_USER_SESSION,
  CMS_LONG_CONTENT_USER_SESSION,
  CMS_MINIMAL_USER_SESSION,
  createCmsError,
  createCmsSuccessData
} from '../fixtures/cmsEmulatorFixtures'

/**
 * Emulator for `POST /api/cms/auth/login` (`apiCmsAuthLogin`).
 *
 * Эмулятор для `POST /api/cms/auth/login` (`apiCmsAuthLogin`).
 */
export const apiCmsAuthLoginEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-login',
  description: 'CMS login endpoint (POST /api/cms/auth/login)',
  emulator: {
    path: CmsApiPath.getUrl('auth:login'),
    method: ApiMethodItem.post,
    lag: 300
  },
  responses: {
    default: (request: unknown) => {
      const payload = (request ?? {}) as Partial<CmsAuthLoginPayload>
      const identifier = String(payload.identifier ?? '').trim()
      const password = String(payload.password ?? '')

      if (!identifier || !password) {
        return createCmsError(
          'invalidCredentials',
          'Identifier and password are required',
          {
            errors: {
              ...(!identifier ? { identifier: ['Identifier is required'] } : {}),
              ...(!password ? { password: ['Password is required'] } : {})
            }
          }
        )
      }

      if (password === 'wrong' || identifier === 'invalid@example.com') {
        return createCmsError('invalidCredentials', 'Invalid identifier or password.')
      }

      const isEmail = identifier.includes('@')
      return createCmsSuccessData<CmsUserSession>({
        user: {
          ...CMS_ADMIN_USER,
          ...(isEmail ? { email: identifier } : { username: identifier })
        },
        session: CMS_BASE_SESSION
      })
    },
    success: createCmsSuccessData<CmsUserSession>(CMS_ADMIN_USER_SESSION),
    editor: createCmsSuccessData<CmsUserSession>(CMS_EDITOR_USER_SESSION),
    minimalProfile: createCmsSuccessData<CmsUserSession>(CMS_MINIMAL_USER_SESSION),
    longContent: createCmsSuccessData<CmsUserSession>(CMS_LONG_CONTENT_USER_SESSION),
    invalidCredentials: createCmsError('invalidCredentials', 'Invalid identifier or password.'),
    validationError: createCmsError('validation', 'Validation failed', {
      errors: {
        identifier: ['Invalid email or username format'],
        password: ['Password must be at least 8 characters']
      }
    }),
    accountInactive: createCmsError('accountInactive', 'User account is not active.'),
    accountBlocked: createCmsError('accountInactive', 'User account is blocked.'),
    accountSuspended: createCmsError('accountInactive', 'User account is temporarily suspended.'),
    accountInvited: createCmsError('accountInactive', 'Account activation is required before signing in.'),
    twoFactorRequired: createCmsError('twoFactorRequired', 'Two-factor authentication code is required.'),
    rateLimited: createCmsError('rateLimited', 'Too many authentication attempts. Please try again later.'),
    cryptoUnavailable: createCmsError('cryptoUnavailable', 'Web Crypto API (crypto.subtle and crypto.getRandomValues) is unavailable.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error'),
    serviceUnavailable: createCmsError('SERVICE_UNAVAILABLE', 'Authentication service is temporarily unavailable.'),
    emptyData: { success: true, status: 'success' },
    warning: createCmsError('PARTIAL_WARNING', 'Authentication completed with warnings', { status: 'warning' }),
    malformed: {}
  }
}
