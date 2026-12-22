import {
  ApiMethodItem,
  type ApiResponseEmulatorItem,
  type ApiResponseEmulatorList,
  type ApiResponseEmulatorResponses
} from '@dxtmisha/functional-basic'

import type { CmsCreatedOrigin } from '../../../../../../cms/src/types/cmsCreatedOriginTypes'
import {
  CMS_CREATED_ORIGINS,
  CMS_EMULATOR_UPDATED_AT,
  createCmsError,
  createCmsSuccess
} from '../fixtures/cmsEmulatorFixtures'

/** Payload fields accepted when updating a created origin / Поля тела запроса обновления источника создания */
interface EmulatedCreatedOriginUpdatePayload {
  id?: number | string
  code?: string
  name?: string
  description?: string | null
  systemStatus?: string
}

const createdOriginUpdateResponses: ApiResponseEmulatorResponses = {
  default: (request: unknown) => {
    const payload = (request ?? {}) as EmulatedCreatedOriginUpdatePayload
    const target = CMS_CREATED_ORIGINS.find(item => item.id === Number(payload.id)) ?? CMS_CREATED_ORIGINS[1]

    return createCmsSuccess<CmsCreatedOrigin>({
      ...target,
      ...(payload.code !== undefined ? { code: String(payload.code).trim() } : {}),
      ...(payload.name !== undefined ? { name: String(payload.name).trim() } : {}),
      ...(payload.description !== undefined ? { description: payload.description } : {}),
      ...(payload.systemStatus !== undefined ? { systemStatus: payload.systemStatus } : {}),
      updatedAt: CMS_EMULATOR_UPDATED_AT
    })
  },
  validationError: createCmsError('validation', 'Validation failed.', {
    errors: {
      name: ['Name must not be empty']
    }
  }),
  notFound: createCmsError('notFound', 'Requested CMS created origin was not found.'),
  invalidId: createCmsError('invalidId', 'Invalid record identifier.'),
  systemProtected: createCmsError('update', 'System created origin records cannot be modified.'),
  duplicate: createCmsError('update', 'Created origin with this code already exists.'),
  unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
  forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
  error: createCmsError('update', 'Failed to update CMS created origin.')
}

/**
 * Emulator for `PUT /api/cms/created-origins/:id` (`apiCmsCreatedOriginUpdate`).
 *
 * Эмулятор для `PUT /api/cms/created-origins/:id` (`apiCmsCreatedOriginUpdate`).
 */
export const apiCmsCreatedOriginUpdateEmulator: ApiResponseEmulatorItem = {
  id: 'cms-created-origin-update',
  description: 'CMS created origin update endpoint (PUT /api/cms/created-origins/:id)',
  emulator: {
    path: /^\/api\/cms\/created-origins\/\d+$/,
    method: ApiMethodItem.put,
    lag: 200
  },
  responses: createdOriginUpdateResponses
}

/**
 * Emulator for `PATCH /api/cms/created-origins/:id` (`apiCmsCreatedOriginUpdate`).
 *
 * Эмулятор для `PATCH /api/cms/created-origins/:id` (`apiCmsCreatedOriginUpdate`).
 */
export const apiCmsCreatedOriginPatchEmulator: ApiResponseEmulatorItem = {
  id: 'cms-created-origin-patch',
  description: 'CMS created origin patch endpoint (PATCH /api/cms/created-origins/:id)',
  emulator: {
    path: /^\/api\/cms\/created-origins\/\d+$/,
    method: ApiMethodItem.patch,
    lag: 200
  },
  responses: createdOriginUpdateResponses
}

/** Both PUT and PATCH created origin update emulators / Оба эмулятора обновления источника создания (PUT и PATCH) */
export const apiCmsCreatedOriginUpdateEmulators: ApiResponseEmulatorList = [
  apiCmsCreatedOriginUpdateEmulator,
  apiCmsCreatedOriginPatchEmulator
]
