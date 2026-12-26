import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartLegendItem } from '../../types/chartTypes'
import type { ChartLegendPropsBasic } from './props'

export type { ChartLegendItem }

/** Slot props provided to ChartLegend item slot / Свойства слота элемента ChartLegend */
export type ChartLegendItemSlotProps = {
  /** Legend item data / Данные элемента легенды */
  item: ChartLegendItem
  /** Item index / Индекс элемента */
  index: number
}

/** Component registry inclusion contract for ChartLegend / Контракт подключения компонента ChartLegend */
export type ChartLegendComponentInclude = {
  /** ChartLegend component / Компонент легенды графика ChartLegend */
  chartLegend?: object
}

/** Properties inclusion contract for ChartLegend / Контракт свойств для включения ChartLegend */
export type ChartLegendPropsInclude<
  ChartLegend extends ChartLegendPropsBasic = ChartLegendPropsBasic
> = {
  /** Additional attributes passed to ChartLegend / Дополнительные атрибуты для ChartLegend */
  chartLegendAttrs?: ConstrBind<ChartLegend>
}
