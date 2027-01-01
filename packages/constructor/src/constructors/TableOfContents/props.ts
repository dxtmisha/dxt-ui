import type { SkeletonPropsInclude } from '../Skeleton'
import type { TextTableOfContentsPropsInclude } from '../../types/textTypes'
import type { TableOfContentsItem } from './basicTypes'

/** TableOfContents design token properties / Свойства дизайн-токенов TableOfContents */
type TableOfContentsPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the TableOfContents component / Базовые свойства компонента TableOfContents */
export type TableOfContentsPropsBasic = SkeletonPropsInclude
  & TextTableOfContentsPropsInclude
  & {
    /** Headings of the article / Заголовки статьи */
    list?: readonly TableOfContentsItem[]
    /** Identifier of the current heading; while not set it follows the page scroll / Идентификатор текущего заголовка; пока не задан, следует за прокруткой страницы */
    selected?: string
    /** Title above the list / Заголовок над списком */
    label?: string
    /** Distance from the top of the window at which a heading becomes current / Расстояние от верха окна, на котором заголовок становится текущим */
    offset?: number
    /** Turns off following the scroll / Отключает отслеживание прокрутки */
    observeHide?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type TableOfContentsProps = TableOfContentsPropsBasic & TableOfContentsPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsTableOfContents = {
  offset: 96,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
