import { type ChartStackedSimplePropsBasic, defaultsChartStackedSimple } from '@dxtmisha/constructor/ChartStackedSimple'

export const propsValues = {
  // :values [!] System label / Системная метка
  size: ['sm', 'md', 'lg'],
  adaptive: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
  container: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  size?: 'sm' | 'md' | 'lg'
  adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl'
  container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartStackedSimpleProps = ChartStackedSimplePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartStackedSimple,
  ...{
    // :default [!] System label / Системная метка
    size: 'md',
    adaptive: 'compactSm'
    // :default [!] System label / Системная метка
  }
}
