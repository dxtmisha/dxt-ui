import type { ApiResponseEmulatorList } from '@dxtmisha/functional-basic'

import { apiCmsRoleCreateEmulator } from './apiCmsRoleCreateEmulator'
import { apiCmsRoleDeleteEmulator } from './apiCmsRoleDeleteEmulator'
import { apiCmsRoleGetEmulator } from './apiCmsRoleGetEmulator'
import { apiCmsRoleListEmulator } from './apiCmsRoleListEmulator'
import { apiCmsRoleUpdateEmulators } from './apiCmsRoleUpdateEmulator'

/** All CMS role API emulators (`packages/cms-api/src/functions/api/role`) / Все эмуляторы CMS role API */
export const roleEmulators: ApiResponseEmulatorList = [
  apiCmsRoleListEmulator,
  apiCmsRoleGetEmulator,
  apiCmsRoleCreateEmulator,
  ...apiCmsRoleUpdateEmulators,
  apiCmsRoleDeleteEmulator
]
