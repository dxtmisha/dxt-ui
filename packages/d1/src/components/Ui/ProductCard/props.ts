import { type ProductCardPropsBasic, defaultsProductCard } from '@dxtmisha/constructor/ProductCard'

import type { ActionsProps } from '../Actions'
import type { CardMediaProps } from '../CardMedia'
import type { PriceProps } from '../Price'
import type { RatingProps } from '../Rating'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  horizontal?: boolean
  stretched?: boolean
  unavailable?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ProductCardProps = ProductCardPropsBasic<ActionsProps, CardMediaProps, PriceProps, RatingProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsProductCard,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
