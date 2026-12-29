import type { ConstrClass } from '@dxtmisha/functional'

import type { ChartFocusItem, ChartLegendItem } from '../../types/chartTypes'
import type { ChartAxisComponentInclude } from '../ChartAxis'
import type { ChartGridComponentInclude } from '../ChartGrid'
import type { ChartLegendComponentInclude } from '../ChartLegend'
import type { ChartReferenceLineComponentInclude } from '../ChartReferenceLine'
import type { ChartSeriesBarComponentInclude } from '../ChartSeriesBar'
import type { ChartSeriesBoxplotComponentInclude } from '../ChartSeriesBoxplot'
import type { ChartSeriesCandlestickComponentInclude } from '../ChartSeriesCandlestick'
import type { ChartSeriesHeatmapComponentInclude } from '../ChartSeriesHeatmap'
import type { ChartSeriesLineComponentInclude } from '../ChartSeriesLine'
import type { ChartSeriesLollipopComponentInclude } from '../ChartSeriesLollipop'
import type { ChartSeriesRangeComponentInclude } from '../ChartSeriesRange'
import type { ChartSeriesScatterComponentInclude } from '../ChartSeriesScatter'
import type { ChartSeriesWaterfallComponentInclude } from '../ChartSeriesWaterfall'
import type { ChartTooltipComponentInclude } from '../ChartTooltip'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartComponents = ChartAxisComponentInclude
  & ChartGridComponentInclude
  & ChartLegendComponentInclude
  & ChartReferenceLineComponentInclude
  & ChartSeriesBarComponentInclude
  & ChartSeriesBoxplotComponentInclude
  & ChartSeriesCandlestickComponentInclude
  & ChartSeriesHeatmapComponentInclude
  & ChartSeriesLineComponentInclude
  & ChartSeriesLollipopComponentInclude
  & ChartSeriesRangeComponentInclude
  & ChartSeriesScatterComponentInclude
  & ChartSeriesWaterfallComponentInclude
  & ChartTooltipComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartEmits = {
  /** Fired when active focus point changes / Вызывается при изменении активной точки фокуса */
  focusChange: [item: ChartFocusItem | undefined]
  /** Fired when a legend item is selected / Вызывается при выборе элемента легенды */
  legendSelect: [item: ChartLegendItem]
  /** Fired when a focused data point or bar is clicked or activated via Enter/Space / Вызывается при клике или активации (Enter/Space) точки или столбца */
  select: [item: ChartFocusItem]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartExpose {
  /** Forces immediate canvas size recalculation / Принудительно пересчитывает размер области графика */
  updateSize(): void
  /** Schedules label overlap collision recalculation / Планирует пересчёт пересечений подписей */
  updateOverlap(): void
  /** Returns currently focused point metadata / Возвращает данные текущей точки фокуса */
  getFocus(): ChartFocusItem | undefined
  /** Clears active point focus / Сбрасывает активный фокус */
  clearFocus(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartSlots {
  /** Custom series and overlays placed inside the chart canvas / Пользовательские серии и слои внутри области графика */
  default?(props: Record<string, never>): any
  /** Custom grid layer slot / Пользовательский слот слоя сетки */
  grid?(props: Record<string, never>): any
  /** Custom X-axis slot / Пользовательский слот оси X */
  axisX?(props: Record<string, never>): any
  /** Custom Y-axis slot / Пользовательский слот оси Y */
  axisY?(props: Record<string, never>): any
  /** Custom tooltip slot / Пользовательский слот подсказки */
  tooltip?(props: Record<string, never>): any
  /** Custom legend slot / Пользовательский слот легенды */
  legend?(props: Record<string, never>): any
  /** Custom empty state slot rendered when all series have no data / Пользовательский слот пустого состояния при отсутствии данных */
  empty?(props: Record<string, never>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  body: string
  top: string
  axisX: string
  axisY: string
  canvas: string
  empty: string
  emptyLine: string
  emptyLabel: string
  legend: string
  // :classes [!] System label / Системная метка
}
