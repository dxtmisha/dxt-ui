import type { ChatListItemId, ChatListItemPropsBasic, ChatListItemPropsInclude } from '../ChatListItem'
import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { TextChatEmptyPropsInclude } from '../../types/textTypes'

import type { ChatListData } from './basicTypes'

/** ChatList design token properties / Свойства дизайн-токенов ChatList */
type ChatListPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChatList component / Базовые свойства компонента ChatList */
export type ChatListPropsBasic<
  ChatListItem extends ChatListItemPropsBasic = ChatListItemPropsBasic
> = AriaLabelPropsInclude
  & ChatListItemPropsInclude<ChatListItem>
  & TextChatEmptyPropsInclude
  & {
    /** Conversations / Диалоги */
    list?: readonly ChatListData[]
    /** Identifier of the selected conversation, 'v-model:selected' / Идентификатор выбранного диалога, 'v-model:selected' */
    selected?: ChatListItemId
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChatListProps = ChatListPropsBasic & ChatListPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChatList = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
