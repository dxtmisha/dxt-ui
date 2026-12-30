import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import formattedListEn from './formattedList.en.mdx'
import formattedListRu from './formattedList.ru.mdx'

/**
 * MDX files for FormattedList component
 *
 * MDX файлы для компонента FormattedList
 */
export const wikiMdxFormattedList: StorybookComponentsMdxItem = {
  name: 'FormattedList',
  descriptions: {
    formattedList: {
      en: formattedListEn,
      ru: formattedListRu
    }
  }
}
