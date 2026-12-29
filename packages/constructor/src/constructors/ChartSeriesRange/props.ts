import type {
  ChartDataList,
  ChartLineCurve,
  ChartScalePropsInclude
} from '../../types/chartTypes'

/** ChartSeriesRange design token properties / Свойства дизайн-токенов ChartSeriesRange */
type ChartSeriesRangePropsToken = {
  // :type [!] System label / Системная метка
  areaStyle?: 'tinted' | 'soft' | 'gradient' | 'filled'
  lineStyle?: 'solid' | 'dashed' | 'dotted'
  showBoundaries?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSeriesRange component / Базовые свойства компонента ChartSeriesRange */
export type ChartSeriesRangePropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Series display label for legend and tooltip / Отображаемая подпись серии для легенды и подсказки */
  label?: string
  /** Series data points with `[min, max]` range tuples on the value axis / Точки данных серии с кортежами диапазона `[min, max]` */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Curve interpolation mode for the upper and lower band boundaries / Режим интерполяции верхней и нижней границ полосы */
  curve?: ChartLineCurve
  /** Connect null data gaps with continuous band segments instead of splitting / Соединять пропуски (null) непрерывной полосой вместо разрыва */
  connectNulls?: boolean
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSeriesRangeProps = ChartSeriesRangePropsBasic & ChartSeriesRangePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSeriesRange = {
  curve: 'smooth',
  ...{
    // :default [!] System label / Системная метка
    areaStyle: 'tinted',
    lineStyle: 'solid'
    // :default [!] System label / Системная метка
  }
}
