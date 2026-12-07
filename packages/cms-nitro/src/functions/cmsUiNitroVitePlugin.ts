import { CmsUiNitroVitePlugin } from '../classes/CmsUiNitroVitePlugin'
import type {
  CmsNitroVitePlugin,
  CmsNitroVitePluginOptions
} from '../types/cmsNitroTypes'

/**
 * Creates a Vite plugin with an integrated Nitro module that mounts the CMS H3 router
 * via a single catch-all Nitro handler entry and `runtimeConfig.cms`.
 *
 * Создаёт Vite-плагин со встроенным модулем Nitro, монтирующий H3-роутер CMS
 * через единую точку входа обработчика Nitro и `runtimeConfig.cms`.
 * @param options Plugin configuration / Конфигурация плагина
 * @returns Vite plugin with Nitro module hook / Vite-плагин с хуком модуля Nitro
 */
export function cmsUiNitroVitePlugin(
  options: CmsNitroVitePluginOptions = {}
): CmsNitroVitePlugin {
  return new CmsUiNitroVitePlugin(options).init()
}
