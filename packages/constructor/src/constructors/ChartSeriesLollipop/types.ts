// import type { VNode } from 'vue'
import type { ConstrClass } from '@dxtmisha/functional'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartSeriesLollipopComponents = {
  // componentName: object
}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartSeriesLollipopEmits = {
  // load: [value: string]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartSeriesLollipopExpose {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartSeriesLollipopSlots {
  // default?(props: Record<string, never>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartSeriesLollipopClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  svg: string
  stem: string
  points: string
  point: string
  marker: string
  labels: string
  label: string
  // :classes [!] System label / Системная метка
}
