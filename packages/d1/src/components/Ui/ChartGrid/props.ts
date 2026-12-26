import { type ChartGridPropsBasic, defaultsChartGrid } from '@dxtmisha/constructor/ChartGrid'

export const propsValues = {
  // :values [!] System label / Системная метка
  lineStyle: ['solid', 'dashed', 'dotted']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  lineStyle?: 'solid' | 'dashed' | 'dotted'
  showBaseline?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartGridProps = ChartGridPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartGrid,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
