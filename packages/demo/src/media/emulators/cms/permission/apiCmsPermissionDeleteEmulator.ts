import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { createCmsError, createCmsSuccess } from '../fixtures/cmsEmulatorFixtures'

/**
 * Emulator for `DELETE /api/cms/permissions/:id` (`apiCmsPermissionDelete`).
 *
 * Эмулятор для `DELETE /api/cms/permissions/:id` (`apiCmsPermissionDelete`).
 */
export const apiCmsPermissionDeleteEmulator: ApiResponseEmulatorItem = {
  id: 'cms-permission-delete',
  description: 'CMS permission delete endpoint (DELETE /api/cms/permissions/:id)',
  emulator: {
    path: /^\/api\/cms\/permissions\/\d+$/,
    method: ApiMethodItem.delete,
    lag: 150
  },
  responses: {
    default: createCmsSuccess<void>(undefined),
    notFound: createCmsError('notFound', 'Requested CMS permissions were not found.'),
    invalidId: createCmsError('invalidId', 'Invalid record identifier.'),
    systemProtected: createCmsError('delete', 'System permission records cannot be deleted.'),
    inUse: createCmsError('delete', 'Permission is assigned to one or more roles.'),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('delete', 'Failed to delete CMS permission.')
  }
}
