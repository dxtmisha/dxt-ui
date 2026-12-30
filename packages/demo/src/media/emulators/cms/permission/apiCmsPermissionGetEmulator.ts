import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import type { CmsPermission } from '../../../../../../cms/src/types/user/cmsPermissionTypes'
import {
  CMS_EMULATOR_CREATED_AT,
  CMS_EMULATOR_UPDATED_AT,
  CMS_PERMISSIONS,
  createCmsError,
  createCmsSuccess,
  findCmsItemByIdOrCode
} from '../fixtures/cmsEmulatorFixtures'

const LONG_CONTENT_PERMISSION: CmsPermission = {
  id: 99,
  systemStatus: 'active',
  createdAt: CMS_EMULATOR_CREATED_AT,
  updatedAt: CMS_EMULATOR_UPDATED_AT,
  code: 'cms.enterprise.multi-region.audit-log.extended-retention.manage',
  name: 'Manage Enterprise Multi-Region Audit Log Extended Retention Policies',
  description: 'Very long permission description verifying wrapping and overflow handling. Unicode: Tiếng Việt • Кириллица • العربية',
  createdOrigin: 'system'
}

/**
 * Emulator for `GET /api/cms/permissions/:id` (`apiCmsPermissionGet`).
 *
 * Эмулятор для `GET /api/cms/permissions/:id` (`apiCmsPermissionGet`).
 */
export const apiCmsPermissionGetEmulator: ApiResponseEmulatorItem = {
  id: 'cms-permission-get',
  description: 'CMS permission get endpoint (GET /api/cms/permissions/:id)',
  emulator: {
    path: /^\/api\/cms\/permissions\/\d+$/,
    method: ApiMethodItem.get,
    lag: 150
  },
  responses: {
    default: (request: unknown) => {
      const item = findCmsItemByIdOrCode(CMS_PERMISSIONS, request)
      return item
        ? createCmsSuccess<CmsPermission>(item)
        : createCmsError('notFound', 'Requested CMS permissions were not found.')
    },
    system: createCmsSuccess<CmsPermission>(CMS_PERMISSIONS[0]),
    minimal: createCmsSuccess<CmsPermission>({
      ...CMS_PERMISSIONS[3],
      description: null,
      createdOrigin: null
    }),
    longContent: createCmsSuccess<CmsPermission>(LONG_CONTENT_PERMISSION),
    notFound: createCmsError('notFound', 'Requested CMS permissions were not found.'),
    invalidId: createCmsError('invalidId', 'Invalid record identifier.'),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error')
  }
}
