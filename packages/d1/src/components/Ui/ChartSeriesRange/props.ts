import { type ChartSeriesRangePropsBasic, defaultsChartSeriesRange } from '@dxtmisha/constructor/ChartSeriesRange'

export const propsValues = {
  // :values [!] System label / Системная метка
  areaStyle: ['tinted', 'soft', 'gradient', 'filled'],
  lineStyle: ['solid', 'dashed', 'dotted'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  areaStyle?: 'tinted' | 'soft' | 'gradient' | 'filled'
  lineStyle?: 'solid' | 'dashed' | 'dotted'
  showBoundaries?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartSeriesRangeProps = ChartSeriesRangePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartSeriesRange,
  ...{
    // :default [!] System label / Системная метка
    areaStyle: 'tinted',
    lineStyle: 'solid'
    // :default [!] System label / Системная метка
  }
}
