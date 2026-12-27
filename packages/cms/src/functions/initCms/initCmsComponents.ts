import {
  ComponentStorage,
  type ComponentStorageList
} from '@dxtmisha/functional'

import { cmsComponentList } from '../../media/components/cmsComponentList'

/**
 * Registers default CMS UI components in `ComponentStorage`, followed by optional custom overrides.
 *
 * Регистрирует стандартные UI-компоненты CMS в `ComponentStorage`, а затем необязательные пользовательские переопределения.
 * @param components Optional custom UI components / Необязательные пользовательские UI-компоненты
 */
export function initCmsComponents(components?: ComponentStorageList): void {
  ComponentStorage.addList(cmsComponentList)

  if (components) {
    ComponentStorage.addList(components)
  }
}
