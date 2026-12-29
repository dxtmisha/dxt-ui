import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { IconComponentInclude } from '../Icon'

import type { ChatQuoteItem, ChatQuoteSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChatQuoteComponents = ButtonComponentInclude & IconComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChatQuoteEmits = {
  /** Triggered when a clickable quote body is activated / Вызывается при активации кликабельного тела цитаты */
  click: [item: ChatQuoteItem]
  /** Triggered when the remove button is clicked / Вызывается при нажатии на кнопку удаления */
  remove: [item: ChatQuoteItem]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChatQuoteExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns normalized quote item data / Возвращает нормализованные данные цитаты */
  getItem(): ChatQuoteItem
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChatQuoteSlots {
  /** Custom quote text content / Пользовательское содержимое текста цитаты */
  default?(props: ChatQuoteSlotData): any
  /** Custom author header content / Пользовательское содержимое имени автора */
  author?(props: ChatQuoteSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChatQuoteClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  icon: string
  body: string
  author: string
  text: string
  remove: string
  // :classes [!] System label / Системная метка
}
