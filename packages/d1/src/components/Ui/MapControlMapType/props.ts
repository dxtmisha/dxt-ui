import { type MapControlMapTypePropsBasic, defaultsMapControlMapType } from '@dxtmisha/constructor/MapControlMapType'

import type { ButtonProps } from '../Button'
import type { MenuProps } from '../Menu'

export const propsValues = {
  // :values [!] System label / Системная метка
  direction: ['vertical', 'horizontal']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  direction?: 'vertical' | 'horizontal'
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type MapControlMapTypeProps = MapControlMapTypePropsBasic<ButtonProps, MenuProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsMapControlMapType,
  ...{
    // :default [!] System label / Системная метка
    direction: 'horizontal'
    // :default [!] System label / Системная метка
  }
}
