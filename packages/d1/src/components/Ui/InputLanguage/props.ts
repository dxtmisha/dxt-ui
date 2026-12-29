import { type InputLanguagePropsBasic, defaultsInputLanguage } from '@dxtmisha/constructor/InputLanguage'

import type { IconProps } from '../Icon'
import type { FieldProps } from '../Field'
import type { FieldLabelProps } from '../FieldLabel'
import type { FieldMessageProps } from '../FieldMessage'
import type { FieldCounterProps } from '../FieldCounter'
import type { ProgressProps } from '../Progress'
import type { MenuProps } from '../Menu'
import type { SelectValueProps } from '../SelectValue'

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
export type InputLanguageProps = InputLanguagePropsBasic<
  IconProps,
  FieldProps,
  FieldLabelProps,
  FieldMessageProps,
  FieldCounterProps,
  ProgressProps,
  MenuProps,
  SelectValueProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsInputLanguage,
  iconArrowDown: {
    icon: 'keyboard_arrow_down',
    rect: false,
    rounded: 'full'
  },
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
