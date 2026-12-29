import { type ChartRadarSimplePropsBasic, defaultsChartRadarSimple } from '@dxtmisha/constructor/ChartRadarSimple'

export const propsValues = {
  // :values [!] System label / Системная метка
  gridShape: ['polygon', 'circle'],
  areaStyle: ['tinted', 'soft', 'none'],
  legendPosition: ['bottom', 'right'],
  adaptive: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
  container: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  gridShape?: 'polygon' | 'circle'
  areaStyle?: 'tinted' | 'soft' | 'none'
  legendPosition?: 'bottom' | 'right'
  adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl'
  container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChartRadarSimpleProps = ChartRadarSimplePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChartRadarSimple,
  ...{
    // :default [!] System label / Системная метка
    gridShape: 'polygon',
    areaStyle: 'tinted',
    legendPosition: 'bottom',
    adaptive: 'compactSm'
    // :default [!] System label / Системная метка
  }
}
