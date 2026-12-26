import { type ChartAxisPropsBasic, defaultsChartAxis } from '@dxtmisha/constructor/ChartAxis'

export const propsValues = {
  // :values [!] System label / Системная метка
  axis: ['x', 'y']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  axis?: 'x' | 'y'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartAxisProps = ChartAxisPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartAxis,
  ...{
    // :default [!] System label / Системная метка
    axis: 'x'
    // :default [!] System label / Системная метка
  }
}
