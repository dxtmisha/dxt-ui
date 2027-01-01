import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import notificationListEn from './notificationList.en.mdx'
import notificationListRu from './notificationList.ru.mdx'
import notificationListHeaderHideEn from './headerHide.en.mdx'
import notificationListHeaderHideRu from './headerHide.ru.mdx'
import notificationListAutoHideEn from './autoHide.en.mdx'
import notificationListAutoHideRu from './autoHide.ru.mdx'
import notificationListEventSelectEn from './event.select.en.mdx'
import notificationListEventSelectRu from './event.select.ru.mdx'
import notificationListEventRemoveEn from './event.remove.en.mdx'
import notificationListEventRemoveRu from './event.remove.ru.mdx'
import notificationListEventReadAllEn from './event.readAll.en.mdx'
import notificationListEventReadAllRu from './event.readAll.ru.mdx'
import notificationListSlotsEn from './slots.en.mdx'
import notificationListSlotsRu from './slots.ru.mdx'

/**
 * MDX files for NotificationList component
 *
 * MDX файлы для компонента NotificationList
 */
export const wikiMdxNotificationList: StorybookComponentsMdxItem = {
  name: 'NotificationList',
  descriptions: {
    'notificationList': {
      en: notificationListEn,
      ru: notificationListRu
    },
    'headerHide': {
      en: notificationListHeaderHideEn,
      ru: notificationListHeaderHideRu
    },
    'autoHide': {
      en: notificationListAutoHideEn,
      ru: notificationListAutoHideRu
    },
    'event.select': {
      en: notificationListEventSelectEn,
      ru: notificationListEventSelectRu
    },
    'event.remove': {
      en: notificationListEventRemoveEn,
      ru: notificationListEventRemoveRu
    },
    'event.readAll': {
      en: notificationListEventReadAllEn,
      ru: notificationListEventReadAllRu
    },
    'slots': {
      en: notificationListSlotsEn,
      ru: notificationListSlotsRu
    }
  }
}
