import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import headerAlignEn from './align.en.mdx'
import headerAlignRu from './align.ru.mdx'
import headerEn from './header.en.mdx'
import headerRu from './header.ru.mdx'

/**
 * MDX files for Header component
 *
 * MDX файлы для компонента Header
 */
export const wikiMdxHeader: StorybookComponentsMdxItem = {
  name: 'Header',
  descriptions: {
    header: {
      en: headerEn,
      ru: headerRu
    },
    align: {
      en: headerAlignEn,
      ru: headerAlignRu
    }
  }
}
