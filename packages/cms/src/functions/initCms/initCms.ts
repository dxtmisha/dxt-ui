import { initCmsApiPath } from './initCmsApiPath'
import { initCmsComponents } from './initCmsComponents'
import { initCmsGlobal } from './initCmsGlobal'
import { initCmsIcons } from './initCmsIcons'
import { initCmsTranslate } from './initCmsTranslate'

import type { CmsInitOptions } from '../../types/cmsInitTypes'

/**
 * Master initialization for `@dxtmisha/cms`: registers default UI components, translations,
 * optional API path overrides, and process-wide global settings in `GlobalServer`.
 *
 * Мастер-инициализация `@dxtmisha/cms`: регистрирует стандартные UI-компоненты, переводы,
 * необязательные переопределения путей API и глобальные настройки процесса в `GlobalServer`.
 * @param options Optional CMS initialization configuration / Необязательная конфигурация инициализации CMS
 */
export function initCms(options: CmsInitOptions = {}): void {
  initCmsComponents(options.components)
  initCmsIcons(options.icons)
  initCmsTranslate(options.translateFiles, options.translateLocations)
  initCmsApiPath(options.apiBasePath, options.apiPathList)
  initCmsGlobal(options.global)
}
