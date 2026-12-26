import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartTooltipItem } from '../../types/chartTypes'
import type { ChartTooltipPropsBasic } from './props'

export type { ChartTooltipItem }

/** Slot props provided to ChartTooltip item slot / Свойства слота элемента ChartTooltip */
export type ChartTooltipItemSlotProps = {
  /** Tooltip entry data / Данные элемента подсказки */
  item: ChartTooltipItem
  /** Item index / Индекс элемента */
  index: number
}

/** Component registry inclusion contract for ChartTooltip / Контракт подключения компонента ChartTooltip */
export type ChartTooltipComponentInclude = {
  /** ChartTooltip component / Компонент подсказки графика ChartTooltip */
  chartTooltip?: object
}

/** Properties inclusion contract for ChartTooltip / Контракт свойств для включения ChartTooltip */
export type ChartTooltipPropsInclude<
  ChartTooltip extends ChartTooltipPropsBasic = ChartTooltipPropsBasic
> = {
  /** Additional attributes passed to ChartTooltip / Дополнительные атрибуты для ChartTooltip */
  chartTooltipAttrs?: ConstrBind<ChartTooltip>
}
