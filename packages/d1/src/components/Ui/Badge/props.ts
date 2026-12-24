import { type BadgePropsBasic, defaultsBadge } from '@dxtmisha/constructor/Badge'

import type { IconProps } from '../Icon'

export const propsValues = {
  // :values [!] System label / Системная метка
  overlap: ['rectangular', 'circular', 'static'],
  vertical: ['top', 'center', 'bottom'],
  horizontal: ['right', 'center', 'left'],
  size: ['sm', 'md', 'lg'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  selected?: boolean
  hide?: boolean
  dot?: boolean
  inverse?: boolean
  inverseContrast?: boolean
  overlap?: 'rectangular' | 'circular' | 'static'
  vertical?: 'top' | 'center' | 'bottom'
  horizontal?: 'right' | 'center' | 'left'
  primary?: boolean
  secondary?: boolean
  outline?: boolean
  size?: 'sm' | 'md' | 'lg'
  blur?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type BadgeProps = BadgePropsBasic<IconProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsBadge,
  ...{
    // :default [!] System label / Системная метка
    overlap: 'rectangular',
    vertical: 'top',
    horizontal: 'right',
    primary: true,
    size: 'md'
    // :default [!] System label / Системная метка
  }
}
