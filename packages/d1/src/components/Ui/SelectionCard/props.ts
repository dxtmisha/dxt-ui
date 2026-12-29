import { type SelectionCardPropsBasic, defaultsSelectionCard } from '@dxtmisha/constructor/SelectionCard'
import type { BadgeProps } from '../Badge'
import type { IconProps } from '../Icon'
import type { ImageProps } from '../Image'

export const propsValues = {
  // :values [!] System label / Системная метка
  indicatorPosition: ['start', 'end'],
  size: ['sm', 'md', 'lg'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  indicatorPosition?: 'start' | 'end'
  horizontal?: boolean
  compact?: boolean
  block?: boolean
  disabled?: boolean
  readonly?: boolean
  invalid?: boolean
  size?: 'sm' | 'md' | 'lg'
  roundedFull?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type SelectionCardProps = SelectionCardPropsBasic<IconProps, ImageProps, BadgeProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsSelectionCard,
  ...{
    // :default [!] System label / Системная метка
    indicatorPosition: 'start',
    size: 'md'
    // :default [!] System label / Системная метка
  }
}
