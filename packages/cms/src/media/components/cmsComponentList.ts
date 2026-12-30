import type { ComponentStorageList } from '@dxtmisha/functional'
import { cmsComponentAppearanceList } from './cmsComponentAppearanceList'
import { cmsComponentBasicList } from './cmsComponentBasicList'

/**
 * Master list of components for registration in `ComponentStorage` and resolution via `ComponentStorageOutlet`.
 *
 * Главный список компонентов для регистрации в `ComponentStorage` и отображения через `ComponentStorageOutlet`.
 */
export const cmsComponentList: ComponentStorageList = [
  ...cmsComponentBasicList,
  ...cmsComponentAppearanceList
]
