import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { BadgeComponentInclude } from '../Badge'
import type { ButtonComponentInclude } from '../Button'
import type { ChatChoiceOption, ChatChoicesValue } from '../ChatChoices'
import type {
  ChatAttachmentItem,
  ChatAttachmentRejectReason,
  ChatComposerComponentInclude,
  ChatComposerSubmitData
} from '../ChatComposer'
import type {
  ChatMessageComponentInclude,
  ChatMessageFeedback,
  ChatMessageItem
} from '../ChatMessage'
import type { ChatQuoteItem } from '../ChatQuote'
import type { ScrollbarComponentInclude } from '../Scrollbar'

import type { ChatSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChatComponents = BadgeComponentInclude
  & ButtonComponentInclude
  & ChatComposerComponentInclude
  & ChatMessageComponentInclude
  & ScrollbarComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChatEmits = {
  /** Emitted when files are dropped onto the chat container or attached via embedded composer / Вызывается при сбросе файлов на чат или прикреплении через композер */
  attach: [files: File[]]
  /** Emitted when embedded composer rejects files / Вызывается при отклонении файлов встроенным композером */
  attachReject: [files: File[], reason: ChatAttachmentRejectReason]
  /** Emitted when embedded composer submits a message / Вызывается при отправке сообщения встроенным композером */
  submit: [data: ChatComposerSubmitData]
  /** Emitted when embedded composer requests stopping generation / Вызывается при остановке генерации встроенным композером */
  stop: []
  /** Emitted when a starter suggestion is clicked in empty state / Вызывается при выборе стартовой подсказки */
  suggestionSelect: [option: ChatChoiceOption]
  /** Emitted when scroll-to-bottom button is activated / Вызывается при нажатии на кнопку прокрутки вниз */
  scrollBottom: []
  /** Forwarded from declarative ChatMessage items / Пробрасывается из декларативных ChatMessage */
  quote: [item: ChatQuoteItem]
  /** Forwarded when clicking a quote in declarative ChatMessage items / Пробрасывается при клике по цитате */
  quoteClick: [item: ChatQuoteItem]
  /** Forwarded when copying a message / Пробрасывается при копировании сообщения */
  copy: [value: string, id?: string]
  /** Forwarded when regenerating a message / Пробрасывается при повторной генерации */
  regenerate: [id?: string]
  /** Forwarded when toggling feedback on a message / Пробрасывается при оценке сообщения */
  feedback: [value: ChatMessageFeedback, id?: string]
  /** Forwarded when editing a message / Пробрасывается при редактировании сообщения */
  edit: [id?: string]
  /** Forwarded when retrying a failed message / Пробрасывается при повторе отправки */
  retry: [id?: string]
  /** Forwarded when clicking a message attachment / Пробрасывается при клике по вложению */
  attachmentClick: [item: ChatAttachmentItem, index: number]
  /** Forwarded when selecting a choice option / Пробрасывается при выборе варианта ответа */
  choiceSelect: [option: ChatChoiceOption, value: ChatChoicesValue, id?: string]
  /** Forwarded when submitting choices / Пробрасывается при подтверждении варианта ответа */
  choiceSubmit: [value: ChatChoicesValue, options: ChatChoiceOption[], id?: string]
  /** Forwarded when cancelling choices / Пробрасывается при отмене выбора */
  choiceCancel: [id?: string]
  /** Forwarded when requesting custom reply in choices / Пробрасывается при выборе своего ответа */
  choiceCustom: [id?: string]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChatExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Scrolls the message list to the bottom / Прокручивает ленту сообщений вниз */
  scrollToBottom(behavior?: ScrollBehavior): void
  /** Scrolls to a specific message by ID and briefly highlights it / Прокручивает к сообщению по ID и подсвечивает его */
  scrollToMessage(messageId: string): void
  /** Returns whether the scroll position is currently at the bottom / Возвращает, находится ли прокрутка внизу */
  isAtBottom(): boolean
  /** Focuses the embedded composer input if rendered / Переводит фокус во встроенный композер */
  focusComposer(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChatSlots {
  /** Message list content (overrides declarative messages rendering) / Содержимое ленты сообщений */
  default?(props: ChatSlotData): any
  /** Per-item message renderer when using declarative messages / Пользовательский рендер каждого сообщения */
  message?(props: { message: ChatMessageItem, index: number, grouped: boolean, highlighted: boolean }): any
  /** Top header bar slot / Слот верхней шапки чата */
  header?(props: ChatSlotData): any
  /** Custom empty state slot / Пользовательский слот пустого состояния */
  empty?(props: ChatSlotData): any
  /** Custom status bar slot (e.g., typing indicator) / Пользовательский слот строки статуса */
  statusBar?(props: ChatSlotData): any
  /** Custom drop overlay content / Пользовательское содержимое оверлея сброса файлов */
  dropOverlay?(props: ChatSlotData): any
  /** Footer slot (typically containing ChatComposer) / Слот подвала (обычно содержит ChatComposer) */
  footer?(props: ChatSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChatClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  header: string
  body: string
  messages: string
  empty: string
  emptyTitle: string
  emptyDescription: string
  suggestions: string
  statusBar: string
  scrollBottom: string
  dropOverlay: string
  dropLabel: string
  footer: string
  // :classes [!] System label / Системная метка
}
