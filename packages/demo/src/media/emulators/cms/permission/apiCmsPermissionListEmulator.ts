import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type { CmsPermission } from '../../../../../../cms/src/types/user/cmsPermissionTypes'
import {
  CMS_EMULATOR_CREATED_AT,
  CMS_EMULATOR_UPDATED_AT,
  CMS_PERMISSIONS,
  createCmsError,
  createCmsPermissionDataset,
  paginateCmsList
} from '../fixtures/cmsEmulatorFixtures'

const LARGE_PERMISSIONS = createCmsPermissionDataset(120)

const LONG_CONTENT_PERMISSION: CmsPermission = {
  id: 99,
  systemStatus: 'active',
  createdAt: CMS_EMULATOR_CREATED_AT,
  updatedAt: CMS_EMULATOR_UPDATED_AT,
  code: 'cms.enterprise.multi-region.audit-log.extended-retention.manage',
  name: 'Manage Enterprise Multi-Region Audit Log Extended Retention Policies',
  description: 'Very long permission description verifying wrapping and overflow handling. Unicode: Tiếng Việt • Кириллица • العربية • 日本語',
  createdOrigin: 'system'
}

/**
 * Emulator for `GET /api/cms/permissions` (`apiCmsPermissionList`).
 *
 * Эмулятор для `GET /api/cms/permissions` (`apiCmsPermissionList`).
 */
export const apiCmsPermissionListEmulator: ApiResponseEmulatorItem = {
  id: 'cms-permission-list',
  description: 'CMS permissions list endpoint (GET /api/cms/permissions)',
  emulator: {
    path: `${CmsApiPath.getBasePath()}/permissions`,
    method: ApiMethodItem.get,
    lag: 200
  },
  responses: {
    default: (request: unknown) => paginateCmsList(
      CMS_PERMISSIONS,
      request,
      item => [item.code, item.name, item.description]
    ),
    empty: paginateCmsList([], {}, item => [item]),
    single: (request: unknown) => paginateCmsList(
      CMS_PERMISSIONS.slice(0, 1),
      request,
      item => [item.code, item.name, item.description]
    ),
    few: (request: unknown) => paginateCmsList(
      CMS_PERMISSIONS.slice(0, 3),
      request,
      item => [item.code, item.name, item.description]
    ),
    large: (request: unknown) => paginateCmsList(
      LARGE_PERMISSIONS,
      request,
      item => [item.code, item.name, item.description]
    ),
    searchEmpty: paginateCmsList([], {}, item => [item]),
    longContent: paginateCmsList(
      [LONG_CONTENT_PERMISSION],
      {},
      item => [item.code, item.name, item.description]
    ),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error')
  }
}
