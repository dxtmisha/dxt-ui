import { type ChartReferenceLinePropsBasic, defaultsChartReferenceLine } from '@dxtmisha/constructor/ChartReferenceLine'

export const propsValues = {
  // :values [!] System label / Системная метка
  lineStyle: ['solid', 'dashed', 'dotted'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  lineStyle?: 'solid' | 'dashed' | 'dotted'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartReferenceLineProps = ChartReferenceLinePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartReferenceLine,
  ...{
    // :default [!] System label / Системная метка
    lineStyle: 'dashed'
    // :default [!] System label / Системная метка
  }
}
