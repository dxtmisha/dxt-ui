import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { createCmsError, createCmsSuccess } from '../fixtures/cmsEmulatorFixtures'

/**
 * Emulator for `DELETE /api/cms/created-origins/:id` (`apiCmsCreatedOriginDelete`).
 *
 * Эмулятор для `DELETE /api/cms/created-origins/:id` (`apiCmsCreatedOriginDelete`).
 */
export const apiCmsCreatedOriginDeleteEmulator: ApiResponseEmulatorItem = {
  id: 'cms-created-origin-delete',
  description: 'CMS created origin delete endpoint (DELETE /api/cms/created-origins/:id)',
  emulator: {
    path: /^\/api\/cms\/created-origins\/\d+$/,
    method: ApiMethodItem.delete,
    lag: 150
  },
  responses: {
    default: createCmsSuccess<void>(undefined),
    notFound: createCmsError('notFound', 'Requested CMS created origin was not found.'),
    invalidId: createCmsError('invalidId', 'Invalid record identifier.'),
    systemProtected: createCmsError('delete', 'System created origin records cannot be deleted.'),
    inUse: createCmsError('delete', 'Created origin is referenced by existing records.'),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('delete', 'Failed to delete CMS created origin.')
  }
}
