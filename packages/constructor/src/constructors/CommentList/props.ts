import type { CommentPropsBasic, CommentPropsInclude } from '../Comment'
import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { TextCommentEmptyPropsInclude } from '../../types/textTypes'

import type { CommentListData } from './basicTypes'

/** CommentList design token properties / Свойства дизайн-токенов CommentList */
type CommentListPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the CommentList component / Базовые свойства компонента CommentList */
export type CommentListPropsBasic<
  Comment extends CommentPropsBasic = CommentPropsBasic
> = AriaLabelPropsInclude
  & CommentPropsInclude<Comment>
  & TextCommentEmptyPropsInclude
  & {
    /** Comments with replies / Комментарии с ответами */
    list?: readonly CommentListData[]
    /** Deepest level of nesting; deeper replies are shown at this level / Наибольшая вложенность; более глубокие ответы показываются на этом уровне */
    maxDepth?: number
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CommentListProps = CommentListPropsBasic & CommentListPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCommentList = {
  maxDepth: 2,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
