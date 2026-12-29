import { type ChartGaugeSimplePropsBasic, defaultsChartGaugeSimple } from '@dxtmisha/constructor/ChartGaugeSimple'

export const propsValues = {
  // :values [!] System label / Системная метка
  shape: ['arch', 'semicircle', 'circle'],
  legendPosition: ['bottom', 'right'],
  adaptive: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
  container: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  shape?: 'arch' | 'semicircle' | 'circle'
  legendPosition?: 'bottom' | 'right'
  adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl'
  container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartGaugeSimpleProps = ChartGaugeSimplePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartGaugeSimple,
  ...{
    // :default [!] System label / Системная метка
    shape: 'arch',
    legendPosition: 'right',
    adaptive: 'compactSm'
    // :default [!] System label / Системная метка
  }
}
