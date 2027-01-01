import type { ConstrBind } from '@dxtmisha/functional'

import type { AvatarPropsBasic } from '../Avatar'
import type { BadgePropsBasic } from '../Badge'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { EventClickProps } from '../../types/eventClickTypes'
import type {
  TextChatTypingPropsInclude,
  TextUnreadPropsInclude
} from '../../types/textTypes'

import type { ChatListItemId } from './basicTypes'

/** ChatListItem design token properties / Свойства дизайн-токенов ChatListItem */
type ChatListItemPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  selected?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChatListItem component / Базовые свойства компонента ChatListItem */
export type ChatListItemPropsBasic<
  Avatar extends AvatarPropsBasic = AvatarPropsBasic,
  Badge extends BadgePropsBasic = BadgePropsBasic
> = EventClickProps
  & SkeletonPropsInclude
  & TextChatTypingPropsInclude
  & TextUnreadPropsInclude
  & {
    /** Conversation identifier / Идентификатор диалога */
    id?: ChatListItemId
    /** Name of the interlocutor or group / Имя собеседника или группы */
    name?: string
    /** Avatar image URL or Avatar properties / URL аватара или свойства Avatar */
    avatar?: string | ConstrBind<Avatar>
    /** Last message preview / Последнее сообщение */
    message?: string
    /** Formatted time of the last message / Форматированное время последнего сообщения */
    time?: string
    /** Full date and time for the 'title' attribute / Полная дата и время для атрибута 'title' */
    timeTitle?: string
    /** Number of unread messages / Количество непрочитанных сообщений */
    unread?: number
    /** Shows that the interlocutor is typing instead of the message / Показывает набор текста вместо сообщения */
    typing?: boolean
    /** Additional attributes for Avatar / Дополнительные атрибуты Avatar */
    avatarAttrs?: ConstrBind<Avatar>
    /** Additional attributes for Badge / Дополнительные атрибуты Badge */
    badgeAttrs?: ConstrBind<Badge>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChatListItemProps = ChatListItemPropsBasic & ChatListItemPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChatListItem = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
