import { type TimelinePropsBasic, defaultsTimeline } from '@dxtmisha/constructor/Timeline'
import type { IconProps } from '../Icon'

export const propsValues = {
  // :values [!] System label / Системная метка
  direction: ['vertical', 'horizontal'],
  align: ['start', 'alternate', 'end'],
  size: ['sm', 'md'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  direction?: 'vertical' | 'horizontal'
  align?: 'start' | 'alternate' | 'end'
  compact?: boolean
  size?: 'sm' | 'md'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type TimelineProps = TimelinePropsBasic<IconProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsTimeline,
  ...{
    // :default [!] System label / Системная метка
    direction: 'vertical',
    align: 'start',
    size: 'md'
    // :default [!] System label / Системная метка
  }
}
