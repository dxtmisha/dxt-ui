import type { ChartScalePropsInclude, ChartVisibilityAxis } from '../../types/chartTypes'

/** ChartGrid design token properties / Свойства дизайн-токенов ChartGrid */
type ChartGridPropsToken = {
  // :type [!] System label / Системная метка
  dasharray?: boolean
  directionLineLower?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartGrid component / Базовые свойства компонента ChartGrid */
export type ChartGridPropsBasic = Omit<ChartScalePropsInclude, 'direction'> & {
  /** Visibility selector for X and Y grid lines / Селектор видимости линий сетки по осям X и Y */
  directionLine?: ChartVisibilityAxis
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartGridProps = ChartGridPropsBasic & ChartGridPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartGrid = {
  dasharray: undefined,
  directionLineLower: undefined,
  isSumX: undefined,
  isSumY: undefined,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
