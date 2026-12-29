import type { ConstrBind } from '@dxtmisha/functional'

import type { ChartSeriesLinePropsBasic } from './props'

/** Single rendered point circle metadata for ChartSeriesLine / Метаданные одной точки для ChartSeriesLine */
export type ChartSeriesLinePointItem = {
  /** Stable VNode key / Стабильный ключ VNode */
  key: string
  /** SVG center X coordinate / Координата центра X в SVG */
  cx: number
  /** SVG center Y coordinate / Координата центра Y в SVG */
  cy: number
  /** CSS percentage X coordinate / Процентная координата X */
  percentX: `${number}%`
  /** CSS percentage Y coordinate / Процентная координата Y */
  percentY: `${number}%`
  /** Whether point is currently focused / Находится ли точка в фокусе */
  isFocus: boolean
  /** Whether point should be visible under pointVisibility mode / Видима ли точка согласно режиму pointVisibility */
  isVisible: boolean
  /** Optional individual point palette override / Необязательная индивидуальная палитра точки */
  palette?: string
}

/** Single rendered value label metadata for ChartSeriesLine / Метаданные одной подписи значения для ChartSeriesLine */
export type ChartSeriesLineLabelItem = {
  /** Stable VNode key / Стабильный ключ VNode */
  key: string
  /** Display label text / Текст подписи */
  label: string
  /** CSS percentage X coordinate / Процентная координата X */
  percentX: `${number}%`
  /** CSS percentage Y coordinate / Процентная координата Y */
  percentY: `${number}%`
  /** Whether label is an edge priority label / Является ли подпись приоритетной краевой */
  priority: boolean
  /** Whether label should be visible under labelVisibility mode / Видима ли подпись согласно режиму labelVisibility */
  isVisible: boolean
  /** Optional individual label palette override / Необязательная индивидуальная палитра подписи */
  palette?: string
}

/** Component registry inclusion contract for ChartSeriesLine / Контракт подключения компонента ChartSeriesLine */
export type ChartSeriesLineComponentInclude = {
  /** ChartSeriesLine component / Компонент линейного графика ChartSeriesLine */
  chartSeriesLine?: object
}

/** Properties inclusion contract for ChartSeriesLine / Контракт свойств для включения ChartSeriesLine */
export type ChartSeriesLinePropsInclude<
  ChartSeriesLine extends ChartSeriesLinePropsBasic = ChartSeriesLinePropsBasic
> = {
  /** Additional attributes passed to ChartSeriesLine / Дополнительные атрибуты для ChartSeriesLine */
  chartSeriesLineAttrs?: ConstrBind<ChartSeriesLine>
}
