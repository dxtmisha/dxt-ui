import type { ConstrClass } from '@dxtmisha/functional'
import type {
  ChartRadarSimpleLegendSlotProps,
  ChartRadarSimpleSeriesGeometry
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartRadarSimpleComponents = {
  // No child components required
}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartRadarSimpleEmits = {
  /** Fired when a radar series polygon or legend item is selected / Вызывается при выборе серии радара или пункта легенды */
  select: [series: ChartRadarSimpleSeriesGeometry]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartRadarSimpleExpose {
  /** Updates the uncontrolled active series index / Обновляет неуправляемый индекс активной серии */
  setActiveIndex(index: number | undefined): void
  /** Returns the currently active series index / Возвращает текущий индекс активной серии */
  getActiveIndex(): number | undefined
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartRadarSimpleSlots {
  /** Custom legend slot / Пользовательский слот легенды */
  legend?(props: ChartRadarSimpleLegendSlotProps): any
  /** Custom empty state slot / Пользовательский слот пустого состояния */
  empty?(props: Record<string, never>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartRadarSimpleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  visual: string
  svg: string
  grid: string
  spoke: string
  axisLabel: string
  series: string
  area: string
  stroke: string
  point: string
  legend: string
  legendItem: string
  legendMarker: string
  legendLabel: string
  empty: string
  emptyWeb: string
  emptyLabel: string
  // :classes [!] System label / Системная метка
}
