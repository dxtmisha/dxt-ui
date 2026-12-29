import { type PricePropsBasic, defaultsPrice } from '@dxtmisha/constructor/Price'

import type { FormattedNumberProps } from '../FormattedNumber'

export const propsValues = {
  // :values [!] System label / Системная метка
  adaptive: ['full', 'oldBelowAlways', 'oldBelowSm', 'oldBelowMd', 'oldBelowLg', 'oldBelowXl', 'oldBelow2xl'],
  container: ['oldBelowSm', 'oldBelowMd', 'oldBelowLg', 'oldBelowXl', 'oldBelow2xl']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  vertical?: boolean
  adaptive?: 'full' | 'oldBelowAlways' | 'oldBelowSm' | 'oldBelowMd' | 'oldBelowLg' | 'oldBelowXl' | 'oldBelow2xl'
  container?: 'oldBelowSm' | 'oldBelowMd' | 'oldBelowLg' | 'oldBelowXl' | 'oldBelow2xl'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type PriceProps = PricePropsBasic<FormattedNumberProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsPrice,
  ...{
    // :default [!] System label / Системная метка
    adaptive: 'full'
    // :default [!] System label / Системная метка
  }
}
