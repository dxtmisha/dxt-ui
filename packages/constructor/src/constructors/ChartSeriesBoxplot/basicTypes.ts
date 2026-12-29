import type { ConstrBind } from '@dxtmisha/functional'
import type { ChartSeriesBoxplotPropsBasic } from './props'

/**
 * Component inclusion contract for ChartSeriesBoxplot.
 *
 * Контракт подключения компонента ChartSeriesBoxplot.
 */
export type ChartSeriesBoxplotComponentInclude = {
  /** ChartSeriesBoxplot sub-component / Подкомпонент ChartSeriesBoxplot */
  chartSeriesBoxplot?: object
}

/**
 * Props inclusion contract for forwarding attributes to ChartSeriesBoxplot.
 *
 * Контракт свойств для проброса атрибутов в ChartSeriesBoxplot.
 */
export type ChartSeriesBoxplotPropsInclude<
  ChartSeriesBoxplot extends ChartSeriesBoxplotPropsBasic = ChartSeriesBoxplotPropsBasic
> = {
  /** Additional attributes passed to ChartSeriesBoxplot / Дополнительные атрибуты для ChartSeriesBoxplot */
  chartSeriesBoxplotAttrs?: ConstrBind<ChartSeriesBoxplot>
}

/** SVG coordinate of a single boxplot outlier point / SVG-координата одного выброса boxplot */
export type ChartSeriesBoxplotOutlierItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Circle center X / Центр круга X */
  cx: number
  /** Circle center Y / Центр круга Y */
  cy: number
  /** Circle radius / Радиус круга */
  r: number
}

/** Computed SVG geometry for a single box-and-whisker item / Вычисленная SVG-геометрия одного элемента boxplot */
export type ChartSeriesBoxplotItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Lower whisker line [x1, y1, x2, y2] / Нижний ус [x1, y1, x2, y2] */
  lowerWhisker: readonly [number, number, number, number]
  /** Upper whisker line [x1, y1, x2, y2] / Верхний ус [x1, y1, x2, y2] */
  upperWhisker: readonly [number, number, number, number]
  /** Lower whisker cap [x1, y1, x2, y2] / Засечка нижнего уса */
  lowerCap: readonly [number, number, number, number]
  /** Upper whisker cap [x1, y1, x2, y2] / Засечка верхнего уса */
  upperCap: readonly [number, number, number, number]
  /** IQR box X / Координата X ящика IQR */
  boxX: number
  /** IQR box Y / Координата Y ящика IQR */
  boxY: number
  /** IQR box width / Ширина ящика IQR */
  boxWidth: number
  /** IQR box height / Высота ящика IQR */
  boxHeight: number
  /** IQR box corner radius / Радиус скругления ящика */
  radius: number
  /** Median line [x1, y1, x2, y2] / Линия медианы */
  medianLine: readonly [number, number, number, number]
  /** Outlier circle markers / Маркеры выбросов */
  outliers: ChartSeriesBoxplotOutlierItem[]
  /** Whether the box is focused / Находится ли элемент в фокусе */
  isFocus: boolean
  /** Optional individual item palette override / Необязательная индивидуальная палитра элемента */
  palette?: string
  /** Primary SVG coordinate value for hit-testing / Координата по основной оси для hit-testing */
  valueByAxis: number
}
