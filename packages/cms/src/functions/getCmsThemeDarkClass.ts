import { GlobalServer, isString } from '@dxtmisha/functional-basic'

import { CMS_GLOBAL_DEFAULTS } from './initCms/initCmsGlobal'

import { CmsGlobalKey } from '../types/cmsInitTypes'

/**
 * Resolves the dark theme CSS class from `GlobalServer`: uses `CmsGlobalKey.themeDarkClass` when set,
 * otherwise builds `${design}-dark` from `CmsGlobalKey.design` (defaulting to `'d1'`).
 *
 * Определяет CSS-класс тёмной темы из `GlobalServer`: использует `CmsGlobalKey.themeDarkClass`, если он задан,
 * иначе формирует `${design}-dark` из `CmsGlobalKey.design` (по умолчанию `'d1'`).
 * @returns Dark theme CSS class name / Имя CSS-класса тёмной темы
 */
export function getCmsThemeDarkClass(): string {
  const rawExplicitClass = GlobalServer.get<unknown>(CmsGlobalKey.themeDarkClass)
  const explicitClass = isString(rawExplicitClass) ? rawExplicitClass.trim() : ''

  if (explicitClass) {
    return explicitClass
  }

  const rawDesign = GlobalServer.get<unknown>(CmsGlobalKey.design)
  const design = (isString(rawDesign) ? rawDesign.trim() : '')
    || CMS_GLOBAL_DEFAULTS[CmsGlobalKey.design]

  return `${design}-dark`
}
