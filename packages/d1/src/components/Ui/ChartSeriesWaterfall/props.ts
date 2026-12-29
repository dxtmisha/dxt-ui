import { type ChartSeriesWaterfallPropsBasic, defaultsChartSeriesWaterfall } from '@dxtmisha/constructor/ChartSeriesWaterfall'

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
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartSeriesWaterfallProps = ChartSeriesWaterfallPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartSeriesWaterfall,
  ...{
    // :default [!] System label / Системная метка
    barStyle: 'filled'
    // :default [!] System label / Системная метка
  }
}
