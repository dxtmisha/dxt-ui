import { initCmsApiPath } from './initCmsApiPath'
import { initCmsComponents } from './initCmsComponents'
import { initCmsGlobal } from './initCmsGlobal'
import { initCmsIcons } from './initCmsIcons'
import { initCmsRouter } from './initCmsRouter'
import { initCmsTranslate } from './initCmsTranslate'

import type { CmsInitOptions, CmsInitReturn } from '../../types/cmsInitTypes'

/**
 * Master initialization for `@dxtmisha/cms`: registers default UI components, translations,
 * optional API path overrides, process-wide global settings in `GlobalServer`, and initializes
 * or extends the Vue Router with active CMS routes.
 *
 * Мастер-инициализация `@dxtmisha/cms`: регистрирует стандартные UI-компоненты, переводы,
 * необязательные переопределения путей API, глобальные настройки процесса в `GlobalServer`
 * и инициализирует или дополняет Vue Router активными маршрутами CMS.
 * @param options Optional CMS initialization configuration / Необязательная конфигурация инициализации CMS
 * @returns Initialization result object containing the configured `router` / Объект с результатами инициализации, включая настроенный `router`
 */
export function initCms(options: CmsInitOptions = {}): CmsInitReturn {
  initCmsComponents(options.components)
  initCmsIcons(options.icons)
  initCmsTranslate(options.translateFiles, options.translateLocations)
  initCmsApiPath(options.apiBasePath, options.apiPathList)
  initCmsGlobal(options.global)

  const router = initCmsRouter(options.router)

  return {
    router
  }
}
