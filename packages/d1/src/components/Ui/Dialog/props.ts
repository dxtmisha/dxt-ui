import { type DialogPropsBasic, defaultsDialog } from '@dxtmisha/constructor/Dialog'

import type { WindowProps } from '../Window'
import type { BarsProps } from '../Bars'
import type { IconProps } from '../Icon'
import type { ImageProps } from '../Image'
import type { ButtonProps } from '../Button'
import type { ActionsProps } from '../Actions'

export const propsValues = {
  // :values [!] System label / Системная метка
  imagePosition: ['top', 'left', 'adaptiveSm', 'adaptiveMd', 'adaptiveLg', 'adaptiveXl', 'adaptive2xl'],
  width: ['sm', 'md', 'lg', 'auto']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  success?: boolean
  error?: boolean
  imagePosition?: 'top' | 'left' | 'adaptiveSm' | 'adaptiveMd' | 'adaptiveLg' | 'adaptiveXl' | 'adaptive2xl'
  width?: 'sm' | 'md' | 'lg' | 'auto'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type DialogProps = DialogPropsBasic<
  WindowProps,
  BarsProps,
  IconProps,
  ImageProps,
  ButtonProps,
  ActionsProps
> & PropsToken

/**
 * Default buttonClose styling preserved for string shorthand values /
 * Стиль по умолчанию для buttonClose, сохраняемый при строковом значении
 */
export const defaultButtonClose = {
  outline: true
} as const

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsDialog,
  buttonClose: defaultButtonClose,
  iconSuccess: 'check_circle',
  iconError: 'error',
  iconAttrs: {
    size: '4xl'
  },
  ...{
    // :default [!] System label / Системная метка
    imagePosition: 'top',
    width: 'sm'
    // :default [!] System label / Системная метка
  }
}
