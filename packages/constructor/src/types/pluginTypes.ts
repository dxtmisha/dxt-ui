import type { VitePluginBootLoaderOptions } from '@dxtmisha/configuration/vitePluginBootLoader'
import type { Plugin as VitePlugin, Rolldown } from 'vite'

/** Library component item with name and regex / Элемент компонента библиотеки с именем и регулярным выражением */
export type PluginComponentItem = {
  /** Component name / Название компонента */
  name: string
  /** Regular expression for component search / Регулярное выражение для поиска компонента */
  reg: RegExp
}

/** List of library components by key / Список компонентов библиотеки по ключу */
export type PluginComponentList = Record<string, PluginComponentItem>

/** List of library component imports/ Список импортов компонентов библиотеки */
export type PluginComponentImports = PluginComponentItem[]

/** Name matcher: string is a name prefix, RegExp is tested against the name / Сопоставление имени: строка — префикс имени, RegExp — проверка имени */
export type PluginCleanMatch = string | RegExp

/** CSS asset of the bundle with its original and current text / CSS-ассет бандла с исходным и текущим текстом */
export type PluginCleanStyle = {
  /** Bundle asset / Ассет бандла */
  asset: Rolldown.OutputAsset
  /** Original text / Исходный текст */
  source: string
  /** Current text / Текущий текст */
  text: string
}

/** Configuration options for the plugin/ Опции конфигурации для плагина */
export type PluginOptions = {
  /** Whether to include styles / Включать ли стили */
  style?: boolean
  /** Namespace for styles in the SCSS `@use` rule / Пространство имен для стилей в правиле SCSS `@use` */
  styleNamespace?: string
  /** Whether to include the main style file / Включать ли главный файл стилей */
  styleMain?: boolean
  /** Whether to remove unused custom CSS properties after the build (skipped when source maps are enabled) / Удалять ли неиспользуемые пользовательские CSS-свойства после сборки (пропускается, если включены карты исходного кода) */
  styleClean?: boolean
  /** Custom properties that must never be removed: string is a prefix, RegExp is tested against the name / Свойства, которые нельзя удалять: строка — префикс, RegExp — проверка имени */
  styleCleanKeep?: readonly PluginCleanMatch[]
  /** Custom properties that may be removed: string is a prefix, RegExp is tested against the name. If not set, all unused ones are removed / Свойства, которые можно удалять: строка — префикс, RegExp — проверка имени. Если не передано, удаляются все неиспользуемые */
  styleCleanRemove?: readonly PluginCleanMatch[]
  /** Description of the design system for the loading screen / Описание дизайн-системы для экрана загрузки */
  description?: string
  /** Address of the design system image for the loading screen / Адрес картинки дизайн-системы для экрана загрузки */
  image?: string
  /** Loading indicator of the dev server: `false` turns it off, an object sets its text and image / Индикатор загрузки dev-сервера: `false` отключает, объект задаёт текст и картинку */
  bootLoader?: boolean | VitePluginBootLoaderOptions
  /** Whether to include components / Включать ли компоненты */
  component?: boolean
  /** Whether to generate source maps / Генерировать ли карты исходного кода */
  map?: boolean
  /** Additional Vite plugin options/ Дополнительные опции плагина Vite */
  viteOptions?: VitePlugin
}
