import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { ChatAttachmentItem } from '../ChatComposer'
import type {
  ChatChoiceOption,
  ChatChoicesComponentInclude,
  ChatChoicesValue
} from '../ChatChoices'
import type { ChatQuoteComponentInclude, ChatQuoteItem } from '../ChatQuote'
import type { IconComponentInclude } from '../Icon'
import type { InputFileItemComponentInclude } from '../InputFileItem'

import type {
  ChatMessageFeedback,
  ChatMessageSlotData
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChatMessageComponents = ButtonComponentInclude
  & ChatChoicesComponentInclude
  & ChatQuoteComponentInclude
  & IconComponentInclude
  & InputFileItemComponentInclude
  & {
    /** Avatar component configuration / Конфигурация компонента Avatar */
    avatar?: object
    /** Badge component configuration / Конфигурация компонента Badge */
    badge?: object
  }

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChatMessageEmits = {
  /** Emitted after message text is copied / Вызывается после копирования текста сообщения */
  copy: [value: string, id?: string]
  /** Emitted when user quotes the whole message or a selected excerpt / Вызывается при цитировании всего сообщения или выделенного фрагмента */
  quote: [item: ChatQuoteItem]
  /** Emitted when clicking a quoted reference inside the message / Вызывается при клике по цитате внутри сообщения */
  quoteClick: [item: ChatQuoteItem]
  /** Emitted when clicking regenerate action / Вызывается при нажатии на повторную генерацию */
  regenerate: [id?: string]
  /** Emitted when toggling like/dislike feedback / Вызывается при переключении оценки лайк/дизлайк */
  feedback: [value: ChatMessageFeedback, id?: string]
  /** Emitted when clicking edit action / Вызывается при нажатии на редактирование */
  edit: [id?: string]
  /** Emitted when clicking retry action / Вызывается при нажатии на повтор отправки */
  retry: [id?: string]
  /** Emitted when clicking an attachment / Вызывается при клике по вложению */
  attachmentClick: [item: ChatAttachmentItem, index: number]
  /** Forwarded when an option in embedded ChatChoices is selected / Пробрасывается при выборе варианта во встроенном ChatChoices */
  choiceSelect: [option: ChatChoiceOption, value: ChatChoicesValue, id?: string]
  /** Forwarded when embedded ChatChoices submits / Пробрасывается при отправке встроенного ChatChoices */
  choiceSubmit: [value: ChatChoicesValue, options: ChatChoiceOption[], id?: string]
  /** Forwarded when embedded ChatChoices cancels / Пробрасывается при отмене встроенного ChatChoices */
  choiceCancel: [id?: string]
  /** Forwarded when embedded ChatChoices requests a custom answer / Пробрасывается при запросе своего ответа в ChatChoices */
  choiceCustom: [id?: string]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChatMessageExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Programmatically copies message text to clipboard / Программно копирует текст сообщения в буфер обмена */
  copy(): Promise<void>
  /** Clears any active floating selection quote popover / Сбрасывает всплывающую кнопку цитирования выделения */
  clearSelection(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChatMessageSlots {
  /** Primary message body content (e.g., formatted Markdown, code blocks) / Основное содержимое сообщения (Markdown, блоки кода) */
  default?(props: ChatMessageSlotData): any
  /** Custom avatar slot / Пользовательский слот аватара */
  avatar?(props: ChatMessageSlotData): any
  /** Custom metadata header slot / Пользовательский слот заголовка метаданных */
  meta?(props: ChatMessageSlotData): any
  /** Content rendered before the message bubble (e.g., AI reasoning accordion) / Содержимое перед пузырём (например, аккордеон рассуждений ИИ) */
  before?(props: ChatMessageSlotData): any
  /** Custom attachments rendering slot / Пользовательский слот вложений */
  attachments?(props: ChatMessageSlotData): any
  /** Content rendered after the message bubble (e.g., RAG citations) / Содержимое после пузыря (например, источники) */
  after?(props: ChatMessageSlotData): any
  /** Custom choices slot overriding embedded ChatChoices / Пользовательский слот вариантов ответа */
  choices?(props: ChatMessageSlotData): any
  /** Extra custom action buttons appended to the action bar / Дополнительные кнопки действий в панели под сообщением */
  actions?(props: ChatMessageSlotData): any
  /** Custom footer area / Пользовательская нижняя зона сообщения */
  footer?(props: ChatMessageSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChatMessageClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  avatar: string
  container: string
  meta: string
  author: string
  badge: string
  time: string
  before: string
  bubble: string
  quotes: string
  attachments: string
  attachment: string
  content: string
  typing: string
  typingDot: string
  after: string
  choices: string
  footer: string
  actions: string
  deliveryStatus: string
  selectionAction: string
  liveStatus: string
  // :classes [!] System label / Системная метка
}
