import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartReferenceLinePropsBasic } from './props'

/** Rendered guideline item metadata / Метаданные отображаемой линии-направляющей */
export type ChartReferenceLineRenderedItem = {
  /** Stable VNode key / Стабильный ключ VNode */
  key: string
  /** CSS percentage position along the Y axis / Процентная позиция по оси Y */
  percentY: `${number}%`
  /** Optional display label / Необязательная подпись */
  label?: string
}

/** Component registry inclusion contract for ChartReferenceLine / Контракт подключения компонента ChartReferenceLine */
export type ChartReferenceLineComponentInclude = {
  /** ChartReferenceLine component / Компонент линии-направляющей ChartReferenceLine */
  chartReferenceLine?: object
}

/** Properties inclusion contract for ChartReferenceLine / Контракт свойств для включения ChartReferenceLine */
export type ChartReferenceLinePropsInclude<
  ChartReferenceLine extends ChartReferenceLinePropsBasic = ChartReferenceLinePropsBasic
> = {
  /** Additional attributes passed to ChartReferenceLine / Дополнительные атрибуты для ChartReferenceLine */
  chartReferenceLineAttrs?: ConstrBind<ChartReferenceLine>
}
