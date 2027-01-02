import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import footerEn from './footer.en.mdx'
import footerRu from './footer.ru.mdx'
import footerAlignEn from './align.en.mdx'
import footerAlignRu from './align.ru.mdx'
import footerDividerEn from './divider.en.mdx'
import footerDividerRu from './divider.ru.mdx'

/**
 * MDX files for Footer component
 *
 * MDX файлы для компонента Footer
 */
export const wikiMdxFooter: StorybookComponentsMdxItem = {
  name: 'Footer',
  descriptions: {
    footer: {
      en: footerEn,
      ru: footerRu
    },
    align: {
      en: footerAlignEn,
      ru: footerAlignRu
    },
    divider: {
      en: footerDividerEn,
      ru: footerDividerRu
    }
  }
}
