import type { ChatListItemId, ChatListItemPropsBasic, ChatListItemSlotData } from '../ChatListItem'

/** One conversation of the list / Один диалог списка */
export type ChatListData = ChatListItemPropsBasic & {
  /** Conversation identifier, unique in the list / Идентификатор диалога, уникальный в списке */
  id: ChatListItemId
  /** Whether the row cannot be chosen / Нельзя ли выбрать строку */
  disabled?: boolean
}

/** Data passed to the ChatList row slots / Данные, передаваемые в слоты строк ChatList */
export type ChatListSlotData = ChatListItemSlotData
