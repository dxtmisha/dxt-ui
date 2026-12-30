import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { IconComponentInclude } from '../Icon'

import type { TimelineSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type TimelineComponents = IconComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type TimelineEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface TimelineExpose extends ConstrExpose<HTMLOListElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface TimelineSlots {
  /** Default slot appended inside the list after items / Основной слот внутри списка после записей */
  default?(): any
  /** Custom full item slot / Пользовательский слот записи целиком */
  item?(props: TimelineSlotData): any
  /** Custom dot/node slot / Пользовательский слот маркера узла */
  dot?(props: TimelineSlotData): any
  /** Custom timestamp slot / Пользовательский слот времени */
  timestamp?(props: TimelineSlotData): any
  /** Custom label slot / Пользовательский слот заголовка */
  label?(props: TimelineSlotData): any
  /** Custom description slot / Пользовательский слот описания */
  description?(props: TimelineSlotData): any
  /** Custom pending item content slot / Пользовательский слот ожидающего элемента */
  pending?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type TimelineClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  list: string
  item: string
  rail: string
  dot: string
  icon: string
  connector: string
  content: string
  header: string
  timestamp: string
  label: string
  caption: string
  description: string
  pending: string
  // :classes [!] System label / Системная метка
}
