import type { ConstrBind } from '@dxtmisha/functional'

import type { ChatListItemPropsBasic } from './props'

/** Conversation identifier / Идентификатор диалога */
export type ChatListItemId = string | number

/** Data passed to the ChatListItem slots / Данные, передаваемые в слоты ChatListItem */
export type ChatListItemSlotData = {
  /** Conversation identifier / Идентификатор диалога */
  id?: ChatListItemId
  /** Name of the interlocutor or group / Имя собеседника или группы */
  name?: string
  /** Last message preview / Последнее сообщение */
  message?: string
  /** Time of the last message / Время последнего сообщения */
  time?: string
  /** Number of unread messages / Количество непрочитанных сообщений */
  unread: number
  /** Whether the conversation is selected / Выбран ли диалог */
  selected: boolean
}

/** Component map for including the ChatListItem component / Карта компонентов для подключения ChatListItem */
export type ChatListItemComponentInclude = {
  /** ChatListItem component configuration / Конфигурация компонента ChatListItem */
  chatListItem?: object
}

/** Props used to embed ChatListItem rows / Свойства для встраивания строк ChatListItem */
export type ChatListItemPropsInclude<
  Item extends ChatListItemPropsBasic = ChatListItemPropsBasic
> = {
  /** Shared attributes for every row / Общие атрибуты каждой строки */
  itemAttrs?: ConstrBind<Item>
}
