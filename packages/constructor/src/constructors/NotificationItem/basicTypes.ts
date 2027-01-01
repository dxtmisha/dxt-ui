import type { ConstrBind } from '@dxtmisha/functional'

import type { NotificationItemPropsBasic } from './props'

/** Notification identifier / Идентификатор уведомления */
export type NotificationItemId = string | number

/** Data passed to the NotificationItem slots / Данные, передаваемые в слоты NotificationItem */
export type NotificationItemSlotData = {
  /** Notification identifier / Идентификатор уведомления */
  id?: NotificationItemId
  /** Headline / Заголовок */
  headline?: string
  /** Text of the notification / Текст уведомления */
  description?: string
  /** Formatted time / Форматированное время */
  time?: string
}

/** Component map for including the NotificationItem component / Карта компонентов для подключения NotificationItem */
export type NotificationItemComponentInclude = {
  /** NotificationItem component configuration / Конфигурация компонента NotificationItem */
  notificationItem?: object
}

/** Props used to embed NotificationItem rows / Свойства для встраивания уведомлений */
export type NotificationItemPropsInclude<
  Item extends NotificationItemPropsBasic = NotificationItemPropsBasic
> = {
  /** Shared attributes for every notification / Общие атрибуты каждого уведомления */
  itemAttrs?: ConstrBind<Item>
}
