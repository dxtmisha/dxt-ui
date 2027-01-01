import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'

/** Quote design token properties / Свойства дизайн-токенов Quote */
type QuotePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the Quote component / Базовые свойства компонента Quote */
export type QuotePropsBasic<
  Image extends ImagePropsBasic = ImagePropsBasic
> = ImagePropsInclude<Image>
  & SkeletonPropsInclude
  & {
    /** Text of the quote / Текст цитаты */
    text?: string
    /** Author of the quote / Автор цитаты */
    author?: string
    /** Position or role of the author / Должность или роль автора */
    role?: string
    /** Address of the quoted material / Адрес цитируемого материала */
    cite?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type QuoteProps = QuotePropsBasic & QuotePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsQuote = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
