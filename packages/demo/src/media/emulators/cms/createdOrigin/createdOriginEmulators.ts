import type { ApiResponseEmulatorList } from '@dxtmisha/functional-basic'

import { apiCmsCreatedOriginCreateEmulator } from './apiCmsCreatedOriginCreateEmulator'
import { apiCmsCreatedOriginDeleteEmulator } from './apiCmsCreatedOriginDeleteEmulator'
import { apiCmsCreatedOriginGetEmulator } from './apiCmsCreatedOriginGetEmulator'
import { apiCmsCreatedOriginListEmulator } from './apiCmsCreatedOriginListEmulator'
import { apiCmsCreatedOriginUpdateEmulators } from './apiCmsCreatedOriginUpdateEmulator'

/** All CMS createdOrigin API emulators (`packages/cms-api/src/functions/api/createdOrigin`) / Все эмуляторы CMS createdOrigin API */
export const createdOriginEmulators: ApiResponseEmulatorList = [
  apiCmsCreatedOriginListEmulator,
  apiCmsCreatedOriginGetEmulator,
  apiCmsCreatedOriginCreateEmulator,
  ...apiCmsCreatedOriginUpdateEmulators,
  apiCmsCreatedOriginDeleteEmulator
]
