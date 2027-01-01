import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { AvatarComponentInclude } from '../Avatar'
import type { ButtonComponentInclude } from '../Button'
import type { RatingComponentInclude } from '../Rating'

import type { CommentId, CommentSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CommentComponents = AvatarComponentInclude
  & ButtonComponentInclude
  & RatingComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CommentEmits = {
  /** The like button was pressed; 'liked' is the requested new state / Нажата «нравится»; 'liked' — запрошенное новое состояние */
  like: [liked: boolean, id?: CommentId]
  /** The reply button was pressed / Нажата кнопка ответа */
  reply: [id?: CommentId]
  /** The edit button was pressed / Нажата кнопка редактирования */
  edit: [id?: CommentId]
  /** The delete button was pressed / Нажата кнопка удаления */
  remove: [id?: CommentId]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CommentExpose extends ConstrExpose<HTMLElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CommentSlots {
  /** Replaces the comment text / Заменяет текст комментария */
  default?(props: CommentSlotData): any
  /** Custom avatar / Пользовательский аватар */
  avatar?(props: CommentSlotData): any
  /** Extra buttons after the standard ones / Дополнительные кнопки после стандартных */
  actions?(props: CommentSlotData): any
  /** Replies and the reply form / Ответы и форма ответа */
  replies?(props: CommentSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CommentClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  avatar: string
  body: string
  header: string
  author: string
  time: string
  rating: string
  content: string
  actions: string
  action: string
  replies: string
  // :classes [!] System label / Системная метка
}
