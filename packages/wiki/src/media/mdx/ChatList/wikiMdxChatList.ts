import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chatListEn from './chatList.en.mdx'
import chatListRu from './chatList.ru.mdx'
import chatListSelectedEn from './selected.en.mdx'
import chatListSelectedRu from './selected.ru.mdx'
import chatListEventSelectEn from './event.select.en.mdx'
import chatListEventSelectRu from './event.select.ru.mdx'
import chatListSlotsEn from './slots.en.mdx'
import chatListSlotsRu from './slots.ru.mdx'

/**
 * MDX files for ChatList component
 *
 * MDX файлы для компонента ChatList
 */
export const wikiMdxChatList: StorybookComponentsMdxItem = {
  name: 'ChatList',
  descriptions: {
    'chatList': {
      en: chatListEn,
      ru: chatListRu
    },
    'selected': {
      en: chatListSelectedEn,
      ru: chatListSelectedRu
    },
    'event.select': {
      en: chatListEventSelectEn,
      ru: chatListEventSelectRu
    },
    'slots': {
      en: chatListSlotsEn,
      ru: chatListSlotsRu
    }
  }
}
