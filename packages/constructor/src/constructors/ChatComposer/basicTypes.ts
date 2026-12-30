import type { ConstrBind } from '@dxtmisha/functional'

import type { ChatQuoteItem } from '../ChatQuote'
import type { ChatComposerPropsBasic } from './props'

/**
 * Upload status of an attachment item in chat.
 *
 * Статус загрузки прикреплённого файла в чате.
 */
export type ChatAttachmentStatus = 'idle' | 'uploading' | 'uploaded' | 'error'

/**
 * Reason why dropped or selected files were rejected by composer validation.
 *
 * Причина отклонения выбранных или перетащенных файлов при проверке композера.
 */
export type ChatAttachmentRejectReason = 'size' | 'count'

/**
 * Descriptor of an attached file or image in ChatComposer and ChatMessage.
 *
 * Описание прикреплённого файла или изображения в ChatComposer и ChatMessage.
 */
export interface ChatAttachmentItem {
  /** Unique identifier of the attachment / Уникальный идентификатор вложения */
  id: string
  /** Display file name / Отображаемое имя файла */
  name: string
  /** File size in bytes / Размер файла в байтах */
  size?: number
  /** MIME type of the file / MIME-тип файла */
  type?: string
  /** Preview or download URL / URL превью или скачивания */
  url?: string
  /** Native browser File object / Нативный объект File браузера */
  file?: File
  /** Current upload status / Текущий статус загрузки */
  status?: ChatAttachmentStatus
  /** Upload progress percentage (0-100) / Прогресс загрузки в процентах (0-100) */
  progress?: number
  /** Optional error description when upload fails / Необязательное описание ошибки при сбое загрузки */
  error?: string
}

/**
 * Single ordered segment of a composed message (plain text or inline quote/mention token).
 *
 * Один упорядоченный сегмент набираемого сообщения (обычный текст или строчный токен цитаты/упоминания).
 */
export type ChatComposerSegment
  = {
    /** Plain text segment / Текстовый сегмент */
    type: 'text'
    /** Segment text value / Текст сегмента */
    text: string
  }
  | {
    /** Inline quote or mention chip segment / Сегмент строчного чипа цитаты или упоминания */
    type: 'quote'
    /** Referenced quote descriptor / Описание цитаты или упоминания */
    quote: ChatQuoteItem
  }

/**
 * Payload emitted when submitting a message from ChatComposer.
 *
 * Данные события отправки сообщения из ChatComposer.
 */
export interface ChatComposerSubmitData {
  /** Trimmed message text / Текст сообщения */
  text: string
  /** Attached quotes included with the message / Прикреплённые цитаты */
  quotes: ChatQuoteItem[]
  /** Attached files included with the message / Прикреплённые файлы */
  attachments: ChatAttachmentItem[]
  /** Ordered sequence of text and inline quote segments / Упорядоченная последовательность текстовых сегментов и инлайн-цитат */
  segments: ChatComposerSegment[]
}

/**
 * Scoped data exposed to ChatComposer slots.
 *
 * Данные, передаваемые в слоты ChatComposer.
 */
export interface ChatComposerSlotData {
  /** Current text value / Текущее текстовое значение */
  value: string
  /** Active quotes / Активные цитаты */
  quotes: ChatQuoteItem[]
  /** Active attachments / Активные вложения */
  attachments: ChatAttachmentItem[]
  /** Whether the composer can submit right now / Доступна ли отправка сообщения */
  canSubmit: boolean
  /** Whether AI response streaming is in progress / Идёт ли генерация ответа */
  streaming: boolean
  /** Whether drag-and-drop hover is active / Активно ли перетаскивание файлов */
  dragging: boolean
  /** Whether the composer is disabled / Отключён ли композер */
  disabled: boolean
  /** Triggers file picker dialog / Открывает диалог выбора файлов */
  openFilePicker: () => void
  /** Submits current message / Отправляет текущее сообщение */
  submit: () => void
  /** Stops active generation / Останавливает генерацию */
  stop: () => void
}

/**
 * Dependency registration type for parent components embedding ChatComposer.
 *
 * Тип регистрации зависимости для родительских компонентов, встраивающих ChatComposer.
 */
export type ChatComposerComponentInclude = {
  /** ChatComposer component configuration / Конфигурация компонента ChatComposer */
  chatComposer?: object
}

/**
 * Props for embedding ChatComposer attributes inside another component.
 *
 * Свойства для встраивания атрибутов ChatComposer в другой компонент.
 */
export type ChatComposerPropsInclude<
  Composer extends ChatComposerPropsBasic = ChatComposerPropsBasic
> = {
  /** Bound attributes passed directly to ChatComposer / Атрибуты, передаваемые напрямую в ChatComposer */
  chatComposerAttrs?: ConstrBind<Composer>
}
