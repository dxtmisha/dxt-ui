import { type QuantityPropsBasic, defaultsQuantity } from '@dxtmisha/constructor/Quantity'

import type { ButtonProps } from '../Button'
import type { FormattedNumberProps } from '../FormattedNumber'
import type { IconProps } from '../Icon'
import type { MaskProps } from '../Mask'

export const propsValues = {
  // :values [!] System label / Системная метка
  size: ['sm', 'md', 'lg'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  alwaysOpen?: boolean
  editable?: boolean
  block?: boolean
  size?: 'sm' | 'md' | 'lg'
  roundedFull?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type QuantityProps = QuantityPropsBasic<
  ButtonProps,
  FormattedNumberProps,
  IconProps,
  MaskProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsQuantity,
  ...{
    // :default [!] System label / Системная метка
    size: 'md'
    // :default [!] System label / Системная метка
  }
}
