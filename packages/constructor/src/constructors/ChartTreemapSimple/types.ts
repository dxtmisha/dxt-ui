import type { ConstrClass } from '@dxtmisha/functional'
import type {
  ChartTreemapSimpleTile,
  ChartTreemapSimpleTileSlotProps
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartTreemapSimpleComponents = {
  // No child components required
}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartTreemapSimpleEmits = {
  /** Fired when a treemap tile is clicked or activated via keyboard / Вызывается при выборе прямоугольника treemap */
  select: [tile: ChartTreemapSimpleTile]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartTreemapSimpleExpose {
  /** Updates the uncontrolled active tile index / Обновляет неуправляемый индекс активной плитки */
  setActiveIndex(index: number | undefined): void
  /** Returns the currently active tile index / Возвращает индекс текущей активной плитки */
  getActiveIndex(): number | undefined
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartTreemapSimpleSlots {
  /** Custom tile content slot / Пользовательский слот содержимого плитки */
  tile?(props: ChartTreemapSimpleTileSlotProps): any
  /** Custom empty state slot / Пользовательский слот пустого состояния */
  empty?(props: Record<string, never>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartTreemapSimpleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  canvas: string
  tile: string
  tileLabel: string
  tileValue: string
  empty: string
  emptyGrid: string
  emptyLabel: string
  // :classes [!] System label / Системная метка
}
