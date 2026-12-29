import type { ConstrBind } from '@dxtmisha/functional'
import type { ChartSeriesWaterfallPropsBasic } from './props'

/**
 * Component inclusion contract for ChartSeriesWaterfall.
 *
 * Контракт подключения компонента ChartSeriesWaterfall.
 */
export type ChartSeriesWaterfallComponentInclude = {
  /** ChartSeriesWaterfall sub-component / Подкомпонент ChartSeriesWaterfall */
  chartSeriesWaterfall?: object
}

/**
 * Props inclusion contract for forwarding attributes to ChartSeriesWaterfall.
 *
 * Контракт свойств для проброса атрибутов в ChartSeriesWaterfall.
 */
export type ChartSeriesWaterfallPropsInclude<
  ChartSeriesWaterfall extends ChartSeriesWaterfallPropsBasic = ChartSeriesWaterfallPropsBasic
> = {
  /** Additional attributes passed to ChartSeriesWaterfall / Дополнительные атрибуты для ChartSeriesWaterfall */
  chartSeriesWaterfallAttrs?: ConstrBind<ChartSeriesWaterfall>
}

/** Semantic status for a single waterfall bar / Семантический статус столбца каскадного графика */
export type ChartSeriesWaterfallStatus = 'positive' | 'negative' | 'total'

/** Computed SVG geometry for a single waterfall bar / Вычисленная SVG-геометрия столбца каскадного графика */
export type ChartSeriesWaterfallItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Semantic status (`positive` / `negative` / `total`) / Семантический статус */
  status: ChartSeriesWaterfallStatus
  /** SVG rectangle X / Координата X столбца */
  x: number
  /** SVG rectangle Y / Координата Y столбца */
  y: number
  /** SVG rectangle width / Ширина столбца */
  width: number
  /** SVG rectangle height / Высота столбца */
  height: number
  /** Corner radius / Радиус скругления углов */
  radius: number
  /** End coordinate along value axis in SVG units (used for connectors) / Координата конца шага по оси значений (для коннекторов) */
  endValueCoord: number
  /** Label horizontal CSS percentage / Процентная координата X подписи */
  percentX: `${number}%`
  /** Label vertical CSS percentage / Процентная координата Y подписи */
  percentY: `${number}%`
  /** Formatted delta or total display label / Отформатированная подпись дельты или итога */
  label: string
  /** Whether bar is focused / Находится ли столбец в фокусе */
  isFocus: boolean
  /** Explicit label visibility override / Явное переопределение видимости подписи */
  showLabel?: boolean
  /** Optional individual bar palette override / Необязательная индивидуальная палитра столбца */
  palette?: string
  /** Primary SVG value for hit-testing / Координата по основной оси для hit-testing */
  valueByAxis: number
}

/** Computed connector line between consecutive waterfall bars / Соединительная линия между соседними столбцами waterfall */
export type ChartSeriesWaterfallConnectorItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Line start X / Начало линии X */
  x1: number
  /** Line start Y / Начало линии Y */
  y1: number
  /** Line end X / Конец линии X */
  x2: number
  /** Line end Y / Конец линии Y */
  y2: number
}

/** Computed value label item for ChartSeriesWaterfall / Подпись значения столбца ChartSeriesWaterfall */
export type ChartSeriesWaterfallLabelItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Semantic status / Семантический статус */
  status: ChartSeriesWaterfallStatus
  /** Display text / Текст подписи */
  label: string
  /** Horizontal CSS percentage / Процентная координата X */
  percentX: `${number}%`
  /** Vertical CSS percentage / Процентная координата Y */
  percentY: `${number}%`
  /** Whether label has overlap priority / Имеет ли подпись приоритет при коллизиях */
  priority: boolean
  /** Optional individual palette override / Необязательная индивидуальная палитра */
  palette?: string
}
