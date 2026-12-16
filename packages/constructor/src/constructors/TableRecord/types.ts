import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { TableHeaderItemComponentInclude, TableHeaderItemEmits } from '../TableHeaderItem'
import type { TableItemComponentInclude } from '../TableItem'

import type { TableRecordItemSlots } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type TableRecordComponents = TableHeaderItemComponentInclude & TableItemComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type TableRecordEmits = TableHeaderItemEmits

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface TableRecordExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export type TableRecordSlots = TableRecordItemSlots

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type TableRecordClasses = {
  /** Main element class name / Основное имя класса элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
