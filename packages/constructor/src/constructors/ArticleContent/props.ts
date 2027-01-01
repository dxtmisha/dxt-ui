import type { SkeletonPropsInclude } from '../Skeleton'

/** ArticleContent design token properties / Свойства дизайн-токенов ArticleContent */
type ArticleContentPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the ArticleContent component / Базовые свойства компонента ArticleContent */
export type ArticleContentPropsBasic = SkeletonPropsInclude
  & {
    /** HTML of the article, for example from a CMS / HTML статьи, например из CMS */
    html?: string
    /** Removes scripts, event handlers and dangerous addresses from html / Удаляет из html скрипты, обработчики событий и опасные адреса */
    sanitizeHtml?: boolean
    /** Own sanitizer replacing the built-in one, for example DOMPurify / Свой санитайзер вместо встроенного, например DOMPurify */
    sanitizer?: (html: string) => string

    /** HTML tag of the root element / HTML-тег корневого элемента */
    tag?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ArticleContentProps = ArticleContentPropsBasic & ArticleContentPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsArticleContent = {
  sanitizeHtml: true,
  tag: 'div',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
