import { type ChartSeriesLollipopPropsBasic, defaultsChartSeriesLollipop } from '@dxtmisha/constructor/ChartSeriesLollipop'

export const propsValues = {
  // :values [!] System label / Системная метка
  pointStyle: ['filled', 'tinted', 'outlined'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  pointStyle?: 'filled' | 'tinted' | 'outlined'
  coloredLabel?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartSeriesLollipopProps = ChartSeriesLollipopPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartSeriesLollipop,
  ...{
    // :default [!] System label / Системная метка
    pointStyle: 'filled'
    // :default [!] System label / Системная метка
  }
}
