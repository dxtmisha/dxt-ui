import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type { CmsUserSession } from '../../../../../../cms/src/types/user/cmsUserTypes'
import {
  CMS_ADMIN_USER_SESSION,
  CMS_EDITOR_USER_SESSION,
  CMS_LONG_CONTENT_USER_SESSION,
  CMS_MINIMAL_USER_SESSION,
  createCmsError,
  createCmsSuccessData
} from '../fixtures/cmsEmulatorFixtures'

/**
 * Emulator for `GET /api/cms/auth/me` (`apiCmsAuthMe`).
 *
 * Эмулятор для `GET /api/cms/auth/me` (`apiCmsAuthMe`).
 */
export const apiCmsAuthMeEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-me',
  description: 'CMS current session endpoint (GET /api/cms/auth/me)',
  emulator: {
    path: CmsApiPath.getUrl('auth:me'),
    method: ApiMethodItem.get,
    lag: 150
  },
  responses: {
    default: createCmsError('unauthorized', 'Authentication is required.'),
    authenticated: createCmsSuccessData<CmsUserSession>(CMS_ADMIN_USER_SESSION),
    editor: createCmsSuccessData<CmsUserSession>(CMS_EDITOR_USER_SESSION),
    minimalProfile: createCmsSuccessData<CmsUserSession>(CMS_MINIMAL_USER_SESSION),
    longContent: createCmsSuccessData<CmsUserSession>(CMS_LONG_CONTENT_USER_SESSION),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error'),
    emptyData: { success: true, status: 'success' }
  }
}
