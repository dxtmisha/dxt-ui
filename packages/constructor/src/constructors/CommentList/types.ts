import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { CommentComponentInclude, CommentId } from '../Comment'

import type { CommentListData, CommentListSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CommentListComponents = CommentComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CommentListEmits = {
  /** The like button was pressed; 'liked' is the requested new state / Нажата «нравится»; 'liked' — запрошенное новое состояние */
  like: [liked: boolean, id: CommentId, item: CommentListData]
  /** The reply button was pressed / Нажата кнопка ответа */
  reply: [id: CommentId, item: CommentListData]
  /** The edit button was pressed / Нажата кнопка редактирования */
  edit: [id: CommentId, item: CommentListData]
  /** The delete button was pressed / Нажата кнопка удаления */
  remove: [id: CommentId, item: CommentListData]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CommentListExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CommentListSlots {
  /** Content after the list, for example a comment form / Содержимое после списка, например форма комментария */
  default?(): any
  /** Empty state content / Содержимое пустого состояния */
  empty?(): any
  /** Custom avatar of a comment / Пользовательский аватар комментария */
  avatar?(props: CommentListSlotData): any
  /** Replaces the text of a comment / Заменяет текст комментария */
  content?(props: CommentListSlotData): any
  /** Extra buttons of a comment / Дополнительные кнопки комментария */
  actions?(props: CommentListSlotData): any
  /** Content under a comment before its replies, for example a reply form / Содержимое под комментарием перед ответами, например форма ответа */
  reply?(props: CommentListSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CommentListClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  list: string
  item: string
  replies: string
  empty: string
  // :classes [!] System label / Системная метка
}
