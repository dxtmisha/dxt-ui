import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import formattedPercentEn from './formattedPercent.en.mdx'
import formattedPercentRu from './formattedPercent.ru.mdx'

/**
 * MDX files for FormattedPercent component
 *
 * MDX файлы для компонента FormattedPercent
 */
export const wikiMdxFormattedPercent: StorybookComponentsMdxItem = {
  name: 'FormattedPercent',
  descriptions: {
    formattedPercent: {
      en: formattedPercentEn,
      ru: formattedPercentRu
    }
  }
}
