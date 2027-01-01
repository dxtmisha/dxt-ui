import type { ConstrBind } from '@dxtmisha/functional'

import type { CommentPropsBasic } from './props'

/** Comment identifier / Идентификатор комментария */
export type CommentId = string | number

/** Data passed to the Comment slots / Данные, передаваемые в слоты Comment */
export type CommentSlotData = {
  /** Comment identifier / Идентификатор комментария */
  id?: CommentId
  /** Author name / Имя автора */
  authorName?: string
  /** Text of the comment / Текст комментария */
  content?: string
  /** Number of likes / Количество отметок «нравится» */
  likes: number
  /** Whether the current user liked the comment / Отметил ли комментарий текущий пользователь */
  liked: boolean
}

/** Component map for including the Comment component / Карта компонентов для подключения Comment */
export type CommentComponentInclude = {
  /** Comment component configuration / Конфигурация компонента Comment */
  comment?: object
}

/** Props used to embed Comment rows / Свойства для встраивания комментариев */
export type CommentPropsInclude<
  Comment extends CommentPropsBasic = CommentPropsBasic
> = {
  /** Shared attributes for every comment / Общие атрибуты каждого комментария */
  itemAttrs?: ConstrBind<Comment>
}
