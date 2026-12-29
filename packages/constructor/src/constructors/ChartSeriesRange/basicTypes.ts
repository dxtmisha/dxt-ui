import type { ConstrBind } from '@dxtmisha/functional'
import type { ChartSeriesRangePropsBasic } from './props'

/**
 * Component inclusion contract for ChartSeriesRange.
 *
 * Контракт подключения компонента ChartSeriesRange.
 */
export type ChartSeriesRangeComponentInclude = {
  /** ChartSeriesRange sub-component / Подкомпонент ChartSeriesRange */
  chartSeriesRange?: object
}

/**
 * Props inclusion contract for forwarding attributes to ChartSeriesRange.
 *
 * Контракт свойств для проброса атрибутов в ChartSeriesRange.
 */
export type ChartSeriesRangePropsInclude<
  ChartSeriesRange extends ChartSeriesRangePropsBasic = ChartSeriesRangePropsBasic
> = {
  /** Additional attributes passed to ChartSeriesRange / Дополнительные атрибуты для ChartSeriesRange */
  chartSeriesRangeAttrs?: ConstrBind<ChartSeriesRange>
}
