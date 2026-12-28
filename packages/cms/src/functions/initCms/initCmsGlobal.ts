import { getObjectNoUndefined, GlobalServer } from '@dxtmisha/functional-basic'

import { CmsGlobalKey, type CmsGlobalOptions } from '../../types/cmsInitTypes'

/** Default global configuration values for `@dxtmisha/cms` / Значения глобальной конфигурации `@dxtmisha/cms` по умолчанию */
export const CMS_GLOBAL_DEFAULTS: Readonly<Record<CmsGlobalKey, boolean>> = {
  [CmsGlobalKey.passwordReset]: true,
  [CmsGlobalKey.passwordResetEmail]: true,
  [CmsGlobalKey.passwordResetSms]: false
}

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
