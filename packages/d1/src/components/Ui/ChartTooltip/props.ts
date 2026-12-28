import { type ChartTooltipPropsBasic, defaultsChartTooltip } from '@dxtmisha/constructor/ChartTooltip'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartTooltipProps = ChartTooltipPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartTooltip,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
