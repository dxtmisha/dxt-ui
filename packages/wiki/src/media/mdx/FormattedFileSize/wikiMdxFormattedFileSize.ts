import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import formattedFileSizeEn from './formattedFileSize.en.mdx'
import formattedFileSizeRu from './formattedFileSize.ru.mdx'

/**
 * MDX files for FormattedFileSize component
 *
 * MDX файлы для компонента FormattedFileSize
 */
export const wikiMdxFormattedFileSize: StorybookComponentsMdxItem = {
  name: 'FormattedFileSize',
  descriptions: {
    formattedFileSize: {
      en: formattedFileSizeEn,
      ru: formattedFileSizeRu
    }
  }
}
