import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chatReactionsEn from './chatReactions.en.mdx'
import chatReactionsRu from './chatReactions.ru.mdx'
import chatReactionsAddableEn from './addable.en.mdx'
import chatReactionsAddableRu from './addable.ru.mdx'
import chatReactionsEventSelectEn from './event.select.en.mdx'
import chatReactionsEventSelectRu from './event.select.ru.mdx'
import chatReactionsEventAddEn from './event.add.en.mdx'
import chatReactionsEventAddRu from './event.add.ru.mdx'
import chatReactionsSlotsEn from './slots.en.mdx'
import chatReactionsSlotsRu from './slots.ru.mdx'

/**
 * MDX files for ChatReactions component
 *
 * MDX файлы для компонента ChatReactions
 */
export const wikiMdxChatReactions: StorybookComponentsMdxItem = {
  name: 'ChatReactions',
  descriptions: {
    'chatReactions': {
      en: chatReactionsEn,
      ru: chatReactionsRu
    },
    'addable': {
      en: chatReactionsAddableEn,
      ru: chatReactionsAddableRu
    },
    'event.select': {
      en: chatReactionsEventSelectEn,
      ru: chatReactionsEventSelectRu
    },
    'event.add': {
      en: chatReactionsEventAddEn,
      ru: chatReactionsEventAddRu
    },
    'slots': {
      en: chatReactionsSlotsEn,
      ru: chatReactionsSlotsRu
    }
  }
}
