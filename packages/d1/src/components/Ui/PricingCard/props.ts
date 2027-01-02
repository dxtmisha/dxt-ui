import { type PricingCardPropsBasic, defaultsPricingCard } from '@dxtmisha/constructor/PricingCard'

import type { ActionsProps } from '../Actions'
import type { BadgeProps } from '../Badge'
import type { IconProps } from '../Icon'
import type { PriceProps } from '../Price'

export const propsValues = {
  // :values [!] System label / Системная метка
  align: ['start', 'center']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  featured?: boolean
  align?: 'start' | 'center'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type PricingCardProps = PricingCardPropsBasic<ActionsProps, BadgeProps, IconProps, PriceProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsPricingCard,
  ...{
    // :default [!] System label / Системная метка
    align: 'start'
    // :default [!] System label / Системная метка
  }
}
