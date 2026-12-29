import { type ChartSeriesScatterPropsBasic, defaultsChartSeriesScatter } from '@dxtmisha/constructor/ChartSeriesScatter'

export const propsValues = {
  // :values [!] System label / Системная метка
  pointStyle: ['filled', 'tinted', 'outlined'],
  shape: ['circle', 'square', 'diamond', 'triangle'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  pointStyle?: 'filled' | 'tinted' | 'outlined'
  shape?: 'circle' | 'square' | 'diamond' | 'triangle'
  coloredLabel?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartSeriesScatterProps = ChartSeriesScatterPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartSeriesScatter,
  ...{
    // :default [!] System label / Системная метка
    pointStyle: 'filled',
    shape: 'circle'
    // :default [!] System label / Системная метка
  }
}
