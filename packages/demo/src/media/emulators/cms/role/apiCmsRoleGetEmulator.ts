import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import type { CmsRole } from '../../../../../../cms/src/types/user/cmsRoleTypes'
import {
  CMS_EMULATOR_CREATED_AT,
  CMS_EMULATOR_UPDATED_AT,
  CMS_PERMISSIONS,
  CMS_ROLES,
  createCmsError,
  createCmsSuccess,
  findCmsItemByIdOrCode
} from '../fixtures/cmsEmulatorFixtures'

const LONG_CONTENT_ROLE: CmsRole = {
  id: 99,
  systemStatus: 'active',
  createdAt: CMS_EMULATOR_CREATED_AT,
  updatedAt: CMS_EMULATOR_UPDATED_AT,
  code: 'enterprise_multi_region_content_governance_super_reviewer',
  name: 'Enterprise Multi-Region Content Governance Super Reviewer',
  description: 'Very long role description testing wrapping and overflow handling. Unicode: Tiếng Việt • Кириллица • العربية',
  createdOrigin: 'system',
  permissions: CMS_PERMISSIONS.map(item => item.code),
  permissionsData: CMS_PERMISSIONS
}

/**
 * Emulator for `GET /api/cms/roles/:id` (`apiCmsRoleGet`).
 *
 * Эмулятор для `GET /api/cms/roles/:id` (`apiCmsRoleGet`).
 */
export const apiCmsRoleGetEmulator: ApiResponseEmulatorItem = {
  id: 'cms-role-get',
  description: 'CMS role get endpoint (GET /api/cms/roles/:id)',
  emulator: {
    path: /^\/api\/cms\/roles\/\d+$/,
    method: ApiMethodItem.get,
    lag: 150
  },
  responses: {
    default: (request: unknown) => {
      const item = findCmsItemByIdOrCode(CMS_ROLES, request)
      return item
        ? createCmsSuccess<CmsRole>(item)
        : createCmsError('notFound', 'Requested CMS role was not found.')
    },
    system: createCmsSuccess<CmsRole>(CMS_ROLES[0]),
    minimal: createCmsSuccess<CmsRole>({
      ...CMS_ROLES[3],
      description: null,
      createdOrigin: null,
      permissions: [],
      permissionsData: []
    }),
    longContent: createCmsSuccess<CmsRole>(LONG_CONTENT_ROLE),
    notFound: createCmsError('notFound', 'Requested CMS role was not found.'),
    invalidId: createCmsError('invalidId', 'Invalid record identifier.'),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error')
  }
}
