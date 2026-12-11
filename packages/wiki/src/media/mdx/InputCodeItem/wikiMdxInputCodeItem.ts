import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import inputCodeItemEn from './inputCodeItem.en.mdx'
import inputCodeItemRu from './inputCodeItem.ru.mdx'
import backspaceEn from './event.backspace.en.mdx'
import backspaceRu from './event.backspace.ru.mdx'
import pasteEn from './event.paste.en.mdx'
import pasteRu from './event.paste.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for InputCodeItem component
 *
 * MDX файлы для компонента InputCodeItem
 */
export const wikiMdxInputCodeItem: StorybookComponentsMdxItem = {
  name: 'InputCodeItem',
  descriptions: {
    'inputCodeItem': {
      en: inputCodeItemEn,
      ru: inputCodeItemRu
    },
    'event.backspace': {
      en: backspaceEn,
      ru: backspaceRu
    },
    'event.paste': {
      en: pasteEn,
      ru: pasteRu
    },
    'expose': {
      en: exposeEn,
      ru: exposeRu
    }
  }
}
