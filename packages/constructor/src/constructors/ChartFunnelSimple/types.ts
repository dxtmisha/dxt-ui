import type { ConstrClass } from '@dxtmisha/functional'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartFunnelSimpleComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartFunnelSimpleEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartFunnelSimpleExpose {}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartFunnelSimpleSlots {
  /** Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния */
  empty?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartFunnelSimpleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  item: string
  header: string
  label: string
  meta: string
  value: string
  conversion: string
  track: string
  bar: string
  empty: string
  emptyBars: string
  emptyBar: string
  emptyLabel: string
  // :classes [!] System label / Системная метка
}
