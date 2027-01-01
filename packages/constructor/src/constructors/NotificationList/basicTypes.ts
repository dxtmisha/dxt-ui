import type {
  NotificationItemId,
  NotificationItemPropsBasic,
  NotificationItemSlotData
} from '../NotificationItem'

/** One notification of the list / Одно уведомление списка */
export type NotificationListData = NotificationItemPropsBasic & {
  /** Notification identifier, unique in the list / Идентификатор уведомления, уникальный в списке */
  id: NotificationItemId
  /** Whether the notification is not read yet / Не прочитано ли уведомление */
  unread?: boolean
  /** Whether the notification cannot be chosen / Нельзя ли выбрать уведомление */
  disabled?: boolean
}

/** Data passed to the NotificationList row slots / Данные, передаваемые в слоты строк NotificationList */
export type NotificationListSlotData = NotificationItemSlotData
