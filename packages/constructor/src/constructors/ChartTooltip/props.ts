import type { ChartAxisDirection, ChartTooltipItem } from '../../types/chartTypes'

/** ChartTooltip design token properties / Свойства дизайн-токенов ChartTooltip */
type ChartTooltipPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartTooltip component / Базовые свойства компонента ChartTooltip */
export type ChartTooltipPropsBasic = {
  /** Explicit tooltip entries overriding injected context items / Явные элементы подсказки */
  items?: readonly ChartTooltipItem[]
  /** Explicit horizontal position in pixels / Явная горизонтальная позиция в пикселях */
  x?: number
  /** Explicit vertical position in pixels / Явная вертикальная позиция в пикселях */
  y?: number
  /** Explicit visibility override / Явное переопределение видимости */
  open?: boolean
  /** Orientation affecting tooltip offset direction / Ориентация, влияющая на смещение подсказки */
  direction?: ChartAxisDirection
  /** Disabled state override / Переопределение отключённого состояния */
  disabled?: boolean
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartTooltipProps = ChartTooltipPropsBasic & ChartTooltipPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartTooltip = {
  open: undefined,
  disabled: undefined,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
