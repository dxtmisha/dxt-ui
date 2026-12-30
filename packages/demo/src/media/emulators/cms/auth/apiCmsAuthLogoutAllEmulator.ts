import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type {
  CmsAuthLogoutAllData,
  CmsAuthLogoutAllPayload
} from '../../../../../../cms/src/types/user/cmsAuthTypes'
import { createCmsError, createCmsSuccess } from '../fixtures/cmsEmulatorFixtures'

/**
 * Emulator for `POST /api/cms/auth/logout-all` (`apiCmsAuthLogoutAll`).
 *
 * Эмулятор для `POST /api/cms/auth/logout-all` (`apiCmsAuthLogoutAll`).
 */
export const apiCmsAuthLogoutAllEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-logout-all',
  description: 'CMS logout-all endpoint (POST /api/cms/auth/logout-all)',
  emulator: {
    path: CmsApiPath.getUrl('auth:logoutAll'),
    method: ApiMethodItem.post,
    lag: 200
  },
  responses: {
    default: (request: unknown) => {
      const payload = (request ?? {}) as Partial<CmsAuthLogoutAllPayload>
      return createCmsSuccess<CmsAuthLogoutAllData>({
        revokedCount: payload.keepCurrent ? 2 : 3
      })
    },
    noneRevoked: createCmsSuccess<CmsAuthLogoutAllData>({ revokedCount: 0 }),
    singleRevoked: createCmsSuccess<CmsAuthLogoutAllData>({ revokedCount: 1 }),
    manyRevoked: createCmsSuccess<CmsAuthLogoutAllData>({ revokedCount: 128 }),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error')
  }
}
