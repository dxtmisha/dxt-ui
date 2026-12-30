import { type InputAddressPropsBasic, defaultsInputAddress } from '@dxtmisha/constructor/InputAddress'

import type { ButtonProps } from '../Button'
import type { FieldProps } from '../Field'
import type { FieldCounterProps } from '../FieldCounter'
import type { FieldLabelProps } from '../FieldLabel'
import type { FieldMessageProps } from '../FieldMessage'
import type { IconProps } from '../Icon'
import type { MenuProps } from '../Menu'
import type { ProgressProps } from '../Progress'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type InputAddressProps = InputAddressPropsBasic<
  IconProps,
  FieldProps,
  FieldLabelProps,
  FieldMessageProps,
  FieldCounterProps,
  ProgressProps,
  MenuProps,
  ButtonProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsInputAddress,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
