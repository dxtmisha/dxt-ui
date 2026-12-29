import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chatComposerEn from './chatComposer.en.mdx'
import chatComposerRu from './chatComposer.ru.mdx'
import chatComposerContextEn from './context.en.mdx'
import chatComposerContextRu from './context.ru.mdx'
import chatComposerEventSubmitEn from './event.submit.en.mdx'
import chatComposerEventSubmitRu from './event.submit.ru.mdx'

/**
 * MDX files for ChatComposer component
 *
 * MDX файлы для компонента ChatComposer
 */
export const wikiMdxChatComposer: StorybookComponentsMdxItem = {
  name: 'ChatComposer',
  descriptions: {
    'chatComposer': {
      en: chatComposerEn,
      ru: chatComposerRu
    },
    'context': {
      en: chatComposerContextEn,
      ru: chatComposerContextRu
    },
    'event.submit': {
      en: chatComposerEventSubmitEn,
      ru: chatComposerEventSubmitRu
    }
  }
}
