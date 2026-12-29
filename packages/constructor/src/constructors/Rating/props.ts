import type { NumberOrString } from '@dxtmisha/functional'

import type { IconPropsBasic, IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { SchemaPropsInclude } from '../../types/schemaTypes'
import type { TextRatingPropsInclude } from '../../types/textTypes'

/** Rating design token properties / Свойства дизайн-токенов Rating */
type RatingPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the Rating component / Базовые свойства компонента Rating */
export type RatingPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic
> = SchemaPropsInclude
  & SkeletonPropsInclude
  & TextRatingPropsInclude
  & {
    // Value
    /** Rating value / Значение рейтинга */
    value?: NumberOrString
    /** Number of stars / Количество звёзд */
    max?: number
    /** Number of reviews / Количество отзывов */
    count?: NumberOrString

    // Status
    /** Hides the numeric value / Скрывает числовое значение */
    valueHide?: boolean

    // Icon
    /** Icon of a filled star / Иконка заполненной звезды */
    iconStar?: IconValue<Icon>
    /** Icon of a half star / Иконка половины звезды */
    iconStarHalf?: IconValue<Icon>
    /** Icon of an empty star / Иконка пустой звезды */
    iconStarEmpty?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type RatingProps = RatingPropsBasic & RatingPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsRating = {
  max: 5,
  iconStar: 'star',
  iconStarHalf: 'star_half',
  iconStarEmpty: 'star_outline',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
