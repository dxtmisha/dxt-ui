import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import type { CmsCreatedOrigin } from '../../../../../../cms/src/types/cmsCreatedOriginTypes'
import {
  CMS_CREATED_ORIGINS,
  CMS_EMULATOR_CREATED_AT,
  CMS_EMULATOR_UPDATED_AT,
  createCmsError,
  createCmsSuccess,
  findCmsItemByIdOrCode
} from '../fixtures/cmsEmulatorFixtures'

const LONG_CONTENT_CREATED_ORIGIN: CmsCreatedOrigin = {
  id: 99,
  systemStatus: 'active',
  createdAt: CMS_EMULATOR_CREATED_AT,
  updatedAt: CMS_EMULATOR_UPDATED_AT,
  code: 'enterprise-external-synchronization-source-very-long-identifier',
  name: 'Enterprise Multi-Region External Synchronization Origin Service',
  description: 'Very long description testing wrapping and truncation. Unicode: Tiếng Việt • Кириллица • العربية'
}

/**
 * Emulator for `GET /api/cms/created-origins/:id` (`apiCmsCreatedOriginGet`).
 *
 * Эмулятор для `GET /api/cms/created-origins/:id` (`apiCmsCreatedOriginGet`).
 */
export const apiCmsCreatedOriginGetEmulator: ApiResponseEmulatorItem = {
  id: 'cms-created-origin-get',
  description: 'CMS created origin get endpoint (GET /api/cms/created-origins/:id)',
  emulator: {
    path: /^\/api\/cms\/created-origins\/\d+$/,
    method: ApiMethodItem.get,
    lag: 150
  },
  responses: {
    default: (request: unknown) => {
      const item = findCmsItemByIdOrCode(CMS_CREATED_ORIGINS, request)
      return item
        ? createCmsSuccess<CmsCreatedOrigin>(item)
        : createCmsError('notFound', 'Requested CMS created origin was not found.')
    },
    system: createCmsSuccess<CmsCreatedOrigin>(CMS_CREATED_ORIGINS[0]),
    minimal: createCmsSuccess<CmsCreatedOrigin>({
      ...CMS_CREATED_ORIGINS[1],
      description: null
    }),
    longContent: createCmsSuccess<CmsCreatedOrigin>(LONG_CONTENT_CREATED_ORIGIN),
    notFound: createCmsError('notFound', 'Requested CMS created origin was not found.'),
    invalidId: createCmsError('invalidId', 'Invalid record identifier.'),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error')
  }
}
