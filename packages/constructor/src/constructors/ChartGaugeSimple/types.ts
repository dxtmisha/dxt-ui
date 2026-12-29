import type { ConstrClass } from '@dxtmisha/functional'
import type {
  ChartGaugeSimpleCenterSlotProps,
  ChartGaugeSimpleLegendSlotProps,
  ChartGaugeSimpleRing
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartGaugeSimpleComponents = {
  // No child components required
}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartGaugeSimpleEmits = {
  /** Fired when a gauge ring or legend entry is selected / Вызывается при выборе кольца или элемента легенды */
  select: [ring: ChartGaugeSimpleRing]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartGaugeSimpleExpose {
  /** Updates the uncontrolled active ring index / Обновляет неуправляемый индекс активного кольца */
  setActiveIndex(index: number | undefined): void
  /** Returns the currently active ring index / Возвращает индекс текущего активного кольца */
  getActiveIndex(): number | undefined
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartGaugeSimpleSlots {
  /** Custom center KPI display slot / Пользовательский слот центра спидометра */
  center?(props: ChartGaugeSimpleCenterSlotProps): any
  /** Custom legend slot / Пользовательский слот легенды */
  legend?(props: ChartGaugeSimpleLegendSlotProps): any
  /** Custom empty state slot / Пользовательский слот пустого состояния */
  empty?(props: Record<string, never>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartGaugeSimpleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  visual: string
  svg: string
  track: string
  arc: string
  target: string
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
