import type { ConstrClass } from '@dxtmisha/functional'

import type {
  ChartStackedSimpleLegendSlotProps,
  ChartStackedSimpleSegment
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartStackedSimpleComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartStackedSimpleEmits = {
  /** Fired when a segment or legend entry is selected / Вызывается при выборе сегмента или пункта легенды */
  select: [segment: ChartStackedSimpleSegment]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartStackedSimpleExpose {
  /** Sets the active highlighted segment index / Устанавливает индекс активного выделенного сегмента */
  setActiveIndex(index: number | undefined): void
  /** Returns the currently active segment index / Возвращает индекс текущего активного сегмента */
  getActiveIndex(): number | undefined
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartStackedSimpleSlots {
  /** Custom legend slot replacing the built-in legend / Пользовательский слот легенды */
  legend?(props: ChartStackedSimpleLegendSlotProps): any
  /** Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния */
  empty?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartStackedSimpleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  track: string
  segment: string
  legend: string
  legendItem: string
  legendMarker: string
  legendLabel: string
  legendValue: string
  empty: string
  emptyTrack: string
  emptyLabel: string
  // :classes [!] System label / Системная метка
}
