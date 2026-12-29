import type { ConstrBind } from '@dxtmisha/functional'
import type { ChartSeriesHeatmapPropsBasic } from './props'

/**
 * Component inclusion contract for ChartSeriesHeatmap.
 *
 * Контракт подключения компонента ChartSeriesHeatmap.
 */
export type ChartSeriesHeatmapComponentInclude = {
  /** ChartSeriesHeatmap sub-component / Подкомпонент ChartSeriesHeatmap */
  chartSeriesHeatmap?: object
}

/**
 * Props inclusion contract for forwarding attributes to ChartSeriesHeatmap.
 *
 * Контракт свойств для проброса атрибутов в ChartSeriesHeatmap.
 */
export type ChartSeriesHeatmapPropsInclude<
  ChartSeriesHeatmap extends ChartSeriesHeatmapPropsBasic = ChartSeriesHeatmapPropsBasic
> = {
  /** Additional attributes passed to ChartSeriesHeatmap / Дополнительные атрибуты для ChartSeriesHeatmap */
  chartSeriesHeatmapAttrs?: ConstrBind<ChartSeriesHeatmap>
}

/** Computed geometry and styling metadata for a rendered heatmap cell / Вычисленная геометрия и стилизация ячейки тепловой карты */
export type ChartSeriesHeatmapCellItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** SVG rectangle X coordinate / Координата X прямоугольника SVG */
  x: number
  /** SVG rectangle Y coordinate / Координата Y прямоугольника SVG */
  y: number
  /** SVG rectangle width / Ширина прямоугольника SVG */
  width: number
  /** SVG rectangle height / Высота прямоугольника SVG */
  height: number
  /** SVG corner radius / Радиус скругления углов SVG */
  radius: number
  /** Center horizontal CSS percentage / Процентная координата X центра */
  percentX: `${number}%`
  /** Center vertical CSS percentage / Процентная координата Y центра */
  percentY: `${number}%`
  /** Normalized fill opacity representing intensity / Нормализованная прозрачность заливки, отражающая интенсивность */
  fillOpacity: number
  /** Formatted display value / Отформатированное значение */
  label: string
  /** Whether the cell is focused / Находится ли ячейка в фокусе */
  isFocus: boolean
  /** Explicit label visibility override / Явное переопределение видимости подписи */
  showLabel?: boolean
  /** Optional individual cell palette override / Необязательная индивидуальная палитра ячейки */
  palette?: string
  /** Raw SVG primary value for hit-testing / Исходная координата по основной оси для hit-testing */
  valueByAxis: number
}

/** Computed label descriptor rendered centered over a heatmap cell / Описание подписи значения по центру ячейки */
export type ChartSeriesHeatmapLabelItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Display label text / Текст подписи */
  label: string
  /** Horizontal CSS percentage / Процентная координата X */
  percentX: `${number}%`
  /** Vertical CSS percentage / Процентная координата Y */
  percentY: `${number}%`
  /** Whether label has overlap priority / Имеет ли подпись приоритет при коллизиях */
  priority: boolean
  /** Optional individual cell palette override / Необязательная индивидуальная палитра ячейки */
  palette?: string
}
