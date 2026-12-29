import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chatChoicesEn from './chatChoices.en.mdx'
import chatChoicesRu from './chatChoices.ru.mdx'
import chatChoicesModesEn from './modes.en.mdx'
import chatChoicesModesRu from './modes.ru.mdx'
import chatChoicesEventSubmitEn from './event.submit.en.mdx'
import chatChoicesEventSubmitRu from './event.submit.ru.mdx'

/**
 * MDX files for ChatChoices component
 *
 * MDX файлы для компонента ChatChoices
 */
export const wikiMdxChatChoices: StorybookComponentsMdxItem = {
  name: 'ChatChoices',
  descriptions: {
    'chatChoices': {
      en: chatChoicesEn,
      ru: chatChoicesRu
    },
    'modes': {
      en: chatChoicesModesEn,
      ru: chatChoicesModesRu
    },
    'event.submit': {
      en: chatChoicesEventSubmitEn,
      ru: chatChoicesEventSubmitRu
    }
  }
}
