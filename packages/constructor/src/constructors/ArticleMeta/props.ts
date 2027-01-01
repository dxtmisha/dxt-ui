import type { NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { FormattedDatePropsBasic, FormattedDatePropsInclude } from '../FormattedDate'
import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { TextReadingTimePropsInclude, TextViewsCountPropsInclude } from '../../types/textTypes'

/** ArticleMeta design token properties / Свойства дизайн-токенов ArticleMeta */
type ArticleMetaPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the ArticleMeta component / Базовые свойства компонента ArticleMeta */
export type ArticleMetaPropsBasic<
  FormattedDate extends FormattedDatePropsBasic = FormattedDatePropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic
> = FormattedDatePropsInclude<FormattedDate>
  & ImagePropsInclude<Image>
  & SkeletonPropsInclude
  & TextReadingTimePropsInclude
  & TextViewsCountPropsInclude
  & {
    /** Author name / Имя автора */
    author?: string
    /** Address of the author page / Адрес страницы автора */
    authorHref?: string
    /** Publication date / Дата публикации */
    date?: NumberOrStringOrDate
    /** Reading time in minutes / Время чтения в минутах */
    readingTime?: NumberOrString
    /** Number of views / Количество просмотров */
    views?: NumberOrString
    /** Language for formatting / Язык для форматирования */
    language?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ArticleMetaProps = ArticleMetaPropsBasic & ArticleMetaPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsArticleMeta = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
