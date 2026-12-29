import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import inputCountryEn from './inputCountry.en.mdx'
import inputCountryRu from './inputCountry.ru.mdx'
import inputCountryFilterAndPhoneCodeEn from './filterAndPhoneCode.en.mdx'
import inputCountryFilterAndPhoneCodeRu from './filterAndPhoneCode.ru.mdx'
import inputCountryIconShowEn from './iconShow.en.mdx'
import inputCountryIconShowRu from './iconShow.ru.mdx'

/**
 * MDX files for InputCountry component
 *
 * MDX файлы для компонента InputCountry
 */
export const wikiMdxInputCountry: StorybookComponentsMdxItem = {
  name: 'InputCountry',
  descriptions: {
    inputCountry: {
      en: inputCountryEn,
      ru: inputCountryRu
    },
    filterAndPhoneCode: {
      en: inputCountryFilterAndPhoneCodeEn,
      ru: inputCountryFilterAndPhoneCodeRu
    },
    iconShow: {
      en: inputCountryIconShowEn,
      ru: inputCountryIconShowRu
    }
  }
}
