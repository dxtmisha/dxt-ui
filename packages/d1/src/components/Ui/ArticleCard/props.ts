import { type ArticleCardPropsBasic, defaultsArticleCard } from '@dxtmisha/constructor/ArticleCard'

import type { ActionsProps } from '../Actions'
import type { ArticleMetaProps } from '../ArticleMeta'
import type { CardMediaProps } from '../CardMedia'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  horizontal?: boolean
  featured?: boolean
  stretched?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ArticleCardProps = ArticleCardPropsBasic<ActionsProps, ArticleMetaProps, CardMediaProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsArticleCard,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
