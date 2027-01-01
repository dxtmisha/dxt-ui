import type { ConstrBind, NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { ArticleMetaPropsBasic } from './props'

/** Data passed to the ArticleMeta slots / Данные, передаваемые в слоты ArticleMeta */
export type ArticleMetaSlotData = {
  /** Author name / Имя автора */
  author?: string
  /** Publication date / Дата публикации */
  date?: NumberOrStringOrDate
  /** Reading time in minutes / Время чтения в минутах */
  readingTime?: NumberOrString
  /** Number of views / Количество просмотров */
  views?: NumberOrString
}

/** Component map for including the ArticleMeta component / Карта компонентов для подключения компонента ArticleMeta */
export type ArticleMetaComponentInclude = {
  /** ArticleMeta component configuration / Конфигурация компонента ArticleMeta */
  articleMeta?: object
}

/** Props used to include and configure the ArticleMeta component / Свойства для подключения компонента ArticleMeta */
export type ArticleMetaPropsInclude<
  ArticleMeta extends ArticleMetaPropsBasic = ArticleMetaPropsBasic
> = {
  /** Author name / Имя автора */
  author?: string
  /** Publication date / Дата публикации */
  date?: NumberOrStringOrDate
  /** Reading time in minutes / Время чтения в минутах */
  readingTime?: NumberOrString
  /** Number of views / Количество просмотров */
  views?: NumberOrString
  /** Additional attributes for ArticleMeta / Дополнительные атрибуты для ArticleMeta */
  articleMetaAttrs?: ConstrBind<ArticleMeta>
}
