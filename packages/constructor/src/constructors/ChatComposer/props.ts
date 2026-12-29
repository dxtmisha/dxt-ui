import type { ConstrBind } from '@dxtmisha/functional'

import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { ChatQuoteItem, ChatQuotePropsBasic, ChatQuotePropsInclude } from '../ChatQuote'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { InputFileItemPropsBasic, InputFileItemPropsInclude } from '../InputFileItem'
import type { TextareaAutosizePropsBasic } from '../TextareaAutosize'

import type {
  TextAttachFilePropsInclude,
  TextChatInputPropsInclude,
  TextDeletePropsInclude,
  TextRetryPropsInclude,
  TextSendPropsInclude,
  TextStopPropsInclude
} from '../../types/textTypes'
import type { ChatAttachmentItem } from './basicTypes'

/** ChatComposer design token properties / Свойства дизайн-токенов ChatComposer */
type ChatComposerPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  quoteInline?: boolean
  streaming?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChatComposer component / Базовые свойства компонента ChatComposer */
export type ChatComposerPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  ChatQuote extends ChatQuotePropsBasic = ChatQuotePropsBasic,
  InputFileItem extends InputFileItemPropsBasic = InputFileItemPropsBasic,
  TextareaAutosize extends TextareaAutosizePropsBasic = TextareaAutosizePropsBasic
> = ButtonPropsInclude<Button>
  & ChatQuotePropsInclude<ChatQuote>
  & InputFileItemPropsInclude<InputFileItem>
  & TextAttachFilePropsInclude
  & TextChatInputPropsInclude
  & TextDeletePropsInclude
  & TextRetryPropsInclude
  & TextSendPropsInclude
  & TextStopPropsInclude
  & {
    // Value
    /** Two-way bound text value (v-model) / Двусторонне связанный текст сообщения (v-model) */
    modelValue?: string
    /** Initial or controlled text value / Начальное или управляемое текстовое значение */
    value?: string
    /** Placeholder text inside the textarea / Плейсхолдер внутри поля ввода */
    placeholder?: string
    /** Maximum character count allowed in the input / Максимальное число символов в поле ввода */
    maxlength?: number
    /** Initial number of visible rows / Начальное число видимых строк */
    rows?: number

    // Context
    /** Active quotations attached to the upcoming message / Активные цитаты, прикреплённые к сообщению */
    quotes?: ChatQuoteItem[]
    /** Maximum length of inline quote display text / Максимальная длина текста строчной цитаты */
    quoteMaxLength?: number
    /** Active file attachments queued for sending / Прикреплённые файлы, готовые к отправке */
    attachments?: ChatAttachmentItem[]

    // Files
    /** Whether the file attach button and file drop/paste are enabled / Включены ли прикрепление, перетаскивание и вставка файлов */
    attachable?: boolean
    /** Accepted MIME types or extensions for the file input / Допустимые MIME-типы или расширения для выбора файлов */
    accept?: string
    /** Allow selecting multiple files at once / Разрешить выбор нескольких файлов */
    multiple?: boolean
    /** Maximum total number of attachments allowed / Максимальное общее число вложений */
    maxFiles?: number
    /** Maximum single file size in bytes / Максимальный размер одного файла в байтах */
    maxFileSize?: number

    // Behavior
    /** Submit message when pressing Enter without Shift / Отправлять сообщение по Enter без Shift */
    submitOnEnter?: boolean
    /** Allow submitting with attachments even when text is empty / Разрешать отправку только с вложениями без текста */
    allowEmptyWithAttachments?: boolean
    /** Automatically clear text input after submitting / Автоматически очищать поле ввода после отправки */
    clearOnSubmit?: boolean
    /** Remove last quote on Backspace when caret is at position 0 / Удалять последнюю цитату по Backspace в начале поля */
    removeQuoteOnBackspace?: boolean
    /** Enable auto-growing height via TextareaAutosize / Включить автоматическое изменение высоты через TextareaAutosize */
    autosize?: boolean

    // Icons
    /** Icon for the attach files button / Иконка кнопки прикрепления файлов */
    iconAttach?: IconValue<Icon>
    /** Icon for the send button / Иконка кнопки отправки */
    iconSend?: IconValue<Icon>
    /** Icon for the stop generation button / Иконка кнопки остановки генерации */
    iconStop?: IconValue<Icon>

    // Attributes
    /** Additional attributes passed to the textarea element / Дополнительные атрибуты для элемента textarea */
    inputAttrs?: ConstrBind
    /** Additional attributes passed to TextareaAutosize / Дополнительные атрибуты для TextareaAutosize */
    textareaAttrs?: ConstrBind<TextareaAutosize>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChatComposerProps = ChatComposerPropsBasic & ChatComposerPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChatComposer = {
  allowEmptyWithAttachments: true,
  attachable: true,
  autosize: true,
  clearOnSubmit: true,
  iconAttach: 'add',
  iconSend: 'arrow_upward',
  iconStop: 'stop',
  multiple: true,
  quoteMaxLength: 42,
  removeQuoteOnBackspace: true,
  rows: 1,
  submitOnEnter: true,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
