import type { CommentId, CommentPropsBasic, CommentSlotData } from '../Comment'

/** One comment with its replies / Один комментарий с ответами */
export type CommentListData = CommentPropsBasic & {
  /** Comment identifier, unique in the whole tree / Идентификатор комментария, уникальный во всём дереве */
  id: CommentId
  /** Whether the actions are blocked / Заблокированы ли действия */
  disabled?: boolean
  /** Replies to the comment / Ответы на комментарий */
  replies?: readonly CommentListData[]
}

/** Comment prepared for rendering / Комментарий, подготовленный к отрисовке */
export type CommentListNode = {
  /** Source comment / Исходный комментарий */
  item: CommentListData
  /** Nested replies to draw under the comment / Вложенные ответы для отрисовки под комментарием */
  replies: CommentListNode[]
}

/** Data passed to the CommentList row slots / Данные, передаваемые в слоты строк CommentList */
export type CommentListSlotData = CommentSlotData
