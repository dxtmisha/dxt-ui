import { type ChartSeriesCandlestickPropsBasic, defaultsChartSeriesCandlestick } from '@dxtmisha/constructor/ChartSeriesCandlestick'

export const propsValues = {
  // :values [!] System label / Системная метка
  candleStyle: ['filled', 'hollow'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  candleStyle?: 'filled' | 'hollow'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartSeriesCandlestickProps = ChartSeriesCandlestickPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartSeriesCandlestick,
  ...{
    // :default [!] System label / Системная метка
    candleStyle: 'filled'
    // :default [!] System label / Системная метка
  }
}
