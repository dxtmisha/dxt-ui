import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chatListItemEn from './chatListItem.en.mdx'
import chatListItemRu from './chatListItem.ru.mdx'
import chatListItemUnreadEn from './unread.en.mdx'
import chatListItemUnreadRu from './unread.ru.mdx'
import chatListItemSlotsEn from './slots.en.mdx'
import chatListItemSlotsRu from './slots.ru.mdx'

/**
 * MDX files for ChatListItem component
 *
 * MDX файлы для компонента ChatListItem
 */
export const wikiMdxChatListItem: StorybookComponentsMdxItem = {
  name: 'ChatListItem',
  descriptions: {
    chatListItem: {
      en: chatListItemEn,
      ru: chatListItemRu
    },
    unread: {
      en: chatListItemUnreadEn,
      ru: chatListItemUnreadRu
    },
    slots: {
      en: chatListItemSlotsEn,
      ru: chatListItemSlotsRu
    }
  }
}
