import { type TagPropsBasic, defaultsTag } from '@dxtmisha/constructor/Tag'
import type { IconProps } from '../Icon'

export const propsValues = {
  // :values [!] System label / Системная метка
  size: ['sm', 'md', 'lg'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  dot?: boolean
  closable?: boolean
  hide?: boolean
  tonal?: boolean
  primary?: boolean
  outline?: boolean
  size?: 'sm' | 'md' | 'lg'
  roundedFull?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type TagProps = TagPropsBasic<IconProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsTag,
  ...{
    // :default [!] System label / Системная метка
    tonal: true,
    size: 'md'
    // :default [!] System label / Системная метка
  }
}
