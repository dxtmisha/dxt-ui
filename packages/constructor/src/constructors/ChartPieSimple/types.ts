import type { ConstrClass } from '@dxtmisha/functional'

import type {
  ChartPieSimpleCenterSlotProps,
  ChartPieSimpleLegendSlotProps,
  ChartPieSimpleSlice
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartPieSimpleComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartPieSimpleEmits = {
  /** Fired when a slice or its legend entry is selected / Вызывается при выборе сегмента или пункта легенды */
  select: [slice: ChartPieSimpleSlice]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartPieSimpleExpose {
  /** Sets the active highlighted slice index / Устанавливает индекс активного выделенного сегмента */
  setActiveIndex(index: number | undefined): void
  /** Returns the currently active slice index / Возвращает индекс текущего активного сегмента */
  getActiveIndex(): number | undefined
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartPieSimpleSlots {
  /** Custom content rendered in the center of a donut chart / Пользовательский контент в центре кольцевой диаграммы */
  center?(props: ChartPieSimpleCenterSlotProps): any
  /** Custom legend slot replacing the built-in legend / Пользовательский слот легенды */
  legend?(props: ChartPieSimpleLegendSlotProps): any
  /** Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния при отсутствии данных */
  empty?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartPieSimpleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  visual: string
  svg: string
  slice: string
  center: string
  centerValue: string
  centerLabel: string
  legend: string
  legendItem: string
  legendMarker: string
  legendLabel: string
  legendValue: string
  empty: string
  emptyRing: string
  emptyLabel: string
  // :classes [!] System label / Системная метка
}
