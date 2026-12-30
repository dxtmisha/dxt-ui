import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type { CmsPermission } from '../../../../../../cms/src/types/user/cmsPermissionTypes'
import {
  CMS_EMULATOR_CREATED_AT,
  CMS_EMULATOR_UPDATED_AT,
  createCmsError,
  createCmsSuccess
} from '../fixtures/cmsEmulatorFixtures'

/** Payload fields accepted when creating a permission / Поля тела запроса создания права доступа */
interface EmulatedPermissionPayload {
  code?: string
  name?: string
  description?: string | null
  systemStatus?: string
  createdOrigin?: string | null
}

/**
 * Emulator for `POST /api/cms/permissions` (`apiCmsPermissionCreate`).
 *
 * Эмулятор для `POST /api/cms/permissions` (`apiCmsPermissionCreate`).
 */
export const apiCmsPermissionCreateEmulator: ApiResponseEmulatorItem = {
  id: 'cms-permission-create',
  description: 'CMS permission create endpoint (POST /api/cms/permissions)',
  emulator: {
    path: `${CmsApiPath.getBasePath()}/permissions`,
    method: ApiMethodItem.post,
    lag: 200
  },
  responses: {
    default: (request: unknown) => {
      const payload = (request ?? {}) as EmulatedPermissionPayload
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

      return createCmsSuccess<CmsPermission>({
        id: 100,
        systemStatus: payload.systemStatus ?? 'active',
        createdAt: CMS_EMULATOR_CREATED_AT,
        updatedAt: CMS_EMULATOR_UPDATED_AT,
        code,
        name,
        description: payload.description ?? null,
        createdOrigin: payload.createdOrigin ?? 'admin'
      })
    },
    validationError: createCmsError('validation', 'Validation failed.', {
      errors: {
        code: ['Permission code format is invalid'],
        name: ['Name is required']
      }
    }),
    duplicate: createCmsError('create', 'Permission with this code already exists.'),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('create', 'Failed to create CMS permission.')
  }
}
