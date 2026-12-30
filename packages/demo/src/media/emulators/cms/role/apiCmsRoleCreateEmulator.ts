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
  createCmsError,
  createCmsSuccess
} from '../fixtures/cmsEmulatorFixtures'

/** Payload fields accepted when creating a role / Поля тела запроса создания роли */
interface EmulatedRolePayload {
  code?: string
  name?: string
  description?: string | null
  systemStatus?: string
  createdOrigin?: string | null
  permissions?: string[]
}

/**
 * Emulator for `POST /api/cms/roles` (`apiCmsRoleCreate`).
 *
 * Эмулятор для `POST /api/cms/roles` (`apiCmsRoleCreate`).
 */
export const apiCmsRoleCreateEmulator: ApiResponseEmulatorItem = {
  id: 'cms-role-create',
  description: 'CMS role create endpoint (POST /api/cms/roles)',
  emulator: {
    path: `${CmsApiPath.getBasePath()}/roles`,
    method: ApiMethodItem.post,
    lag: 200
  },
  responses: {
    default: (request: unknown) => {
      const payload = (request ?? {}) as EmulatedRolePayload
      const code = String(payload.code ?? '').trim()
      const name = String(payload.name ?? '').trim()

      if (!code || !name) {
        return createCmsError('validation', 'Code and name are required.', {
          errors: {
            ...(!code ? { code: ['Code is required'] } : {}),
            ...(!name ? { name: ['Name is required'] } : {})
          }
        })
      }

      const permissionCodes = payload.permissions ?? []
      const permissionsData = CMS_PERMISSIONS.filter(item => permissionCodes.includes(item.code))

      return createCmsSuccess<CmsRole>({
        id: 100,
        systemStatus: payload.systemStatus ?? 'active',
        createdAt: CMS_EMULATOR_CREATED_AT,
        updatedAt: CMS_EMULATOR_UPDATED_AT,
        code,
        name,
        description: payload.description ?? null,
        createdOrigin: payload.createdOrigin ?? 'admin',
        permissions: permissionCodes,
        permissionsData
      })
    },
    validationError: createCmsError('validation', 'Validation failed.', {
      errors: {
        code: ['Role code format is invalid'],
        name: ['Name is required']
      }
    }),
    duplicate: createCmsError('create', 'Role with this code already exists.'),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('create', 'Failed to create CMS role.')
  }
}
