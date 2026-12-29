import type { ChartLegendItem } from '../../types/chartTypes'
import type { TextChartLegendPropsInclude } from '../../types/textTypes'

/** ChartLegend design token properties / Свойства дизайн-токенов ChartLegend */
type ChartLegendPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartLegend component / Базовые свойства компонента ChartLegend */
export type ChartLegendPropsBasic = TextChartLegendPropsInclude & {
  /** Explicit legend entries overriding injected Chart series / Явный список элементов легенды */
  items?: readonly ChartLegendItem[]
  /** Accessible label describing the legend list / Доступная подпись списка легенды */
  ariaLabel?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartLegendProps = ChartLegendPropsBasic & ChartLegendPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartLegend = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
