import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { createCmsError, createCmsSuccess } from '../fixtures/cmsEmulatorFixtures'

/**
 * Emulator for `DELETE /api/cms/roles/:id` (`apiCmsRoleDelete`).
 *
 * Эмулятор для `DELETE /api/cms/roles/:id` (`apiCmsRoleDelete`).
 */
export const apiCmsRoleDeleteEmulator: ApiResponseEmulatorItem = {
  id: 'cms-role-delete',
  description: 'CMS role delete endpoint (DELETE /api/cms/roles/:id)',
  emulator: {
    path: /^\/api\/cms\/roles\/\d+$/,
    method: ApiMethodItem.delete,
    lag: 150
  },
  responses: {
    default: createCmsSuccess<void>(undefined),
    notFound: createCmsError('notFound', 'Requested CMS role was not found.'),
    invalidId: createCmsError('invalidId', 'Invalid record identifier.'),
    systemProtected: createCmsError('delete', 'System role records cannot be deleted.'),
    inUse: createCmsError('delete', 'Role is assigned to one or more users.'),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('delete', 'Failed to delete CMS role.')
  }
}
