import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chatDividerEn from './chatDivider.en.mdx'
import chatDividerRu from './chatDivider.ru.mdx'
import chatDividerTypeEn from './type.en.mdx'
import chatDividerTypeRu from './type.ru.mdx'
import chatDividerSlotsEn from './slots.en.mdx'
import chatDividerSlotsRu from './slots.ru.mdx'

/**
 * MDX files for ChatDivider component
 *
 * MDX файлы для компонента ChatDivider
 */
export const wikiMdxChatDivider: StorybookComponentsMdxItem = {
  name: 'ChatDivider',
  descriptions: {
    chatDivider: {
      en: chatDividerEn,
      ru: chatDividerRu
    },
    type: {
      en: chatDividerTypeEn,
      ru: chatDividerTypeRu
    },
    slots: {
      en: chatDividerSlotsEn,
      ru: chatDividerSlotsRu
    }
  }
}
