import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chatEn from './chat.en.mdx'
import chatRu from './chat.ru.mdx'
import chatEmptyEn from './empty.en.mdx'
import chatEmptyRu from './empty.ru.mdx'
import chatEventSuggestionSelectEn from './event.suggestionSelect.en.mdx'
import chatEventSuggestionSelectRu from './event.suggestionSelect.ru.mdx'

/**
 * MDX files for Chat component
 *
 * MDX файлы для компонента Chat
 */
export const wikiMdxChat: StorybookComponentsMdxItem = {
  name: 'Chat',
  descriptions: {
    'chat': {
      en: chatEn,
      ru: chatRu
    },
    'empty': {
      en: chatEmptyEn,
      ru: chatEmptyRu
    },
    'event.suggestionSelect': {
      en: chatEventSuggestionSelectEn,
      ru: chatEventSuggestionSelectRu
    }
  }
}
