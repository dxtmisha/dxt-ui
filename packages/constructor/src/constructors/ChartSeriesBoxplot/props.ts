import type {
  ChartDataList,
  ChartScalePropsInclude
} from '../../types/chartTypes'

/** ChartSeriesBoxplot design token properties / Свойства дизайн-токенов ChartSeriesBoxplot */
type ChartSeriesBoxplotPropsToken = {
  // :type [!] System label / Системная метка
  boxStyle?: 'tinted' | 'filled' | 'outlined'
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSeriesBoxplot component / Базовые свойства компонента ChartSeriesBoxplot */
export type ChartSeriesBoxplotPropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Series display label for legend and tooltip / Отображаемая подпись серии для легенды и подсказки */
  label?: string
  /** Statistical data points with `min`, `q1`, `median`, `q3`, `max`, and optional `outliers` / Статистические точки с `min`, `q1`, `median`, `q3`, `max` и опциональными `outliers` */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Explicit focused box index / Явный индекс сфокусированного элемента */
  focusIndex?: number
  /** Maximum IQR box thickness in CSS pixels / Максимальная ширина ящика IQR в пикселях CSS */
  maxSize?: number
  /** Corner radius of IQR box in CSS pixels / Радиус скругления ящика IQR в пикселях CSS */
  borderRadius?: number
  /** Whisker and outline stroke width in CSS pixels / Толщина линий усов и обводки в пикселях CSS */
  strokeWidth?: number
  /** Whether to render outlier points beyond whiskers / Отображать ли точки выбросов за пределами усов */
  showOutliers?: boolean
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSeriesBoxplotProps = ChartSeriesBoxplotPropsBasic & ChartSeriesBoxplotPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSeriesBoxplot = {
  maxSize: 28,
  borderRadius: 3,
  strokeWidth: 1.5,
  showOutliers: true,
  ...{
    // :default [!] System label / Системная метка
    boxStyle: 'tinted'
    // :default [!] System label / Системная метка
  }
}
