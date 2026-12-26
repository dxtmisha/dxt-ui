import type { ChartScalePropsInclude } from '../../types/chartTypes'
import type { ChartAxisInputItem } from './basicTypes'

/** ChartAxis design token properties / Свойства дизайн-токенов ChartAxis */
type ChartAxisPropsToken = {
  // :type [!] System label / Системная метка
  axis?: 'x' | 'y'
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartAxis component / Базовые свойства компонента ChartAxis */
export type ChartAxisPropsBasic = ChartScalePropsInclude & {
  /** Explicit precomputed tick items overriding context ticks / Явный список элементов оси, переопределяющий деления контекста */
  items?: readonly ChartAxisInputItem[]
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartAxisProps = ChartAxisPropsBasic & ChartAxisPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartAxis = {
  isSumX: undefined,
  isSumY: undefined,
  ...{
    // :default [!] System label / Системная метка
    axis: 'x'
    // :default [!] System label / Системная метка
  }
}
