import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import quoteEn from './quote.en.mdx'
import quoteRu from './quote.ru.mdx'
import quoteSlotsEn from './slots.en.mdx'
import quoteSlotsRu from './slots.ru.mdx'

/**
 * MDX files for Quote component
 *
 * MDX файлы для компонента Quote
 */
export const wikiMdxQuote: StorybookComponentsMdxItem = {
  name: 'Quote',
  descriptions: {
    quote: {
      en: quoteEn,
      ru: quoteRu
    },
    slots: {
      en: quoteSlotsEn,
      ru: quoteSlotsRu
    }
  }
}
