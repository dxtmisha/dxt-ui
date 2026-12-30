import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { ChatQuoteComponentInclude, ChatQuoteItem } from '../ChatQuote'
import type { InputFileItemComponentInclude } from '../InputFileItem'

import type { ModelEmits } from '../../types/modelTypes'
import type {
  ChatAttachmentItem,
  ChatAttachmentRejectReason,
  ChatComposerSegment,
  ChatComposerSlotData,
  ChatComposerSubmitData
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChatComposerComponents = ButtonComponentInclude
  & ChatQuoteComponentInclude
  & InputFileItemComponentInclude
  & {
    /** TextareaAutosize component configuration / Конфигурация компонента TextareaAutosize */
    textareaAutosize?: object
  }

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChatComposerEmits
  = ModelEmits<string>
    & {
      /** Emitted on text input change / Вызывается при изменении текста */
      input: [value: string, event: Event]
      /** Emitted when submitting the message / Вызывается при отправке сообщения */
      submit: [data: ChatComposerSubmitData]
      /** Emitted when stopping active AI generation / Вызывается при остановке генерации */
      stop: []
      /** Emitted when valid files are attached via picker, drop, or paste / Вызывается при прикреплении валидных файлов */
      attach: [files: File[]]
      /** Emitted when files fail size or count constraints / Вызывается при отклонении файлов по размеру или количеству */
      attachReject: [files: File[], reason: ChatAttachmentRejectReason]
      /** Emitted when removing an attachment / Вызывается при удалении вложения */
      removeAttachment: [item: ChatAttachmentItem, index: number]
      /** Emitted when retrying a failed attachment / Вызывается при повторе загрузки вложения */
      retryAttachment: [item: ChatAttachmentItem, index: number]
      /** Emitted when removing a quote / Вызывается при удалении цитаты */
      removeQuote: [item: ChatQuoteItem, index: number]
      /** Emitted when clicking a quote in the composer / Вызывается при клике по цитате в композере */
      quoteClick: [item: ChatQuoteItem]
      /** Emitted when the textarea receives focus / Вызывается при фокусе поля ввода */
      focus: [event: FocusEvent]
      /** Emitted when the textarea loses focus / Вызывается при потере фокуса поля ввода */
      blur: [event: FocusEvent]
    }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChatComposerExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Moves keyboard focus into the text input / Переводит фокус ввода в текстовое поле */
  focus(): void
  /** Removes focus from the text input / Снимает фокус с текстового поля */
  blur(): void
  /** Clears the current input text / Очищает текущий текст ввода */
  clear(): void
  /** Opens the native file selection dialog / Открывает нативный диалог выбора файлов */
  openFilePicker(): void
  /** Submits the current message if valid / Отправляет текущее сообщение, если оно валидно */
  submit(): void
  /** Returns current text value / Возвращает текущее текстовое значение */
  getValue(): string
  /** Returns ordered segments of text and inline quotes / Возвращает упорядоченные сегменты текста и инлайн-цитат */
  getSegments(): ChatComposerSegment[]
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChatComposerSlots {
  /** Optional top header area inside the composer / Необязательная верхняя зона внутри композера */
  header?(props: ChatComposerSlotData): any
  /** Custom attachments rendering slot / Пользовательский слот отображения вложений */
  attachments?(props: ChatComposerSlotData): any
  /** Custom quotes rendering slot / Пользовательский слот отображения цитат */
  quotes?(props: ChatComposerSlotData): any
  /** Start toolbar controls (e.g., model picker, extra menus) / Левые элементы тулбара (выбор модели, меню) */
  toolbarStart?(props: ChatComposerSlotData): any
  /** End toolbar controls before the submit button / Правые элементы тулбара перед кнопкой отправки */
  toolbarEnd?(props: ChatComposerSlotData): any
  /** Optional bottom footer area inside the composer / Необязательная нижняя зона внутри композера */
  footer?(props: ChatComposerSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChatComposerClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  header: string
  attachments: string
  attachment: string
  quotes: string
  editor: string
  input: string
  toolbar: string
  toolbarStart: string
  toolbarEnd: string
  attachButton: string
  submitButton: string
  footer: string
  fileInput: string
  // :classes [!] System label / Системная метка
}
