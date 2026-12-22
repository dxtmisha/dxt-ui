import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type { CmsCreatedOrigin } from '../../../../../../cms/src/types/cmsCreatedOriginTypes'
import {
  CMS_CREATED_ORIGINS,
  CMS_EMULATOR_CREATED_AT,
  CMS_EMULATOR_UPDATED_AT,
  createCmsCreatedOriginDataset,
  createCmsError,
  paginateCmsList
} from '../fixtures/cmsEmulatorFixtures'

const LARGE_CREATED_ORIGINS = createCmsCreatedOriginDataset(120)

const LONG_CONTENT_CREATED_ORIGIN: CmsCreatedOrigin = {
  id: 99,
  systemStatus: 'active',
  createdAt: CMS_EMULATOR_CREATED_AT,
  updatedAt: CMS_EMULATOR_UPDATED_AT,
  code: 'enterprise-external-synchronization-source-very-long-identifier',
  name: 'Enterprise Multi-Region External Synchronization Origin Service',
  description: 'Very long description testing wrapping and truncation across tables and cards. Unicode: Tiếng Việt • Кириллица • العربية • 日本語'
}

/**
 * Emulator for `GET /api/cms/created-origins` (`apiCmsCreatedOriginList`).
 *
 * Эмулятор для `GET /api/cms/created-origins` (`apiCmsCreatedOriginList`).
 */
export const apiCmsCreatedOriginListEmulator: ApiResponseEmulatorItem = {
  id: 'cms-created-origin-list',
  description: 'CMS created origins list endpoint (GET /api/cms/created-origins)',
  emulator: {
    path: `${CmsApiPath.getBasePath()}/created-origins`,
    method: ApiMethodItem.get,
    lag: 200
  },
  responses: {
    default: (request: unknown) => paginateCmsList(
      CMS_CREATED_ORIGINS,
      request,
      item => [item.code, item.name, item.description]
    ),
    empty: paginateCmsList([], {}, item => [item]),
    single: (request: unknown) => paginateCmsList(
      CMS_CREATED_ORIGINS.slice(0, 1),
      request,
      item => [item.code, item.name, item.description]
    ),
    few: (request: unknown) => paginateCmsList(
      CMS_CREATED_ORIGINS.slice(0, 3),
      request,
      item => [item.code, item.name, item.description]
    ),
    large: (request: unknown) => paginateCmsList(
      LARGE_CREATED_ORIGINS,
      request,
      item => [item.code, item.name, item.description]
    ),
    searchEmpty: paginateCmsList([], {}, item => [item]),
    longContent: paginateCmsList(
      [LONG_CONTENT_CREATED_ORIGIN],
      {},
      item => [item.code, item.name, item.description]
    ),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error')
  }
}
