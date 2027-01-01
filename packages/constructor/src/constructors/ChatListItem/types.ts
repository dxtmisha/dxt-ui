import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { AvatarComponentInclude } from '../Avatar'
import type { BadgeComponentInclude } from '../Badge'
import type { EventClickEmits } from '../../types/eventClickTypes'

import type { ChatListItemSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChatListItemComponents = AvatarComponentInclude
  & BadgeComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChatListItemEmits = EventClickEmits

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChatListItemExpose extends ConstrExpose<HTMLElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChatListItemSlots {
  /** Replaces the last message preview / Заменяет превью последнего сообщения */
  default?(props: ChatListItemSlotData): any
  /** Custom avatar / Пользовательский аватар */
  avatar?(props: ChatListItemSlotData): any
  /** Extra marks next to the time, for example pinned / Дополнительные отметки рядом со временем, например «закреплён» */
  meta?(props: ChatListItemSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChatListItemClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  avatar: string
  content: string
  header: string
  name: string
  time: string
  body: string
  message: string
  badge: string
  status: string
  // :classes [!] System label / Системная метка
}
