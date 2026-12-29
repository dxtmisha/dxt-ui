import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chatQuoteEn from './chatQuote.en.mdx'
import chatQuoteRu from './chatQuote.ru.mdx'
import chatQuoteInlineEn from './inline.en.mdx'
import chatQuoteInlineRu from './inline.ru.mdx'
import chatQuoteEventRemoveEn from './event.remove.en.mdx'
import chatQuoteEventRemoveRu from './event.remove.ru.mdx'

/**
 * MDX files for ChatQuote component
 *
 * MDX файлы для компонента ChatQuote
 */
export const wikiMdxChatQuote: StorybookComponentsMdxItem = {
  name: 'ChatQuote',
  descriptions: {
    'chatQuote': {
      en: chatQuoteEn,
      ru: chatQuoteRu
    },
    'inline': {
      en: chatQuoteInlineEn,
      ru: chatQuoteInlineRu
    },
    'event.remove': {
      en: chatQuoteEventRemoveEn,
      ru: chatQuoteEventRemoveRu
    }
  }
}
