import { type SharePropsBasic, defaultsShare } from '@dxtmisha/constructor/Share'

import type { ButtonProps } from '../Button'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  vertical?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ShareProps = SharePropsBasic<ButtonProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsShare,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
