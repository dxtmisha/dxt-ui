import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type { CmsCreatedOrigin } from '../../../../../../cms/src/types/cmsCreatedOriginTypes'
import {
  CMS_EMULATOR_CREATED_AT,
  CMS_EMULATOR_UPDATED_AT,
  createCmsError,
  createCmsSuccess
} from '../fixtures/cmsEmulatorFixtures'

/** Payload fields accepted when creating a created origin / Поля тела запроса создания источника создания */
interface EmulatedCreatedOriginPayload {
  code?: string
  name?: string
  description?: string | null
  systemStatus?: string
}

/**
 * Emulator for `POST /api/cms/created-origins` (`apiCmsCreatedOriginCreate`).
 *
 * Эмулятор для `POST /api/cms/created-origins` (`apiCmsCreatedOriginCreate`).
 */
export const apiCmsCreatedOriginCreateEmulator: ApiResponseEmulatorItem = {
  id: 'cms-created-origin-create',
  description: 'CMS created origin create endpoint (POST /api/cms/created-origins)',
  emulator: {
    path: `${CmsApiPath.getBasePath()}/created-origins`,
    method: ApiMethodItem.post,
    lag: 200
  },
  responses: {
    default: (request: unknown) => {
      const payload = (request ?? {}) as EmulatedCreatedOriginPayload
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

      return createCmsSuccess<CmsCreatedOrigin>({
        id: 100,
        systemStatus: payload.systemStatus ?? 'active',
        createdAt: CMS_EMULATOR_CREATED_AT,
        updatedAt: CMS_EMULATOR_UPDATED_AT,
        code,
        name,
        description: payload.description ?? null
      })
    },
    validationError: createCmsError('validation', 'Validation failed.', {
      errors: {
        code: ['Code must contain only lowercase letters, numbers, and hyphens'],
        name: ['Name is required']
      }
    }),
    duplicate: createCmsError('create', 'Created origin with this code already exists.'),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('create', 'Failed to create CMS created origin.')
  }
}
