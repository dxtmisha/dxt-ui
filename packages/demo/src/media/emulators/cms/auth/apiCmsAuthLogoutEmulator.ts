import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type { CmsAuthLogoutData } from '../../../../../../cms/src/types/user/cmsAuthTypes'
import { createCmsError, createCmsSuccess } from '../fixtures/cmsEmulatorFixtures'

/**
 * Emulator for `POST /api/cms/auth/logout` (`apiCmsAuthLogout`).
 *
 * Эмулятор для `POST /api/cms/auth/logout` (`apiCmsAuthLogout`).
 */
export const apiCmsAuthLogoutEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-logout',
  description: 'CMS logout endpoint (POST /api/cms/auth/logout)',
  emulator: {
    path: CmsApiPath.getUrl('auth:logout'),
    method: ApiMethodItem.post,
    lag: 150
  },
  responses: {
    default: createCmsSuccess<CmsAuthLogoutData>({ revoked: true }),
    alreadyLoggedOut: createCmsSuccess<CmsAuthLogoutData>({ revoked: false }),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error')
  }
}
