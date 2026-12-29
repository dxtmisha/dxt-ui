import { type RatingPropsBasic, defaultsRating } from '@dxtmisha/constructor/Rating'

import type { IconProps } from '../Icon'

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
export type RatingProps = RatingPropsBasic<IconProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsRating,
  iconStar: 'filled-star',
  iconStarHalf: 'filled-star_half',
  iconStarEmpty: 'filled-star_outline',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
