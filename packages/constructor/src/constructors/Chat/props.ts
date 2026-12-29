import type { BadgePropsBasic, BadgePropsInclude } from '../Badge'
import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { ChatChoiceOption } from '../ChatChoices'
import type { ChatComposerPropsBasic, ChatComposerPropsInclude } from '../ChatComposer'
import type { ChatMessageItem, ChatMessagePropsBasic, ChatMessagePropsInclude } from '../ChatMessage'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { ScrollbarPropsBasic, ScrollbarPropsInclude } from '../Scrollbar'

import type {
  TextChatPropsInclude,
  TextChatScrollBottomPropsInclude,
  TextChatTypingPropsInclude,
  TextDropzonePropsInclude
} from '../../types/textTypes'

/** Chat design token properties / Свойства дизайн-токенов Chat */
type ChatPropsToken = {
  // :type [!] System label / Системная метка
  layout?: 'bubbles' | 'feed'
  compact?: boolean
  bordered?: boolean
  fullHeight?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Chat component / Базовые свойства компонента Chat */
export type ChatPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Badge extends BadgePropsBasic = BadgePropsBasic,
  Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic,
  ChatMessage extends ChatMessagePropsBasic = ChatMessagePropsBasic,
  ChatComposer extends ChatComposerPropsBasic = ChatComposerPropsBasic
> = BadgePropsInclude<Badge>
  & ButtonPropsInclude<Button>
  & ChatComposerPropsInclude<ChatComposer>
  & ChatMessagePropsInclude<ChatMessage>
  & ScrollbarPropsInclude<Scrollbar>
  & TextChatPropsInclude
  & TextChatScrollBottomPropsInclude
  & TextChatTypingPropsInclude
  & TextDropzonePropsInclude
  & {
    // Data
    /** Declarative list of messages rendered in the thread / Декларативный список сообщений в ленте */
    messages?: ChatMessageItem[]
    /** Starter prompt suggestions shown in the empty state / Стартовые подсказки в пустом состоянии */
    suggestions?: ChatChoiceOption[]

    // Empty State
    /** Empty state heading text / Заголовок пустого состояния */
    emptyTitle?: string
    /** Empty state supporting description / Описание пустого состояния */
    emptyDescription?: string

    // Status & Activity
    /** Shows active typing/thinking status bar / Отображает строку статуса набора или размышления */
    typing?: boolean
    /** Custom text shown in the typing status bar / Пользовательский текст в строке статуса набора */
    typingText?: string
    /** Number of unread messages shown on the scroll-to-bottom button / Количество непрочитанных сообщений на кнопке прокрутки вниз */
    unreadCount?: number

    // Behavior
    /** Automatically group consecutive messages from the same author / Автоматически группировать подряд идущие сообщения одного автора */
    autoGroup?: boolean
    /** Automatically scroll to bottom when new messages arrive while at bottom / Автоматически прокручивать вниз при новых сообщениях */
    autoScroll?: boolean
    /** Show scroll-to-bottom button when scrolled away from bottom / Показывать кнопку прокрутки вниз при удалении от нижнего края */
    showScrollBottom?: boolean
    /** Distance in pixels from bottom still considered "at bottom" / Расстояние в пикселях от нижнего края, считающееся «внизу» */
    scrollBottomThreshold?: number
    /** Duration in milliseconds of jump-to-message highlight / Длительность подсветки сообщения после перехода по цитате */
    highlightDuration?: number
    /** Enable full-chat drag-and-drop file overlay / Включить перетаскивание файлов на всё окно чата */
    droppable?: boolean
    /** Automatically render embedded ChatComposer in footer when no footer slot is provided / Автоматически рендерить встроенный ChatComposer в подвале */
    showComposer?: boolean

    // Icons
    /** Icon for the scroll-to-bottom floating button / Иконка плавающей кнопки прокрутки вниз */
    iconScrollBottom?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChatProps = ChatPropsBasic & ChatPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChat: ChatProps = {
  autoGroup: true,
  autoScroll: true,
  droppable: true,
  highlightDuration: 2_000,
  iconScrollBottom: 'arrow_downward',
  scrollBottomThreshold: 64,
  showComposer: false,
  showScrollBottom: true,
  ...{
    // :default [!] System label / Системная метка
    layout: 'bubbles',
    bordered: true
    // :default [!] System label / Системная метка
  }
}
