import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import tagEn from './tag.en.mdx'
import tagRu from './tag.ru.mdx'
import tagDotAndIconEn from './dotAndIcon.en.mdx'
import tagDotAndIconRu from './dotAndIcon.ru.mdx'
import tagClosableEn from './closable.en.mdx'
import tagClosableRu from './closable.ru.mdx'
import tagEventCloseEn from './event.close.en.mdx'
import tagEventCloseRu from './event.close.ru.mdx'
import tagSlotEn from './slot.en.mdx'
import tagSlotRu from './slot.ru.mdx'

/**
 * MDX files for Tag component
 *
 * MDX файлы для компонента Tag
 */
export const wikiMdxTag: StorybookComponentsMdxItem = {
  name: 'Tag',
  descriptions: {
    'tag': {
      en: tagEn,
      ru: tagRu
    },
    'dotAndIcon': {
      en: tagDotAndIconEn,
      ru: tagDotAndIconRu
    },
    'closable': {
      en: tagClosableEn,
      ru: tagClosableRu
    },
    'event.close': {
      en: tagEventCloseEn,
      ru: tagEventCloseRu
    },
    'slot': {
      en: tagSlotEn,
      ru: tagSlotRu
    }
  }
}
