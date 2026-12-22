import type { ComponentStorageList } from '@dxtmisha/functional'
import { cmsComponentAppearanceList } from './cmsComponentAppearanceList'
import { cmsComponentBasicList } from './cmsComponentBasicList'

/**
 * Master list of components for registration in `ComponentStorage` and resolution via `CmsComponentOutlet`.
 *
 * Главный список компонентов для регистрации в `ComponentStorage` и отображения через `CmsComponentOutlet`.
 */
export const cmsComponentList: ComponentStorageList = [
  ...cmsComponentBasicList,
  ...cmsComponentAppearanceList
]
