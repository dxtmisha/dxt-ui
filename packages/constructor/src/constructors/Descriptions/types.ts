import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { IconComponentInclude } from '../Icon'

import type { DescriptionsItem, DescriptionsSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type DescriptionsComponents = IconComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type DescriptionsEmits = {
  /** Emitted when a copyable item value is copied / Испускается при копировании значения записи */
  copy: [value: string, item: DescriptionsItem]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface DescriptionsExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface DescriptionsSlots {
  /** Default slot appended below the list / Основной слот под списком записей */
  default?(): any
  /** Header label slot / Слот заголовка */
  label?(): any
  /** Header description slot / Слот описания заголовка */
  description?(): any
  /** Extra content in the header end area / Дополнительное содержимое справа в заголовке */
  extra?(): any
  /** Custom full item slot / Пользовательский слот записи целиком */
  item?(props: DescriptionsSlotData): any
  /** Custom item label slot / Пользовательский слот названия записи */
  itemLabel?(props: DescriptionsSlotData): any
  /** Custom item value slot / Пользовательский слот значения записи */
  itemValue?(props: DescriptionsSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type DescriptionsClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  header: string
  heading: string
  label: string
  description: string
  extra: string
  list: string
  item: string
  term: string
  leader: string
  detail: string
  value: string
  copy: string
  // :classes [!] System label / Системная метка
}
