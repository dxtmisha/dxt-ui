import { getObjectNoUndefined, GlobalServer } from '@dxtmisha/functional-basic'

import { getCmsAuthorizationBackground } from '../getCmsAuthorizationBackground'

import {
  CmsGlobalKey,
  type CmsAuthorizationBackground,
  type CmsGlobalOptions
} from '../../types/cmsInitTypes'

/** Default design system prefix for `@dxtmisha/cms` / Префикс дизайн-системы `@dxtmisha/cms` по умолчанию */
export const CMS_DEFAULT_DESIGN = 'd1'

/** Default base URL where the CMS UI is mounted / Базовый URL интерфейса CMS по умолчанию */
export const CMS_DEFAULT_BASE_URL = '/'

/** Default top title text for CMS pages / Верхний заголовок страниц CMS по умолчанию */
export const CMS_DEFAULT_TITLE = 'CMS'

/** Default footer text (copyright, year, author, version) / Нижний текст по умолчанию (копирайт, год, автор, версия) */
export const CMS_DEFAULT_FOOTER = '© 2007 dxtmisha · v0.0.0'

/** Default background resolver for the authorization page / Резолвер фоновой картинки страницы авторизации по умолчанию */
export const CMS_DEFAULT_AUTHORIZATION_BACKGROUND: CmsAuthorizationBackground = getCmsAuthorizationBackground

/** Default global configuration values for `@dxtmisha/cms` / Значения глобальной конфигурации `@dxtmisha/cms` по умолчанию */
export const CMS_GLOBAL_DEFAULTS = {
  [CmsGlobalKey.design]: CMS_DEFAULT_DESIGN,
  [CmsGlobalKey.baseUrl]: CMS_DEFAULT_BASE_URL,
  [CmsGlobalKey.title]: CMS_DEFAULT_TITLE,
  [CmsGlobalKey.footer]: CMS_DEFAULT_FOOTER,
  [CmsGlobalKey.authorizationBackground]: CMS_DEFAULT_AUTHORIZATION_BACKGROUND,
  [CmsGlobalKey.passwordReset]: true,
  [CmsGlobalKey.passwordResetEmail]: true,
  [CmsGlobalKey.passwordResetSms]: false,
  [CmsGlobalKey.themeSwitch]: true
} as const

/**
 * Initializes process-wide CMS global values in `GlobalServer`.
 * Passed values take priority; missing or `undefined` properties fall back to `CMS_GLOBAL_DEFAULTS`.
 *
 * Инициализирует глобальные значения CMS уровня процесса в `GlobalServer`.
 * Переданные значения имеют приоритет; отсутствующие или `undefined` свойства заполняются из `CMS_GLOBAL_DEFAULTS`.
 * @param options Custom global configuration values / Пользовательские значения глобальной конфигурации
 */
export function initCmsGlobal(options: CmsGlobalOptions = {}): void {
  GlobalServer.add({
    ...CMS_GLOBAL_DEFAULTS,
    ...getObjectNoUndefined(options)
  })
}
