import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartPropsBasic } from './props'

export * from '../../types/chartTypes'

/** Component registry inclusion contract for Chart / Контракт подключения компонента Chart */
export type ChartComponentInclude = {
  /** Master Chart component / Главный компонент графика Chart */
  chart?: object
}

/** Properties inclusion contract for Chart / Контракт свойств для включения Chart */
export type ChartPropsInclude<
  Chart extends ChartPropsBasic = ChartPropsBasic
> = {
  /** Additional attributes passed to Chart / Дополнительные атрибуты для Chart */
  chartAttrs?: ConstrBind<Chart>
}
