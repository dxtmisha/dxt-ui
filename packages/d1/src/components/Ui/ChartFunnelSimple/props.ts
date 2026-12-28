import { type ChartFunnelSimplePropsBasic, defaultsChartFunnelSimple } from '@dxtmisha/constructor/ChartFunnelSimple'

export const propsValues = {
  // :values [!] System label / Системная метка
  align: ['start', 'center'],
  adaptive: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
  container: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  align?: 'start' | 'center'
  adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl'
  container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartFunnelSimpleProps = ChartFunnelSimplePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartFunnelSimple,
  ...{
    // :default [!] System label / Системная метка
    align: 'center',
    adaptive: 'compactSm'
    // :default [!] System label / Системная метка
  }
}
