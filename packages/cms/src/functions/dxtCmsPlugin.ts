import type { App, Plugin } from 'vue'

import { initCms } from './initCms/initCms'

import type { CmsInitOptions } from '../types/cmsInitTypes'

/**
 * Vue plugin for initializing `@dxtmisha/cms`: registers default UI components, icons,
 * translations, API path overrides, and global settings via `initCms`.
 *
 * Vue плагин для инициализации `@dxtmisha/cms`: регистрирует стандартные UI-компоненты, иконки,
 * переводы, переопределения путей API и глобальные настройки через `initCms`.
 *
 * @example
 * ```typescript
 * import { createApp } from 'vue'
 * import { dxtCmsPlugin } from '@dxtmisha/cms'
 *
 * const app = createApp(App)
 * app.use(dxtCmsPlugin, {
 *   apiBasePath: '/api/cms'
 * })
 * ```
 */
export const dxtCmsPlugin: Plugin<[options?: CmsInitOptions]> = {
  /**
   * Plugin installation method.
   *
   * Метод установки плагина.
   * @param _app Vue application instance / Экземпляр приложения Vue
   * @param options Optional CMS initialization configuration / Необязательная конфигурация инициализации CMS
   */
  install(_app: App, options: CmsInitOptions = {}): void {
    initCms(options)
  }
}
