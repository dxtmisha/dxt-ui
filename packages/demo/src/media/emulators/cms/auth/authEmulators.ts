import type { ApiResponseEmulatorList } from '@dxtmisha/functional-basic'

import { apiCmsAuthLoginEmulator } from './apiCmsAuthLoginEmulator'
import { apiCmsAuthLogoutAllEmulator } from './apiCmsAuthLogoutAllEmulator'
import { apiCmsAuthLogoutEmulator } from './apiCmsAuthLogoutEmulator'
import { apiCmsAuthMeEmulator } from './apiCmsAuthMeEmulator'
import { apiCmsAuthPasswordResetConfirmEmulator } from './apiCmsAuthPasswordResetConfirmEmulator'
import { apiCmsAuthPasswordResetRequestEmulator } from './apiCmsAuthPasswordResetRequestEmulator'
import { apiCmsAuthPasswordResetVerifyEmulator } from './apiCmsAuthPasswordResetVerifyEmulator'
import { apiCmsAuthSessionListEmulator } from './apiCmsAuthSessionListEmulator'
import { apiCmsAuthSessionRevokeEmulators } from './apiCmsAuthSessionRevokeEmulator'

/** All CMS auth API emulators (`packages/cms-api/src/functions/api/auth`) / Все эмуляторы CMS auth API */
export const authEmulators: ApiResponseEmulatorList = [
  apiCmsAuthLoginEmulator,
  apiCmsAuthLogoutEmulator,
  apiCmsAuthLogoutAllEmulator,
  apiCmsAuthMeEmulator,
  apiCmsAuthPasswordResetRequestEmulator,
  apiCmsAuthPasswordResetVerifyEmulator,
  apiCmsAuthPasswordResetConfirmEmulator,
  apiCmsAuthSessionListEmulator,
  ...apiCmsAuthSessionRevokeEmulators
]
