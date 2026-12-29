import type {
  ChartDataList,
  ChartScalePropsInclude,
  ChartVisibilityMode
} from '../../types/chartTypes'

/** ChartSeriesHeatmap design token properties / Свойства дизайн-токенов ChartSeriesHeatmap */
type ChartSeriesHeatmapPropsToken = {
  // :type [!] System label / Системная метка
  coloredLabel?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSeriesHeatmap component / Базовые свойства компонента ChartSeriesHeatmap */
export type ChartSeriesHeatmapPropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Series display label for legend and tooltip / Отображаемая подпись серии для легенды и подсказки */
  label?: string
  /** Matrix data points with `x`, `y`, and intensity `value` (or `size`) / Матричные точки данных с `x`, `y` и интенсивностью `value` (или `size`) */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Cell value label visibility mode / Режим отображения подписей значений ячеек */
  labelVisibility?: ChartVisibilityMode
  /** Explicit focused cell index / Явный индекс сфокусированной ячейки */
  focusIndex?: number
  /** Minimum fill opacity for the lowest intensity cell (0..1) / Минимальная непрозрачность для минимального значения (0..1) */
  minOpacity?: number
  /** Maximum fill opacity for the highest intensity cell (0..1) / Максимальная непрозрачность для максимального значения (0..1) */
  maxOpacity?: number
  /** Gap between adjacent heatmap cells in CSS pixels / Зазор между соседними ячейками в пикселях CSS */
  cellGap?: number
  /** Corner radius of heatmap cells in CSS pixels / Радиус скругления углов ячеек в пикселях CSS */
  cellRadius?: number
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSeriesHeatmapProps = ChartSeriesHeatmapPropsBasic & ChartSeriesHeatmapPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSeriesHeatmap = {
  minOpacity: 0.15,
  maxOpacity: 0.95,
  cellGap: 2,
  cellRadius: 4,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
