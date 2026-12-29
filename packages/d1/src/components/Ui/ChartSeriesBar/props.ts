import { type ChartSeriesBarPropsBasic, defaultsChartSeriesBar } from '@dxtmisha/constructor/ChartSeriesBar'

export const propsValues = {
  // :values [!] System label / Системная метка
  barStyle: ['filled', 'tinted', 'gradient'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  barStyle?: 'filled' | 'tinted' | 'gradient'
  coloredLabel?: boolean
  showConnectors?: boolean
  overlaid?: boolean
  floating?: boolean
  showTrack?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartSeriesBarProps = ChartSeriesBarPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartSeriesBar,
  ...{
    // :default [!] System label / Системная метка
    barStyle: 'filled',
    coloredLabel: true
    // :default [!] System label / Системная метка
  }
}
