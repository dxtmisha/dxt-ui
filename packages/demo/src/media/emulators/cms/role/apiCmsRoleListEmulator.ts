import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type { CmsRole } from '../../../../../../cms/src/types/user/cmsRoleTypes'
import {
  CMS_EMULATOR_CREATED_AT,
  CMS_EMULATOR_UPDATED_AT,
  CMS_PERMISSIONS,
  CMS_ROLES,
  createCmsError,
  createCmsRoleDataset,
  paginateCmsList
} from '../fixtures/cmsEmulatorFixtures'

const LARGE_ROLES = createCmsRoleDataset(120)

const LONG_CONTENT_ROLE: CmsRole = {
  id: 99,
  systemStatus: 'active',
  createdAt: CMS_EMULATOR_CREATED_AT,
  updatedAt: CMS_EMULATOR_UPDATED_AT,
  code: 'enterprise_multi_region_content_governance_super_reviewer',
  name: 'Enterprise Multi-Region Content Governance Super Reviewer',
  description: 'Very long role description testing wrapping and overflow handling in CMS admin tables. Unicode: Tiếng Việt • Кириллица • العربية • 日本語',
  createdOrigin: 'system',
  permissions: CMS_PERMISSIONS.map(item => item.code),
  permissionsData: CMS_PERMISSIONS
}

/**
 * Emulator for `GET /api/cms/roles` (`apiCmsRoleList`).
 *
 * Эмулятор для `GET /api/cms/roles` (`apiCmsRoleList`).
 */
export const apiCmsRoleListEmulator: ApiResponseEmulatorItem = {
  id: 'cms-role-list',
  description: 'CMS roles list endpoint (GET /api/cms/roles)',
  emulator: {
    path: `${CmsApiPath.getBasePath()}/roles`,
    method: ApiMethodItem.get,
    lag: 200
  },
  responses: {
    default: (request: unknown) => paginateCmsList(
      CMS_ROLES,
      request,
      item => [item.code, item.name, item.description]
    ),
    empty: paginateCmsList([], {}, item => [item]),
    single: (request: unknown) => paginateCmsList(
      CMS_ROLES.slice(0, 1),
      request,
      item => [item.code, item.name, item.description]
    ),
    few: (request: unknown) => paginateCmsList(
      CMS_ROLES.slice(0, 3),
      request,
      item => [item.code, item.name, item.description]
    ),
    large: (request: unknown) => paginateCmsList(
      LARGE_ROLES,
      request,
      item => [item.code, item.name, item.description]
    ),
    searchEmpty: paginateCmsList([], {}, item => [item]),
    longContent: paginateCmsList(
      [LONG_CONTENT_ROLE],
      {},
      item => [item.code, item.name, item.description]
    ),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error')
  }
}
