import { type MapControlGeolocationPropsBasic, defaultsMapControlGeolocation } from '@dxtmisha/constructor/MapControlGeolocation'

import type { ButtonProps } from '../Button'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type MapControlGeolocationProps = MapControlGeolocationPropsBasic<ButtonProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsMapControlGeolocation,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
