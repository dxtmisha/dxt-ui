import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import inputLanguageEn from './inputLanguage.en.mdx'
import inputLanguageRu from './inputLanguage.ru.mdx'
import inputLanguageFilterAndLocalizationEn from './filterAndLocalization.en.mdx'
import inputLanguageFilterAndLocalizationRu from './filterAndLocalization.ru.mdx'
import inputLanguageIconShowEn from './iconShow.en.mdx'
import inputLanguageIconShowRu from './iconShow.ru.mdx'

/**
 * MDX files for InputLanguage component
 *
 * MDX файлы для компонента InputLanguage
 */
export const wikiMdxInputLanguage: StorybookComponentsMdxItem = {
  name: 'InputLanguage',
  descriptions: {
    inputLanguage: {
      en: inputLanguageEn,
      ru: inputLanguageRu
    },
    filterAndLocalization: {
      en: inputLanguageFilterAndLocalizationEn,
      ru: inputLanguageFilterAndLocalizationRu
    },
    iconShow: {
      en: inputLanguageIconShowEn,
      ru: inputLanguageIconShowRu
    }
  }
}
