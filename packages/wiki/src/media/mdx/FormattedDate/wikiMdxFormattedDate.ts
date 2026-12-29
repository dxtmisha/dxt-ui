import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import formattedDateEn from './formattedDate.en.mdx'
import formattedDateRu from './formattedDate.ru.mdx'
import formattedDateRelativeEn from './relative.en.mdx'
import formattedDateRelativeRu from './relative.ru.mdx'

/**
 * MDX files for FormattedDate component
 *
 * MDX файлы для компонента FormattedDate
 */
export const wikiMdxFormattedDate: StorybookComponentsMdxItem = {
  name: 'FormattedDate',
  descriptions: {
    formattedDate: {
      en: formattedDateEn,
      ru: formattedDateRu
    },
    relative: {
      en: formattedDateRelativeEn,
      ru: formattedDateRelativeRu
    }
  }
}
