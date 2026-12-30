import type { Nitro } from 'nitro/types'
import { isObjectNotArray } from '@dxtmisha/functional-basic'

import { CmsNitroBasePathAbstract } from './abstract/CmsNitroBasePathAbstract'
import {
  CMS_NITRO_HANDLER_ID,
  CMS_NITRO_PLUGIN_ID,
  CMS_NITRO_VITE_PLUGIN_NAME,
  type CmsNitroVitePlugin,
  type CmsNitroVitePluginOptions
} from '../types/cmsNitroTypes'

/**
 * Configures and mounts the CMS Nitro module inside a Vite plugin.
 * Registers `runtimeConfig.cms`, the catch-all CMS handler route, and the runtime CMS plugin during Nitro setup.
 *
 * Класс конфигурации и подключения модуля Nitro для CMS внутри Vite-плагина.
 * Регистрирует `runtimeConfig.cms`, единый catch-all маршрут обработчика и runtime-плагин CMS при настройке Nitro.
 */
export class CmsUiNitroVitePlugin extends CmsNitroBasePathAbstract {
  /** Plugin configuration options / Опции конфигурации плагина */
  protected readonly options: CmsNitroVitePluginOptions

  /**
   * Initializes the CMS Nitro Vite plugin instance.
   *
   * Инициализирует экземпляр Vite-плагина CMS для Nitro.
   * @param options Plugin configuration / Конфигурация плагина
   */
  constructor(options: CmsNitroVitePluginOptions = {}) {
    super(options)
    this.options = options
  }

  /**
   * Builds and returns the Vite plugin descriptor with the integrated Nitro module hook.
   *
   * Создаёт и возвращает объект Vite-плагина со встроенным хуком модуля Nitro.
   * @returns Vite plugin with Nitro module hook / Vite-плагин с хуком модуля Nitro
   */
  init(): CmsNitroVitePlugin {
    return {
      name: CMS_NITRO_VITE_PLUGIN_NAME,
      nitro: {
        setup: (nitro: Nitro): void => {
          this.setup(nitro)
        }
      }
    }
  }

  /**
   * Configures Nitro runtime options and registers the CMS API route handler and runtime plugin.
   *
   * Настраивает runtime-опции Nitro и регистрирует обработчик маршрутов API и runtime-плагин CMS.
   * @param nitro Nitro build instance / Экземпляр Nitro
   * @returns Current plugin instance / Текущий экземпляр плагина
   */
  setup(nitro: Nitro): this {
    return this
      .updateRuntimeConfig(nitro)
      .addHandlers(nitro)
      .addPlugins(nitro)
  }

  /**
   * Registers the CMS catch-all handler entry in Nitro routing options.
   *
   * Регистрирует единый catch-all обработчик CMS в опциях маршрутизации Nitro.
   * @param nitro Nitro build instance / Экземпляр Nitro
   * @returns Current plugin instance / Текущий экземпляр плагина
   */
  protected addHandlers(nitro: Nitro): this {
    const route = `${this.basePath}/**`
    nitro.options.handlers ??= []

    const hasHandler = nitro.options.handlers.some(
      item => item.route === route && item.handler === CMS_NITRO_HANDLER_ID
    )

    if (!hasHandler) {
      nitro.options.handlers.push({
        route,
        handler: CMS_NITRO_HANDLER_ID
      })
    }

    return this
  }

  /**
   * Registers the CMS runtime plugin entry in Nitro plugin options unless `options.plugin` is `false`.
   *
   * Регистрирует runtime-плагин CMS в опциях Nitro, если `options.plugin` не равен `false`.
   * @param nitro Nitro build instance / Экземпляр Nitro
   * @returns Current plugin instance / Текущий экземпляр плагина
   */
  protected addPlugins(nitro: Nitro): this {
    if (this.options.plugin === false) {
      return this
    }

    nitro.options.plugins ??= []
    if (!nitro.options.plugins.includes(CMS_NITRO_PLUGIN_ID)) {
      nitro.options.plugins.push(CMS_NITRO_PLUGIN_ID)
    }

    return this
  }

  /**
   * Merges CMS runtime configuration into `nitro.options.runtimeConfig.cms`.
   *
   * Объединяет runtime-конфигурацию CMS в `nitro.options.runtimeConfig.cms`.
   * @param nitro Nitro build instance / Экземпляр Nitro
   * @returns Current plugin instance / Текущий экземпляр плагина
   */
  protected updateRuntimeConfig(nitro: Nitro): this {
    nitro.options.runtimeConfig ??= {}
    const existingCmsConfig = isObjectNotArray(nitro.options.runtimeConfig.cms)
      ? nitro.options.runtimeConfig.cms
      : {}

    nitro.options.runtimeConfig.cms = {
      ...existingCmsConfig,
      basePath: this.displayBasePath,
      ...(this.options.baseUrl !== undefined && { baseUrl: this.options.baseUrl }),
      ...(this.options.connectionString !== undefined && { connectionString: this.options.connectionString }),
      ...(this.options.csrf !== undefined && { csrf: this.options.csrf })
    }

    return this
  }
}
