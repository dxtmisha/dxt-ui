import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import notificationItemEn from './notificationItem.en.mdx'
import notificationItemRu from './notificationItem.ru.mdx'
import notificationItemUnreadEn from './unread.en.mdx'
import notificationItemUnreadRu from './unread.ru.mdx'
import notificationItemAutoHideEn from './autoHide.en.mdx'
import notificationItemAutoHideRu from './autoHide.ru.mdx'
import notificationItemEventRemoveEn from './event.remove.en.mdx'
import notificationItemEventRemoveRu from './event.remove.ru.mdx'
import notificationItemSlotsEn from './slots.en.mdx'
import notificationItemSlotsRu from './slots.ru.mdx'

/**
 * MDX files for NotificationItem component
 *
 * MDX файлы для компонента NotificationItem
 */
export const wikiMdxNotificationItem: StorybookComponentsMdxItem = {
  name: 'NotificationItem',
  descriptions: {
    'notificationItem': {
      en: notificationItemEn,
      ru: notificationItemRu
    },
    'unread': {
      en: notificationItemUnreadEn,
      ru: notificationItemUnreadRu
    },
    'autoHide': {
      en: notificationItemAutoHideEn,
      ru: notificationItemAutoHideRu
    },
    'event.remove': {
      en: notificationItemEventRemoveEn,
      ru: notificationItemEventRemoveRu
    },
    'slots': {
      en: notificationItemSlotsEn,
      ru: notificationItemSlotsRu
    }
  }
}
