import type { ConstrBind } from '@dxtmisha/functional'

import type { AvatarPropsBasic } from '../Avatar'
import type { BadgePropsBasic } from '../Badge'
import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { ChatAttachmentItem } from '../ChatComposer'
import type { ChatChoicesProps, ChatChoicesPropsBasic, ChatChoicesPropsInclude } from '../ChatChoices'
import type { ChatQuoteItem, ChatQuotePropsBasic, ChatQuotePropsInclude } from '../ChatQuote'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { InputFileItemPropsBasic, InputFileItemPropsInclude } from '../InputFileItem'
import type { SkeletonPropsInclude } from '../Skeleton'

import type {
  TextChatThinkingPropsInclude,
  TextCopiedClipboardPropsInclude,
  TextCopyPropsInclude,
  TextDislikePropsInclude,
  TextEditPropsInclude,
  TextErrorPropsInclude,
  TextLikePropsInclude,
  TextQuotePropsInclude,
  TextRegeneratePropsInclude,
  TextReplyPropsInclude,
  TextRetryPropsInclude
} from '../../types/textTypes'
import type {
  ChatMessageFeedback,
  ChatMessageTimePlacement
} from './basicTypes'

/** ChatMessage design token properties / Свойства дизайн-токенов ChatMessage */
type ChatMessagePropsToken = {
  // :type [!] System label / Системная метка
  role?: 'user' | 'assistant' | 'operator' | 'system'
  align?: 'incoming' | 'outgoing' | 'center'
  layout?: 'bubbles' | 'feed'
  status?: 'sending' | 'sent' | 'delivered' | 'read' | 'thinking' | 'streaming' | 'error'
  grouped?: boolean
  highlighted?: boolean
  selected?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChatMessage component / Базовые свойства компонента ChatMessage */
export type ChatMessagePropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Avatar extends AvatarPropsBasic = AvatarPropsBasic,
  Badge extends BadgePropsBasic = BadgePropsBasic,
  ChatQuote extends ChatQuotePropsBasic = ChatQuotePropsBasic,
  ChatChoices extends ChatChoicesPropsBasic = ChatChoicesPropsBasic,
  InputFileItem extends InputFileItemPropsBasic = InputFileItemPropsBasic
> = ButtonPropsInclude<Button>
  & ChatQuotePropsInclude<ChatQuote>
  & ChatChoicesPropsInclude<ChatChoices>
  & InputFileItemPropsInclude<InputFileItem>
  & SkeletonPropsInclude
  & TextChatThinkingPropsInclude
  & TextCopiedClipboardPropsInclude
  & TextCopyPropsInclude
  & TextDislikePropsInclude
  & TextEditPropsInclude
  & TextErrorPropsInclude
  & TextLikePropsInclude
  & TextQuotePropsInclude
  & TextRegeneratePropsInclude
  & TextReplyPropsInclude
  & TextRetryPropsInclude
  & {
    // Identity & Author
    /** Unique message identifier / Уникальный идентификатор сообщения */
    id?: string
    /** Author display name / Отображаемое имя автора */
    authorName?: string
    /** Author role badge label (e.g., AI, Operator) / Подпись бейджа роли автора (ИИ, Оператор) */
    authorBadge?: string
    /** Avatar image URL or Avatar props / URL аватара или свойства Avatar */
    avatar?: string | ConstrBind<Avatar>
    /** Additional Avatar attributes / Дополнительные атрибуты Avatar */
    avatarAttrs?: ConstrBind<Avatar>
    /** Additional Badge attributes / Дополнительные атрибуты Badge */
    badgeAttrs?: ConstrBind<Badge>

    // Content
    /** Message text content / Текстовое содержимое сообщения */
    content?: string
    /** Formatted timestamp string / Форматированная строка времени */
    time?: string
    /** Full date/time title attribute / Полная дата и время для атрибута title */
    timeTitle?: string
    /** Placement of timestamp (`meta` header or `footer` action bar) / Расположение времени (`meta` или `footer`) */
    timePlacement?: ChatMessageTimePlacement
    /** Quoted references attached to the message / Цитируемые фрагменты внутри сообщения */
    quotes?: ChatQuoteItem[]
    /** Attached files or images / Прикреплённые файлы или изображения */
    attachments?: ChatAttachmentItem[]
    /** Structured question with ready-made choices / Структурированный вопрос с готовыми ответами */
    choices?: ChatChoicesProps

    // Actions & Interaction
    /** Show copy action button / Показывать кнопку копирования */
    copyable?: boolean
    /** Show quote/reply action button / Показывать кнопку цитирования/ответа */
    quotable?: boolean
    /** Show floating quote button when user selects text inside the message / Показывать всплывающую кнопку цитирования при выделении текста */
    quotableSelection?: boolean
    /** Show regenerate action button / Показывать кнопку повторной генерации */
    regeneratable?: boolean
    /** Show like/dislike feedback buttons / Показывать кнопки оценки (лайк/дизлайк) */
    feedbackable?: boolean
    /** Current feedback rating / Текущая оценка сообщения */
    feedback?: ChatMessageFeedback
    /** Show edit action button / Показывать кнопку редактирования */
    editable?: boolean
    /** Show retry action button (defaults to true when status is error) / Показывать кнопку повтора (включена при статусе error) */
    retryable?: boolean
    /** Delay in milliseconds before copied indicator resets / Задержка в миллисекундах до сброса индикатора копирования */
    delayHide?: number

    // Icons
    /** Copy button icon / Иконка копирования */
    iconCopy?: IconValue<Icon>
    /** Copied confirmation icon / Иконка подтверждения копирования */
    iconCopied?: IconValue<Icon>
    /** Quote/reply button icon / Иконка цитирования/ответа */
    iconQuote?: IconValue<Icon>
    /** Regenerate button icon / Иконка повторной генерации */
    iconRegenerate?: IconValue<Icon>
    /** Like button icon / Иконка положительной оценки */
    iconLike?: IconValue<Icon>
    /** Dislike button icon / Иконка отрицательной оценки */
    iconDislike?: IconValue<Icon>
    /** Edit button icon / Иконка редактирования */
    iconEdit?: IconValue<Icon>
    /** Retry button icon / Иконка повтора */
    iconRetry?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChatMessageProps = ChatMessagePropsBasic & ChatMessagePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChatMessage: ChatMessageProps = {
  delayHide: 2_048,
  iconCopied: 'check',
  iconCopy: 'content_copy',
  iconDislike: 'thumb_down',
  iconEdit: 'edit',
  iconLike: 'thumb_up',
  iconQuote: 'format_quote',
  iconRegenerate: 'refresh',
  iconRetry: 'refresh',
  quotableSelection: true,
  ...{
    // :default [!] System label / Системная метка
    role: 'assistant',
    layout: 'bubbles'
    // :default [!] System label / Системная метка
  }
}
