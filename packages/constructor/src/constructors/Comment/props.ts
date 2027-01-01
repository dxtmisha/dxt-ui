import type { ConstrBind, NumberOrString } from '@dxtmisha/functional'

import type { AvatarPropsBasic } from '../Avatar'
import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { RatingPropsBasic, RatingPropsInclude } from '../Rating'
import type {
  TextDeletePropsInclude,
  TextEditPropsInclude,
  TextLikePropsInclude,
  TextReplyPropsInclude
} from '../../types/textTypes'

import type { CommentId } from './basicTypes'

/** Comment design token properties / Свойства дизайн-токенов Comment */
type CommentPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Comment component / Базовые свойства компонента Comment */
export type CommentPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Avatar extends AvatarPropsBasic = AvatarPropsBasic,
  Rating extends RatingPropsBasic = RatingPropsBasic
> = ButtonPropsInclude<Button>
  & RatingPropsInclude<Rating>
  & TextDeletePropsInclude
  & TextEditPropsInclude
  & TextLikePropsInclude
  & TextReplyPropsInclude
  & {
    /** Comment identifier / Идентификатор комментария */
    id?: CommentId
    /** Author name / Имя автора */
    authorName?: string
    /** Avatar image URL or Avatar properties / URL аватара или свойства Avatar */
    avatar?: string | ConstrBind<Avatar>
    /** Additional attributes for Avatar / Дополнительные атрибуты Avatar */
    avatarAttrs?: ConstrBind<Avatar>
    /** Formatted time / Форматированное время */
    time?: string
    /** Full date and time for the 'title' attribute / Полная дата и время для атрибута 'title' */
    timeTitle?: string
    /** Text of the comment / Текст комментария */
    content?: string
    /** Number of likes / Количество отметок «нравится» */
    likes?: NumberOrString
    /** Whether the current user liked the comment / Отметил ли комментарий текущий пользователь */
    liked?: boolean
    /** Shows the like button / Показывает кнопку «нравится» */
    likeable?: boolean
    /** Shows the reply button / Показывает кнопку ответа */
    replyable?: boolean
    /** Shows the edit button / Показывает кнопку редактирования */
    editable?: boolean
    /** Shows the delete button / Показывает кнопку удаления */
    removable?: boolean
    /** Icon of the like button / Иконка кнопки «нравится» */
    iconLike?: IconValue<Icon>
    /** Icon of the reply button / Иконка кнопки ответа */
    iconReply?: IconValue<Icon>
    /** Icon of the edit button / Иконка кнопки редактирования */
    iconEdit?: IconValue<Icon>
    /** Icon of the delete button / Иконка кнопки удаления */
    iconRemove?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CommentProps = CommentPropsBasic & CommentPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsComment = {
  iconEdit: 'edit',
  iconLike: 'thumb_up',
  iconRemove: 'delete',
  iconReply: 'reply',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
