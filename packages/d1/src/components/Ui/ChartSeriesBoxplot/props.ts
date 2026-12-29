import { type ChartSeriesBoxplotPropsBasic, defaultsChartSeriesBoxplot } from '@dxtmisha/constructor/ChartSeriesBoxplot'

export const propsValues = {
  // :values [!] System label / Системная метка
  boxStyle: ['tinted', 'filled', 'outlined'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  boxStyle?: 'tinted' | 'filled' | 'outlined'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartSeriesBoxplotProps = ChartSeriesBoxplotPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartSeriesBoxplot,
  ...{
    // :default [!] System label / Системная метка
    boxStyle: 'tinted'
    // :default [!] System label / Системная метка
  }
}
