import type { ConstrClass } from '@dxtmisha/functional'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartBarSimpleComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartBarSimpleEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartBarSimpleExpose {}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartBarSimpleSlots {
  /** Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния при отсутствии данных */
  empty?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartBarSimpleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  item: string
  valueLabel: string
  bar: string
  label: string
  empty: string
  emptyBars: string
  emptyBar: string
  emptyLabel: string
  // :classes [!] System label / Системная метка
}
