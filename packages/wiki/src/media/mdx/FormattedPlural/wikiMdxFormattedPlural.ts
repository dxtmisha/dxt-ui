import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import formattedPluralEn from './formattedPlural.en.mdx'
import formattedPluralRu from './formattedPlural.ru.mdx'

/**
 * MDX files for FormattedPlural component
 *
 * MDX файлы для компонента FormattedPlural
 */
export const wikiMdxFormattedPlural: StorybookComponentsMdxItem = {
  name: 'FormattedPlural',
  descriptions: {
    formattedPlural: {
      en: formattedPluralEn,
      ru: formattedPluralRu
    }
  }
}
