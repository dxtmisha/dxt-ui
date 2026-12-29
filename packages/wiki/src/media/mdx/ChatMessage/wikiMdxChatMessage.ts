import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chatMessageEn from './chatMessage.en.mdx'
import chatMessageRu from './chatMessage.ru.mdx'
import chatMessageRolesEn from './roles.en.mdx'
import chatMessageRolesRu from './roles.ru.mdx'
import chatMessageEventQuoteEn from './event.quote.en.mdx'
import chatMessageEventQuoteRu from './event.quote.ru.mdx'

/**
 * MDX files for ChatMessage component
 *
 * MDX файлы для компонента ChatMessage
 */
export const wikiMdxChatMessage: StorybookComponentsMdxItem = {
  name: 'ChatMessage',
  descriptions: {
    'chatMessage': {
      en: chatMessageEn,
      ru: chatMessageRu
    },
    'roles': {
      en: chatMessageRolesEn,
      ru: chatMessageRolesRu
    },
    'event.quote': {
      en: chatMessageEventQuoteEn,
      ru: chatMessageEventQuoteRu
    }
  }
}
