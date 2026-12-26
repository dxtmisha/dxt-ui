import type { ConstrClass } from '@dxtmisha/functional'

import type { ChartTooltipItem } from '../../types/chartTypes'
import type { ChartTooltipItemSlotProps } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartTooltipComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartTooltipEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartTooltipExpose {}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartTooltipSlots {
  /** Custom full tooltip body slot / Пользовательский слот тела подсказки */
  default?(props: { items: readonly ChartTooltipItem[] }): any
  /** Custom single item slot / Пользовательский слот одного элемента */
  item?(props: ChartTooltipItemSlotProps): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartTooltipClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  body: string
  item: string
  point: string
  label: string
  // :classes [!] System label / Системная метка
}
