import { type CartItemPropsBasic, defaultsCartItem } from '@dxtmisha/constructor/CartItem'

import type { ButtonProps } from '../Button'
import type { CellProps } from '../Cell'
import type { CheckboxProps } from '../Checkbox'
import type { IconProps } from '../Icon'
import type { ImageProps } from '../Image'
import type { PriceProps } from '../Price'
import type { QuantityProps } from '../Quantity'

export const propsValues = {
  // :values [!] System label / Системная метка
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  compact?: boolean
  disabled?: boolean
  readonly?: boolean
  selected?: boolean
  unavailable?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CartItemProps = CartItemPropsBasic<
  ButtonProps,
  CellProps,
  CheckboxProps,
  IconProps,
  ImageProps,
  PriceProps,
  QuantityProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsCartItem,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
