import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import formattedPhoneEn from './formattedPhone.en.mdx'
import formattedPhoneRu from './formattedPhone.ru.mdx'

/**
 * MDX files for FormattedPhone component
 *
 * MDX файлы для компонента FormattedPhone
 */
export const wikiMdxFormattedPhone: StorybookComponentsMdxItem = {
  name: 'FormattedPhone',
  descriptions: {
    formattedPhone: {
      en: formattedPhoneEn,
      ru: formattedPhoneRu
    }
  }
}
