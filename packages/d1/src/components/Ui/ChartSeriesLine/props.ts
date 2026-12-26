import { type ChartSeriesLinePropsBasic, defaultsChartSeriesLine } from '@dxtmisha/constructor/ChartSeriesLine'

export const propsValues = {
  // :values [!] System label / Системная метка
  variant: ['default', 'muted', 'ghost', 'subtle', 'solid'],
  lineSize: ['sm', 'md', 'lg', 'xl'],
  lineStyle: ['solid', 'dashed', 'dotted'],
  curve: ['smooth', 'linear'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  variant?: 'default' | 'muted' | 'ghost' | 'subtle' | 'solid'
  lineSize?: 'sm' | 'md' | 'lg' | 'xl'
  lineStyle?: 'solid' | 'dashed' | 'dotted'
  mutedStroke?: boolean
  curve?: 'smooth' | 'linear'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartSeriesLineProps = ChartSeriesLinePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartSeriesLine,
  ...{
    // :default [!] System label / Системная метка
    variant: 'default',
    lineSize: 'md',
    lineStyle: 'solid',
    curve: 'smooth'
    // :default [!] System label / Системная метка
  }
}
