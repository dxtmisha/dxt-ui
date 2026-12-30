import {
  ApiMethodItem,
  type ApiResponseEmulatorItem,
  type ApiResponseEmulatorList,
  type ApiResponseEmulatorResponses
} from '@dxtmisha/functional-basic'

import type { CmsPermission } from '../../../../../../cms/src/types/user/cmsPermissionTypes'
import {
  CMS_EMULATOR_UPDATED_AT,
  CMS_PERMISSIONS,
  createCmsError,
  createCmsSuccess
} from '../fixtures/cmsEmulatorFixtures'

/** Payload fields accepted when updating a permission / Поля тела запроса обновления права доступа */
interface EmulatedPermissionUpdatePayload {
  id?: number | string
  code?: string
  name?: string
  description?: string | null
  systemStatus?: string
  createdOrigin?: string | null
}

const permissionUpdateResponses: ApiResponseEmulatorResponses = {
  default: (request: unknown) => {
    const payload = (request ?? {}) as EmulatedPermissionUpdatePayload
    const target = CMS_PERMISSIONS.find(item => item.id === Number(payload.id)) ?? CMS_PERMISSIONS[3]

    return createCmsSuccess<CmsPermission>({
      ...target,
      ...(payload.code !== undefined ? { code: String(payload.code).trim() } : {}),
      ...(payload.name !== undefined ? { name: String(payload.name).trim() } : {}),
      ...(payload.description !== undefined ? { description: payload.description } : {}),
      ...(payload.systemStatus !== undefined ? { systemStatus: payload.systemStatus } : {}),
      ...(payload.createdOrigin !== undefined ? { createdOrigin: payload.createdOrigin } : {}),
      updatedAt: CMS_EMULATOR_UPDATED_AT
    })
  },
  validationError: createCmsError('validation', 'Validation failed.', {
    errors: {
      name: ['Name must not be empty']
    }
  }),
  notFound: createCmsError('notFound', 'Requested CMS permissions were not found.'),
  invalidId: createCmsError('invalidId', 'Invalid record identifier.'),
  systemProtected: createCmsError('update', 'System permission records cannot be modified.'),
  duplicate: createCmsError('update', 'Permission with this code already exists.'),
  unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
  forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
  error: createCmsError('update', 'Failed to update CMS permission.')
}

/**
 * Emulator for `PUT /api/cms/permissions/:id` (`apiCmsPermissionUpdate`).
 *
 * Эмулятор для `PUT /api/cms/permissions/:id` (`apiCmsPermissionUpdate`).
 */
export const apiCmsPermissionUpdateEmulator: ApiResponseEmulatorItem = {
  id: 'cms-permission-update',
  description: 'CMS permission update endpoint (PUT /api/cms/permissions/:id)',
  emulator: {
    path: /^\/api\/cms\/permissions\/\d+$/,
    method: ApiMethodItem.put,
    lag: 200
  },
  responses: permissionUpdateResponses
}

/**
 * Emulator for `PATCH /api/cms/permissions/:id` (`apiCmsPermissionUpdate`).
 *
 * Эмулятор для `PATCH /api/cms/permissions/:id` (`apiCmsPermissionUpdate`).
 */
export const apiCmsPermissionPatchEmulator: ApiResponseEmulatorItem = {
  id: 'cms-permission-patch',
  description: 'CMS permission patch endpoint (PATCH /api/cms/permissions/:id)',
  emulator: {
    path: /^\/api\/cms\/permissions\/\d+$/,
    method: ApiMethodItem.patch,
    lag: 200
  },
  responses: permissionUpdateResponses
}

/** Both PUT and PATCH permission update emulators / Оба эмулятора обновления права доступа (PUT и PATCH) */
export const apiCmsPermissionUpdateEmulators: ApiResponseEmulatorList = [
  apiCmsPermissionUpdateEmulator,
  apiCmsPermissionPatchEmulator
]
