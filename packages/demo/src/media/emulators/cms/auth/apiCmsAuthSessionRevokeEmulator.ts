import {
  ApiMethodItem,
  type ApiResponseEmulatorItem,
  type ApiResponseEmulatorList,
  type ApiResponseEmulatorResponses
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import { createCmsError, createCmsSuccess } from '../fixtures/cmsEmulatorFixtures'

/** Payload for revoking a single CMS session / Тело запроса для отзыва одной сессии CMS */
interface EmulatedSessionRevokeData {
  revoked: boolean
}

const sessionRevokeResponses: ApiResponseEmulatorResponses = {
  default: createCmsSuccess<EmulatedSessionRevokeData>({ revoked: true }),
  notRevoked: createCmsSuccess<EmulatedSessionRevokeData>({ revoked: false }),
  notFound: createCmsError('notFound', 'Requested CMS session was not found.'),
  forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
  unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
  error: createCmsError('SERVER_ERROR', 'Internal server error')
}

/**
 * Emulator for `POST /api/cms/auth/sessions/revoke` (`apiCmsAuthSessionRevoke`).
 *
 * Эмулятор для `POST /api/cms/auth/sessions/revoke` (`apiCmsAuthSessionRevoke`).
 */
export const apiCmsAuthSessionRevokeEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-session-revoke',
  description: 'CMS revoke session endpoint (POST /api/cms/auth/sessions/revoke)',
  emulator: {
    path: `${CmsApiPath.getBasePath()}/auth/sessions/revoke`,
    method: ApiMethodItem.post,
    lag: 150
  },
  responses: sessionRevokeResponses
}

/**
 * Emulator for `DELETE /api/cms/auth/sessions/:sessionId` (`apiCmsAuthSessionRevoke`).
 *
 * Эмулятор для `DELETE /api/cms/auth/sessions/:sessionId` (`apiCmsAuthSessionRevoke`).
 */
export const apiCmsAuthSessionRevokeDeleteEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-session-revoke-delete',
  description: 'CMS revoke session by id endpoint (DELETE /api/cms/auth/sessions/:sessionId)',
  emulator: {
    path: /^\/api\/cms\/auth\/sessions\/\d+$/,
    method: ApiMethodItem.delete,
    lag: 150
  },
  responses: sessionRevokeResponses
}

/** Both session revoke route emulators / Оба эмулятора маршрутов отзыва сессии */
export const apiCmsAuthSessionRevokeEmulators: ApiResponseEmulatorList = [
  apiCmsAuthSessionRevokeEmulator,
  apiCmsAuthSessionRevokeDeleteEmulator
]
