import {
  ApiMethodItem,
  type ApiResponseEmulatorItem,
  type ApiResponseEmulatorList,
  type ApiResponseEmulatorResponses
} from '@dxtmisha/functional-basic'

import type { CmsRole } from '../../../../../../cms/src/types/user/cmsRoleTypes'
import {
  CMS_EMULATOR_UPDATED_AT,
  CMS_PERMISSIONS,
  CMS_ROLES,
  createCmsError,
  createCmsSuccess
} from '../fixtures/cmsEmulatorFixtures'

/** Payload fields accepted when updating a role / Поля тела запроса обновления роли */
interface EmulatedRoleUpdatePayload {
  id?: number | string
  code?: string
  name?: string
  description?: string | null
  systemStatus?: string
  createdOrigin?: string | null
  permissions?: string[]
}

const roleUpdateResponses: ApiResponseEmulatorResponses = {
  default: (request: unknown) => {
    const payload = (request ?? {}) as EmulatedRoleUpdatePayload
    const target = CMS_ROLES.find(item => item.id === Number(payload.id)) ?? CMS_ROLES[1]
    const nextPermissions = payload.permissions ?? target.permissions
    const nextPermissionsData = payload.permissions !== undefined
      ? CMS_PERMISSIONS.filter(item => nextPermissions.includes(item.code))
      : target.permissionsData

    return createCmsSuccess<CmsRole>({
      ...target,
      ...(payload.code !== undefined ? { code: String(payload.code).trim() } : {}),
      ...(payload.name !== undefined ? { name: String(payload.name).trim() } : {}),
      ...(payload.description !== undefined ? { description: payload.description } : {}),
      ...(payload.systemStatus !== undefined ? { systemStatus: payload.systemStatus } : {}),
      ...(payload.createdOrigin !== undefined ? { createdOrigin: payload.createdOrigin } : {}),
      permissions: nextPermissions,
      permissionsData: nextPermissionsData,
      updatedAt: CMS_EMULATOR_UPDATED_AT
    })
  },
  validationError: createCmsError('validation', 'Validation failed.', {
    errors: {
      name: ['Name must not be empty']
    }
  }),
  notFound: createCmsError('notFound', 'Requested CMS role was not found.'),
  invalidId: createCmsError('invalidId', 'Invalid record identifier.'),
  systemProtected: createCmsError('update', 'System role records cannot be modified.'),
  duplicate: createCmsError('update', 'Role with this code already exists.'),
  unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
  forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
  error: createCmsError('update', 'Failed to update CMS role.')
}

/**
 * Emulator for `PUT /api/cms/roles/:id` (`apiCmsRoleUpdate`).
 *
 * Эмулятор для `PUT /api/cms/roles/:id` (`apiCmsRoleUpdate`).
 */
export const apiCmsRoleUpdateEmulator: ApiResponseEmulatorItem = {
  id: 'cms-role-update',
  description: 'CMS role update endpoint (PUT /api/cms/roles/:id)',
  emulator: {
    path: /^\/api\/cms\/roles\/\d+$/,
    method: ApiMethodItem.put,
    lag: 200
  },
  responses: roleUpdateResponses
}

/**
 * Emulator for `PATCH /api/cms/roles/:id` (`apiCmsRoleUpdate`).
 *
 * Эмулятор для `PATCH /api/cms/roles/:id` (`apiCmsRoleUpdate`).
 */
export const apiCmsRolePatchEmulator: ApiResponseEmulatorItem = {
  id: 'cms-role-patch',
  description: 'CMS role patch endpoint (PATCH /api/cms/roles/:id)',
  emulator: {
    path: /^\/api\/cms\/roles\/\d+$/,
    method: ApiMethodItem.patch,
    lag: 200
  },
  responses: roleUpdateResponses
}

/** Both PUT and PATCH role update emulators / Оба эмулятора обновления роли (PUT и PATCH) */
export const apiCmsRoleUpdateEmulators: ApiResponseEmulatorList = [
  apiCmsRoleUpdateEmulator,
  apiCmsRolePatchEmulator
]
