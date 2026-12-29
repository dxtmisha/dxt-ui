import type { ConstrBind } from '@dxtmisha/functional'

import type { ChatPropsBasic } from './props'

/**
 * Scoped data exposed to Chat slots.
 *
 * Данные, передаваемые в слоты Chat.
 */
export interface ChatSlotData {
  /** Whether the message thread is empty / Пуста ли лента сообщений */
  isEmpty: boolean
  /** Whether the scroll position is currently at the bottom / Находится ли прокрутка внизу */
  atBottom: boolean
  /** Whether files are currently dragged over the chat / Перетаскиваются ли файлы над чатом */
  dragging: boolean
  /** Number of unread messages while scrolled up / Количество непрочитанных сообщений при прокрутке вверх */
  unreadCount: number
  /** Message ID currently highlighted after jumping from a quote / Идентификатор подсвеченного сообщения */
  highlightedMessageId?: string
  /** Scrolls the thread to the latest message / Прокручивает ленту к последнему сообщению */
  scrollToBottom: (behavior?: ScrollBehavior) => void
  /** Scrolls to and highlights a message by ID / Прокручивает к сообщению по ID и подсвечивает его */
  scrollToMessage: (messageId: string) => void
}

/**
 * Dependency registration type for parent components embedding Chat.
 *
 * Тип регистрации зависимости для родительских компонентов, встраивающих Chat.
 */
export type ChatComponentInclude = {
  /** Chat component configuration / Конфигурация компонента Chat */
  chat?: object
}

/**
 * Props for embedding Chat attributes inside another component.
 *
 * Свойства для встраивания атрибутов Chat в другой компонент.
 */
export type ChatPropsInclude<
  ChatPropsItem extends ChatPropsBasic = ChatPropsBasic
> = {
  /** Bound attributes passed directly to Chat / Атрибуты, передаваемые напрямую в Chat */
  chatAttrs?: ConstrBind<ChatPropsItem>
}
