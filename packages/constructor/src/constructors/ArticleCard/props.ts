import type { ActionsPropsBasic, ActionsPropsInclude } from '../Actions'
import type { ArticleMetaPropsBasic, ArticleMetaPropsInclude } from '../ArticleMeta'
import type { CardMediaPropsBasic, CardMediaPropsInclude } from '../CardMedia'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { DescriptionProps } from '../../types/descriptionTypes'
import type { EventClickProps } from '../../types/eventClickTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { SchemaPropsInclude } from '../../types/schemaTypes'

/** ArticleCard design token properties / Свойства дизайн-токенов ArticleCard */
type ArticleCardPropsToken = {
  // :type [!] System label / Системная метка
  horizontal?: boolean
  featured?: boolean
  stretched?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ArticleCard component / Базовые свойства компонента ArticleCard */
export type ArticleCardPropsBasic<
  Actions extends ActionsPropsBasic = ActionsPropsBasic,
  ArticleMeta extends ArticleMetaPropsBasic = ArticleMetaPropsBasic,
  CardMedia extends CardMediaPropsBasic = CardMediaPropsBasic
> = ActionsPropsInclude<Actions>
  & ArticleMetaPropsInclude<ArticleMeta>
  & CardMediaPropsInclude<CardMedia>
  & SchemaPropsInclude
  & DescriptionProps
  & EventClickProps
  & LabelProps
  & SkeletonPropsInclude
  & {
    /** Category above the title / Рубрика над заголовком */
    rubric?: string

    /** HTML tag of the root element / HTML-тег корневого элемента */
    tag?: string
    /** HTML tag of the title / HTML-тег заголовка */
    titleTag?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ArticleCardProps = ArticleCardPropsBasic & ArticleCardPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsArticleCard = {
  tag: 'article',
  titleTag: 'h3',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
