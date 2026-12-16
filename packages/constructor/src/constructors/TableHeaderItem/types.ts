import type { ConstrClass, SortColumnItem, ConstrExpose } from '@dxtmisha/functional'

import type { ChipComponentInclude } from '../Chip'
import type { IconComponentInclude } from '../Icon'
import type { TableItemSlots } from '../TableItem'
import type { TooltipComponentInclude } from '../Tooltip'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type TableHeaderItemComponents = ChipComponentInclude
  & IconComponentInclude
  & TooltipComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type TableHeaderItemEmits = {
  /** Event triggered when sort button is clicked / Событие, вызываемое при клике по кнопке сортировки */
  sort: [item: SortColumnItem]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface TableHeaderItemExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface TableHeaderItemSlots extends TableItemSlots {
  /** Slot for displaying custom tooltip body / Слот для отображения пользовательского содержимого подсказки */
  tooltip?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type TableHeaderItemClasses = {
  /** Main element class name / Основное имя класса элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  label: string
  description: string
  body: string
  sort: string
  tooltip: string
  // :classes [!] System label / Системная метка
}
