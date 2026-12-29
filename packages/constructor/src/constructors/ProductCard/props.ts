import type { ActionsPropsBasic, ActionsPropsInclude } from '../Actions'
import type { CardMediaPropsBasic, CardMediaPropsInclude } from '../CardMedia'
import type { PricePropsBasic, PricePropsInclude } from '../Price'
import type { RatingPropsBasic, RatingPropsInclude } from '../Rating'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { DescriptionProps } from '../../types/descriptionTypes'
import type { EventClickProps } from '../../types/eventClickTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { SchemaPropsInclude } from '../../types/schemaTypes'
import type { TextUnavailablePropsInclude } from '../../types/textTypes'

/** ProductCard design token properties / Свойства дизайн-токенов ProductCard */
type ProductCardPropsToken = {
  // :type [!] System label / Системная метка
  horizontal?: boolean
  stretched?: boolean
  unavailable?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ProductCard component / Базовые свойства компонента ProductCard */
export type ProductCardPropsBasic<
  Actions extends ActionsPropsBasic = ActionsPropsBasic,
  CardMedia extends CardMediaPropsBasic = CardMediaPropsBasic,
  Price extends PricePropsBasic = PricePropsBasic,
  Rating extends RatingPropsBasic = RatingPropsBasic
> = ActionsPropsInclude<Actions>
  & CardMediaPropsInclude<CardMedia>
  & PricePropsInclude<Price>
  & RatingPropsInclude<Rating>
  & SchemaPropsInclude
  & DescriptionProps
  & EventClickProps
  & LabelProps
  & SkeletonPropsInclude
  & TextUnavailablePropsInclude
  & {
    /** Brand or category above the title / Бренд или категория над названием */
    brand?: string
    /** Availability text / Текст о наличии */
    stock?: string

    /** Hides the brand / Скрывает бренд */
    brandHide?: boolean
    /** Hides the rating / Скрывает рейтинг */
    ratingHide?: boolean
    /** Hides the availability text / Скрывает текст о наличии */
    stockHide?: boolean

    /** HTML tag of the root element / HTML-тег корневого элемента */
    tag?: string
    /** HTML tag of the title / HTML-тег названия */
    titleTag?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ProductCardProps = ProductCardPropsBasic & ProductCardPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsProductCard = {
  tag: 'article',
  titleTag: 'h3',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
