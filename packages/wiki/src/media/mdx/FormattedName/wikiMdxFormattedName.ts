import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import formattedNameEn from './formattedName.en.mdx'
import formattedNameRu from './formattedName.ru.mdx'

/**
 * MDX files for FormattedName component
 *
 * MDX файлы для компонента FormattedName
 */
export const wikiMdxFormattedName: StorybookComponentsMdxItem = {
  name: 'FormattedName',
  descriptions: {
    formattedName: {
      en: formattedNameEn,
      ru: formattedNameRu
    }
  }
}
