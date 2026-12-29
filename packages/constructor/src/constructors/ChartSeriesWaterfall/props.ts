import type {
  ChartDataList,
  ChartScalePropsInclude,
  ChartVisibilityMode
} from '../../types/chartTypes'

/** ChartSeriesWaterfall design token properties / Свойства дизайн-токенов ChartSeriesWaterfall */
type ChartSeriesWaterfallPropsToken = {
  // :type [!] System label / Системная метка
  barStyle?: 'filled' | 'tinted' | 'gradient'
  coloredLabel?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSeriesWaterfall component / Базовые свойства компонента ChartSeriesWaterfall */
export type ChartSeriesWaterfallPropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Series display label for legend and tooltip / Отображаемая подпись серии для легенды и подсказки */
  label?: string
  /** Sequential delta points (with optional `isTotal: true` for subtotal/total bars) / Последовательные точки изменений (с опциональным `isTotal: true` для итогов) */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Palette override for positive delta bars / Палитра для положительных изменений */
  palettePositive?: string
  /** Palette override for negative delta bars / Палитра для отрицательных изменений */
  paletteNegative?: string
  /** Palette override for total/subtotal bars / Палитра для итоговых столбцов */
  paletteTotal?: string
  /** Value label visibility mode / Режим отображения подписей значений */
  labelVisibility?: ChartVisibilityMode
  /** Explicit focused bar index / Явный индекс сфокусированного столбца */
  focusIndex?: number
  /** Maximum bar thickness in CSS pixels / Максимальная толщина столбца в пикселях CSS */
  maxSize?: number
  /** Bar corner radius in CSS pixels / Радиус скругления углов столбца в пикселях CSS */
  borderRadius?: number
  /** Show dashed bridge connectors linking consecutive waterfall bars / Отображать соединительные пунктирные линии между соседними столбцами */
  showConnectors?: boolean
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSeriesWaterfallProps = ChartSeriesWaterfallPropsBasic & ChartSeriesWaterfallPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSeriesWaterfall = {
  maxSize: 32,
  borderRadius: 4,
  showConnectors: true,
  ...{
    // :default [!] System label / Системная метка
    barStyle: 'filled'
    // :default [!] System label / Системная метка
  }
}
