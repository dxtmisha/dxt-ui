import type { ComponentStorageList } from '@dxtmisha/functional'
import type { TranslateDataFile } from '@dxtmisha/functional-basic'

import type { CmsApiPathList } from './cmsApiPathTypes'

/** GlobalServer keys for `@dxtmisha/cms` configuration / Ключи GlobalServer для конфигурации `@dxtmisha/cms` */
export enum CmsGlobalKey {
  /** Whether password reset is available / Доступно ли восстановление пароля */
  passwordReset = 'cmsPasswordReset',
  /** Whether password reset via email is available / Доступно ли восстановление пароля через email */
  passwordResetEmail = 'cmsPasswordResetEmail',
  /** Whether password reset via SMS is available / Доступно ли восстановление пароля через SMS */
  passwordResetSms = 'cmsPasswordResetSms'
}

/** Global configuration values stored in `GlobalServer` / Глобальные значения конфигурации, сохраняемые в `GlobalServer` */
export interface CmsGlobalOptions {
  /** Whether password reset is available (default: `true`) / Доступно ли восстановление пароля (по умолчанию: `true`) */
  [CmsGlobalKey.passwordReset]?: boolean
  /** Whether password reset via email is available (default: `true`) / Доступно ли восстановление пароля через email (по умолчанию: `true`) */
  [CmsGlobalKey.passwordResetEmail]?: boolean
  /** Whether password reset via SMS is available (default: `false`) / Доступно ли восстановление пароля через SMS (по умолчанию: `false`) */
  [CmsGlobalKey.passwordResetSms]?: boolean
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
  /** Additional lazy translation file loaders registered after default `translateList` / Дополнительные ленивые загрузчики файлов перевода, регистрируемые после `translateList` */
  translateFiles?: TranslateDataFile
  /** Additional synchronous translation dictionaries by location registered after default English dictionary / Дополнительные синхронные словари переводов по локалям, регистрируемые после английского словаря по умолчанию */
  translateLocations?: Record<string, Record<string, string>>
  /** Global process-wide configuration stored in `GlobalServer` / Глобальная конфигурация уровня процесса, сохраняемая в `GlobalServer` */
  global?: CmsGlobalOptions
}
