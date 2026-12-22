import type { ApiResponseEmulatorList } from '@dxtmisha/functional-basic'

import { apiCmsPermissionCreateEmulator } from './apiCmsPermissionCreateEmulator'
import { apiCmsPermissionDeleteEmulator } from './apiCmsPermissionDeleteEmulator'
import { apiCmsPermissionGetEmulator } from './apiCmsPermissionGetEmulator'
import { apiCmsPermissionListEmulator } from './apiCmsPermissionListEmulator'
import { apiCmsPermissionUpdateEmulators } from './apiCmsPermissionUpdateEmulator'

/** All CMS permission API emulators (`packages/cms-api/src/functions/api/permission`) / Все эмуляторы CMS permission API */
export const permissionEmulators: ApiResponseEmulatorList = [
  apiCmsPermissionListEmulator,
  apiCmsPermissionGetEmulator,
  apiCmsPermissionCreateEmulator,
  ...apiCmsPermissionUpdateEmulators,
  apiCmsPermissionDeleteEmulator
]
