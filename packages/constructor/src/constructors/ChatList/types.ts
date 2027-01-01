import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ChatListItemComponentInclude, ChatListItemId } from '../ChatListItem'

import type { ChatListData, ChatListSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChatListComponents = ChatListItemComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChatListEmits = {
  /** A conversation was chosen / Выбран диалог */
  'select': [id: ChatListItemId, item: ChatListData]
  /** New value of 'selected' / Новое значение 'selected' */
  'update:selected': [id: ChatListItemId]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChatListExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChatListSlots {
  /** Content after the rows, for example a loading indicator / Содержимое после строк, например индикатор загрузки */
  default?(): any
  /** Empty state content / Содержимое пустого состояния */
  empty?(): any
  /** Custom avatar of a row / Пользовательский аватар строки */
  avatar?(props: ChatListSlotData): any
  /** Replaces the last message preview of a row / Заменяет превью сообщения строки */
  message?(props: ChatListSlotData): any
  /** Extra marks next to the time of a row / Дополнительные отметки рядом со временем строки */
  meta?(props: ChatListSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChatListClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  list: string
  item: string
  empty: string
  // :classes [!] System label / Системная метка
}
