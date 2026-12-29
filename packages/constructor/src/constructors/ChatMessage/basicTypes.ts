import type { ConstrBind } from '@dxtmisha/functional'

import type { ChatAttachmentItem } from '../ChatComposer'
import type { ChatChoicesProps } from '../ChatChoices'
import type { ChatQuoteItem } from '../ChatQuote'
import type { IconValue } from '../Icon'
import type { ChatMessagePropsBasic } from './props'

/**
 * Descriptor of an action item rendered in the ChatMessage footer bar.
 *
 * Описание элемента действия, отображаемого в панели действий ChatMessage.
 */
export interface ChatMessageActionDescriptor {
  /** Action key / Ключ действия */
  key: 'copy' | 'quote' | 'regenerate' | 'like' | 'dislike' | 'edit' | 'retry'
  /** Icon name / Имя иконки */
  icon: IconValue | undefined
  /** Accessible button label / Доступная подпись кнопки */
  label: string | undefined
  /** Active toggle state for aria-pressed / Активное состояние переключателя для aria-pressed */
  active?: boolean
  /** Click callback / Обработчик клика */
  onClick: () => void
}

/**
 * Semantic author role of a chat message.
 *
 * Семантическая роль автора сообщения в чате.
 */
export type ChatMessageRole = 'user' | 'assistant' | 'operator' | 'system'

/**
 * Horizontal alignment of a chat message.
 *
 * Горизонтальное выравнивание сообщения в чате.
 */
export type ChatMessageAlign = 'incoming' | 'outgoing' | 'center'

/**
 * Visual presentation layout of a chat message.
 *
 * Режим раскладки сообщения в чате.
 */
export type ChatMessageLayout = 'bubbles' | 'feed'

/**
 * Delivery or AI generation lifecycle status of a message.
 *
 * Статус доставки или генерации сообщения.
 */
export type ChatMessageStatus = 'sending'
  | 'sent'
  | 'delivered'
  | 'read'
  | 'thinking'
  | 'streaming'
  | 'error'

/**
 * Feedback rating applied to a message.
 *
 * Оценка сообщения пользователем.
 */
export type ChatMessageFeedback = 'like' | 'dislike' | undefined

/**
 * Placement of the message timestamp.
 *
 * Расположение метки времени сообщения.
 */
export type ChatMessageTimePlacement = 'meta' | 'footer'

/**
 * Declarative message item used by Chat to render a list of ChatMessage components.
 *
 * Декларативное описание сообщения, используемое в Chat для рендера списка ChatMessage.
 */
export interface ChatMessageItem {
  /** Unique message identifier / Уникальный идентификатор сообщения */
  id: string
  /** Semantic author role / Семантическая роль автора */
  role?: ChatMessageRole
  /** Optional explicit alignment override / Необязательное явное выравнивание */
  align?: ChatMessageAlign
  /** Display author name / Отображаемое имя автора */
  authorName?: string
  /** Optional author badge text (e.g., AI, Operator) / Необязательный текст бейджа автора (ИИ, Оператор) */
  authorBadge?: string
  /** Avatar image URL or Avatar props / URL аватара или свойства Avatar */
  avatar?: string | ConstrBind
  /** Message text body / Текст сообщения */
  content?: string
  /** Formatted timestamp string / Форматированная строка времени */
  time?: string
  /** Full timestamp for tooltip/title / Полная дата и время для подсказки */
  timeTitle?: string
  /** Delivery or generation status / Статус доставки или генерации */
  status?: ChatMessageStatus
  /** Quoted references attached to the message / Прикреплённые цитаты */
  quotes?: ChatQuoteItem[]
  /** Files or images attached to the message / Прикреплённые файлы или изображения */
  attachments?: ChatAttachmentItem[]
  /** Structured AI/operator choices block / Блок готовых вариантов ответа от ИИ или оператора */
  choices?: ChatChoicesProps
  /** Current user feedback state / Текущая оценка пользователя */
  feedback?: ChatMessageFeedback
  /** Whether message is grouped with previous message from same author / Сгруппировано ли сообщение с предыдущим */
  grouped?: boolean
  /** Whether message is temporarily highlighted / Подсвечено ли сообщение */
  highlighted?: boolean
  /** Enable copy button / Включить кнопку копирования */
  copyable?: boolean
  /** Enable quote/reply button / Включить кнопку цитирования/ответа */
  quotable?: boolean
  /** Enable regenerate button / Включить кнопку повторной генерации */
  regeneratable?: boolean
  /** Enable feedback like/dislike buttons / Включить кнопки оценки */
  feedbackable?: boolean
  /** Enable edit button / Включить кнопку редактирования */
  editable?: boolean
  /** Enable retry button / Включить кнопку повтора */
  retryable?: boolean
}

/**
 * Scoped data exposed to ChatMessage slots.
 *
 * Данные, передаваемые в слоты ChatMessage.
 */
export interface ChatMessageSlotData {
  /** Message identifier / Идентификатор сообщения */
  id?: string
  /** Semantic role / Роль автора */
  role: ChatMessageRole
  /** Resolved horizontal alignment / Вычисленное выравнивание */
  align: ChatMessageAlign
  /** Message text content / Текст сообщения */
  content?: string
  /** Active status / Текущий статус */
  status?: ChatMessageStatus
  /** Whether text was recently copied / Было ли сообщение только что скопировано */
  copied: boolean
  /** Active feedback / Текущая оценка */
  feedback: ChatMessageFeedback
}

/**
 * Dependency registration type for parent components embedding ChatMessage.
 *
 * Тип регистрации зависимости для родительских компонентов, встраивающих ChatMessage.
 */
export type ChatMessageComponentInclude = {
  /** ChatMessage component configuration / Конфигурация компонента ChatMessage */
  chatMessage?: object
}

/**
 * Props for embedding ChatMessage attributes inside another component.
 *
 * Свойства для встраивания атрибутов ChatMessage в другой компонент.
 */
export type ChatMessagePropsInclude<
  Message extends ChatMessagePropsBasic = ChatMessagePropsBasic
> = {
  /** Bound attributes passed directly to ChatMessage / Атрибуты, передаваемые напрямую в ChatMessage */
  chatMessageAttrs?: ConstrBind<Message>
}
