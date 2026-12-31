import type { Router } from 'vue-router'
import type { ComponentStorageList } from '@dxtmisha/functional'
import type { TranslateDataFile } from '@dxtmisha/functional-basic'

import type { CmsApiPathList } from './cmsApiPathTypes'
import type { CmsIconList } from './cmsIconTypes'

/** GlobalServer keys for `@dxtmisha/cms` configuration / Ключи GlobalServer для конфигурации `@dxtmisha/cms` */
export enum CmsGlobalKey {
  /** Active design system prefix (default: `'d1'`) / Префикс активной дизайн-системы (по умолчанию: `'d1'`) */
  design = 'cms:design',
  /** Base URL path where the CMS UI is mounted (default: `'/'`) / Базовый URL-путь, по которому смонтирован интерфейс CMS (по умолчанию: `'/'`) */
  baseUrl = 'cms:base-url',
  /** Top title text displayed on CMS auth pages (default: `'CMS'`) / Верхний заголовок на страницах авторизации CMS (по умолчанию: `'CMS'`) */
  title = 'cms:title',
  /** Bottom footer text displayed on CMS auth pages / Нижний текст на страницах авторизации CMS */
  footer = 'cms:footer',
  /** Background image URL for the authorization page / Ссылка на фоновую картинку для страницы авторизации */
  authorizationBackground = 'cms:authorization-background',
  /** Whether password reset is available / Доступно ли восстановление пароля */
  passwordReset = 'cms:password-reset',
  /** Whether password reset via email is available / Доступно ли восстановление пароля через email */
  passwordResetEmail = 'cms:password-reset-email',
  /** Whether password reset via SMS is available / Доступно ли восстановление пароля через SMS */
  passwordResetSms = 'cms:password-reset-sms',
  /** Whether the theme switcher is displayed / Отображается ли переключатель темы */
  themeSwitch = 'cms:theme-switch',
  /** Explicit CSS class name for dark theme overriding `${design}-dark` / Явное имя CSS-класса тёмной темы вместо `${design}-dark` */
  themeDarkClass = 'cms:theme-dark-class'
}

/** Authorization background value: static URL string or sync/async resolver function / Значение фона авторизации: статическая строка URL или синхронная/асинхронная функция-резолвер */
export type CmsAuthorizationBackground = string | (() => string | Promise<string>)

/** Global configuration values stored in `GlobalServer` / Глобальные значения конфигурации, сохраняемые в `GlobalServer` */
export interface CmsGlobalOptions {
  /** Active design system prefix (default: `'d1'`) / Префикс активной дизайн-системы (по умолчанию: `'d1'`) */
  [CmsGlobalKey.design]?: string
  /** Base URL path where the CMS UI is mounted (default: `'/'`) / Базовый URL-путь, по которому смонтирован интерфейс CMS (по умолчанию: `'/'`) */
  [CmsGlobalKey.baseUrl]?: string
  /** Top title text displayed on CMS auth pages (default: `'CMS'`) / Верхний заголовок на страницах авторизации CMS (по умолчанию: `'CMS'`) */
  [CmsGlobalKey.title]?: string
  /** Bottom footer text displayed on CMS auth pages / Нижний текст на страницах авторизации CMS */
  [CmsGlobalKey.footer]?: string
  /** Background image URL or sync/async resolver function for the authorization page / Ссылка или синхронная/асинхронная функция-резолвер фоновой картинки для страницы авторизации */
  [CmsGlobalKey.authorizationBackground]?: CmsAuthorizationBackground
  /** Whether password reset is available (default: `true`) / Доступно ли восстановление пароля (по умолчанию: `true`) */
  [CmsGlobalKey.passwordReset]?: boolean
  /** Whether password reset via email is available (default: `true`) / Доступно ли восстановление пароля через email (по умолчанию: `true`) */
  [CmsGlobalKey.passwordResetEmail]?: boolean
  /** Whether password reset via SMS is available (default: `false`) / Доступно ли восстановление пароля через SMS (по умолчанию: `false`) */
  [CmsGlobalKey.passwordResetSms]?: boolean
  /** Whether the theme switcher is displayed (default: `true`) / Отображается ли переключатель темы (по умолчанию: `true`) */
  [CmsGlobalKey.themeSwitch]?: boolean
  /** Explicit CSS class name for dark theme overriding `${design}-dark` / Явное имя CSS-класса тёмной темы вместо `${design}-dark` */
  [CmsGlobalKey.themeDarkClass]?: string
  /** Additional custom global properties / Дополнительные пользовательские глобальные свойства */
  [key: string]: unknown
}

/** Options for master CMS frontend initialization (`initCms`) / Параметры мастер-инициализации фронтенда CMS (`initCms`) */
export interface CmsInitOptions {
  /** Base CMS API path prefix override / Переопределение базового префикса пути CMS API */
  apiBasePath?: string
  /** Endpoint code-to-URL overrides for `CmsApiPath` / Переопределения карты URL конечных точек для `CmsApiPath` */
  apiPathList?: Readonly<CmsApiPathList>
  /** Custom UI components registered after default `cmsComponentList` / Пользовательские UI-компоненты, регистрируемые после `cmsComponentList` */
  components?: ComponentStorageList
  /** Custom logical icon overrides applied to `CmsIcon` / Пользовательские переопределения логических иконок для `CmsIcon` */
  icons?: Readonly<CmsIconList>
  /** Additional lazy translation file loaders registered after default `translateList` / Дополнительные ленивые загрузчики файлов перевода, регистрируемые после `translateList` */
  translateFiles?: TranslateDataFile
  /** Additional synchronous translation dictionaries by location registered after default English dictionary / Дополнительные синхронные словари переводов по локалям, регистрируемые после английского словаря по умолчанию */
  translateLocations?: Record<string, Record<string, string>>
  /** Global process-wide configuration stored in `GlobalServer` / Глобальная конфигурация уровня процесса, сохраняемая в `GlobalServer` */
  global?: CmsGlobalOptions
  /** Optional existing Vue Router instance to register CMS routes into; a new router is created when omitted / Необязательный экземпляр Vue Router для добавления маршрутов CMS; если не передан, создаётся новый */
  router?: Router
}

/** Result returned by master CMS frontend initialization (`initCms`) / Результат мастер-инициализации фронтенда CMS (`initCms`) */
export interface CmsInitReturn {
  /** Initialized or extended Vue Router instance / Инициализированный или дополненный экземпляр Vue Router */
  router: Router
}
