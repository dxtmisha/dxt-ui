import type { App, Plugin } from 'vue'
import type { RouteRecordRaw, Router, RouterOptions } from 'vue-router'
import type { FunctionalPluginOptions } from '@dxtmisha/functional'

/**
 * Configuration for basic Nitro initializations/
 * Конфигурация для базовых инициализаций Nitro
 */
export type NitroAppBasicConfig = {
  /** Api cache configuration / Конфигурация кэша API */
  api?: {
    /** Storage key prefix / Префикс ключа хранилища */
    cacheStorageKey?: string
    /** Cache cleanup threshold / Порог очистки кэша */
    cacheStepAgeClearOld?: number
  }
}

/**
 * Interface for the partial router options /
 * Интерфейс для частичных опций маршрутизатора
 */
export type NitroAppRouterOptions = Partial<RouterOptions>

/**
 * Vue plugin entry with explicit options for `uiCreateApp` /
 * Элемент плагина Vue с явными опциями для `uiCreateApp`
 */
export interface NitroAppPluginConfig {
  /** Vue plugin instance / Экземпляр плагина Vue */
  plugin: Plugin
  /** Optional configuration passed as the second argument to `app.use(plugin, options)` / Необязательная конфигурация, передаваемая вторым аргументом в `app.use(plugin, options)` */
  options?: unknown
}

/**
 * Vue plugin entry for `uiCreateApp`: either a plugin directly or a `{ plugin, options }` object /
 * Элемент списка плагинов Vue для `uiCreateApp`: сам плагин либо объект `{ plugin, options }`
 */
export type NitroAppPluginItem = Plugin | NitroAppPluginConfig

/**
 * Interface for Nitro application initialization options/
 * Интерфейс для опций инициализации приложения Nitro
 */
export interface NitroAppOptions extends FunctionalPluginOptions {
  /** Router configuration / Конфигурация маршрутизатора */
  appRouter?: {
    /** List of route records / Список записей маршрутов */
    routes: RouteRecordRaw[]
    /** Router creation options / Опции создания маршрутизатора */
    options?: NitroAppRouterOptions
    /** Base path for the router / Базовый путь для маршрутизатора */
    base?: string
  }
  /** Additional Vue plugins to register via `app.use(...)` / Дополнительные плагины Vue для регистрации через `app.use(...)` */
  plugins?: readonly NitroAppPluginItem[]
  /** Body selector for teleporting / Селектор тела для телепортации */
  teleportBody?: string
  /** Optional callback invoked after app, router, plugins, and context setup / Необязательный коллбэк, вызываемый после инициализации приложения, роутера, плагинов и контекста */
  init?: (app: App<Element>, router: Router | undefined) => void
}

/**
 * Key used to store the server-side storage object in the Vue app context/
 * Ключ, используемый для хранения объекта серверного хранилища в
 * контексте приложения Vue
 */
export const NITRO_APP_STORAGE = '__ui_server_storage'

/**
 * Key used to store the server-side cookie object in the Vue app context/
 * Ключ, используемый для хранения объекта cookie в контексте приложения Vue
 */
export const NITRO_APP_COOKIE = '__ui_server_cookie'

/**
 * Key used to store the server-side headers object in the Vue app context/
 * Ключ, используемый для хранения объекта заголовков в контексте приложения Vue
 */
export const NITRO_API_HEADERS = '__ui_server_headers'
