import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartGridPropsBasic } from './props'

/** Single rendered SVG grid line definition / Определение одной отображаемой линии SVG-сетки */
export type ChartGridRenderedLine = {
  /** Stable VNode key / Стабильный ключ VNode */
  key: string
  /** Starting X coordinate / Начальная координата X */
  x1: `${number}%`
  /** Ending X coordinate / Конечная координата X */
  x2: `${number}%`
  /** Starting Y coordinate / Начальная координата Y */
  y1: `${number}%`
  /** Ending Y coordinate / Конечная координата Y */
  y2: `${number}%`
}

/** Component registry inclusion contract for ChartGrid / Контракт подключения компонента ChartGrid */
export type ChartGridComponentInclude = {
  /** ChartGrid component / Компонент сетки графика ChartGrid */
  chartGrid?: object
}

/** Properties inclusion contract for ChartGrid / Контракт свойств для включения ChartGrid */
export type ChartGridPropsInclude<
  ChartGrid extends ChartGridPropsBasic = ChartGridPropsBasic
> = {
  /** Additional attributes passed to ChartGrid / Дополнительные атрибуты для ChartGrid */
  chartGridAttrs?: ConstrBind<ChartGrid>
}
