import type { ApiResponseEmulatorList } from '@dxtmisha/functional-basic'

import { authEmulators } from './auth/authEmulators'
import { createdOriginEmulators } from './createdOrigin/createdOriginEmulators'
import { permissionEmulators } from './permission/permissionEmulators'
import { roleEmulators } from './role/roleEmulators'

/** All CMS API emulators mirroring `packages/cms-api/src/functions/api` / Все эмуляторы CMS API, зеркалирующие `packages/cms-api/src/functions/api` */
export const cmsEmulators: ApiResponseEmulatorList = [
  ...authEmulators,
  ...createdOriginEmulators,
  ...permissionEmulators,
  ...roleEmulators
]
