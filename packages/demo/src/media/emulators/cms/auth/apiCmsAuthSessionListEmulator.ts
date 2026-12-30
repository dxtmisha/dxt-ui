import {
  ApiMethodItem,
  type ApiResponseEmulatorItem
} from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../../../../cms/src/classes/CmsApiPath'
import type { CmsSessionCurrent } from '../../../../../../cms/src/types/user/cmsSessionTypes'
import {
  CMS_ACTIVE_SESSIONS,
  CMS_BASE_SESSION,
  createCmsError,
  createCmsSuccess
} from '../fixtures/cmsEmulatorFixtures'

const LARGE_SESSIONS: CmsSessionCurrent[] = Array.from({ length: 60 }, (_, index) => ({
  ...CMS_BASE_SESSION,
  id: 1000 + index,
  ipAddress: `192.0.2.${(index % 250) + 1}`,
  userAgent: index % 2 === 0
    ? `Mozilla/5.0 (Macintosh; Intel Mac OS X) Chrome/130.0 #${index + 1}`
    : `Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/132.0 #${index + 1}`,
  isCurrent: index === 0
}))

const LONG_CONTENT_SESSION: CmsSessionCurrent = {
  ...CMS_BASE_SESSION,
  id: 201,
  ipAddress: '2001:0db8:85a3:0000:0000:8a2e:0370:7334',
  userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 15_0_0) AppleWebKit/537.36 (KHTML, like Gecko) EnterpriseSecurityAuditClient/99.4.12-beta.1+build.20261201',
  isCurrent: true
}

/**
 * Emulator for `GET /api/cms/auth/sessions` (`apiCmsAuthSessionList`).
 *
 * Эмулятор для `GET /api/cms/auth/sessions` (`apiCmsAuthSessionList`).
 */
export const apiCmsAuthSessionListEmulator: ApiResponseEmulatorItem = {
  id: 'cms-auth-session-list',
  description: 'CMS active sessions list endpoint (GET /api/cms/auth/sessions)',
  emulator: {
    path: `${CmsApiPath.getBasePath()}/auth/sessions`,
    method: ApiMethodItem.get,
    lag: 150
  },
  responses: {
    default: createCmsSuccess<CmsSessionCurrent[]>(CMS_ACTIVE_SESSIONS),
    empty: createCmsSuccess<CmsSessionCurrent[]>([]),
    single: createCmsSuccess<CmsSessionCurrent[]>([CMS_ACTIVE_SESSIONS[0]]),
    large: createCmsSuccess<CmsSessionCurrent[]>(LARGE_SESSIONS),
    longContent: createCmsSuccess<CmsSessionCurrent[]>([LONG_CONTENT_SESSION]),
    unauthorized: createCmsError('unauthorized', 'Authentication is required.'),
    forbidden: createCmsError('forbidden', 'You do not have permission to perform this action.'),
    error: createCmsError('SERVER_ERROR', 'Internal server error')
  }
}
