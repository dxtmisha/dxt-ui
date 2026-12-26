import type { ConstrClass } from '@dxtmisha/functional'

import type { ChartLegendItem } from '../../types/chartTypes'
import type { ChartLegendItemSlotProps } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartLegendComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartLegendEmits = {
  /** Fired when a legend item is selected / Вызывается при выборе элемента легенды */
  select: [item: ChartLegendItem]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartLegendExpose {}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartLegendSlots {
  /** Custom slot for rendering each legend item / Пользовательский слот для отрисовки элемента легенды */
  item?(props: ChartLegendItemSlotProps): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartLegendClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  item: string
  color: string
  label: string
  // :classes [!] System label / Системная метка
}
