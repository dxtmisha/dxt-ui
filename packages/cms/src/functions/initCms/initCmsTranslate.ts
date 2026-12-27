import {
  Translate,
  TRANSLATE_GLOBAL_PREFIX,
  type TranslateDataFile
} from '@dxtmisha/functional-basic'

import { translateList } from '../../media/translate/translate'
import translateEn from '../../media/translate/translate-en'

/**
 * Initializes CMS translations: registers default lazy dictionaries and the base English dictionary,
 * followed by optional custom file loaders and synchronous dictionaries by location.
 *
 * Инициализирует переводы CMS: регистрирует стандартные ленивые словари и базовый английский словарь,
 * а затем необязательные пользовательские загрузчики файлов и синхронные словари по локалям.
 * @param translateFiles Additional lazy translation file loaders / Дополнительные ленивые загрузчики файлов перевода
 * @param translateLocations Additional synchronous translation dictionaries by location / Дополнительные синхронные словари переводов по локалям
 */
export function initCmsTranslate(
  translateFiles?: TranslateDataFile,
  translateLocations?: Record<string, Record<string, string>>
): void {
  Translate.addSyncByFile(translateList)

  if (translateFiles) {
    Translate.addSyncByFile(translateFiles)
  }

  Translate.addSyncByLocation({
    [TRANSLATE_GLOBAL_PREFIX]: translateEn
  })

  if (translateLocations) {
    Translate.addSyncByLocation(translateLocations)
  }
}
