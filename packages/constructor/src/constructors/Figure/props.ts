import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { TextSourcePropsInclude } from '../../types/textTypes'

/** Figure design token properties / Свойства дизайн-токенов Figure */
type FigurePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the Figure component / Базовые свойства компонента Figure */
export type FigurePropsBasic<
  Image extends ImagePropsBasic = ImagePropsBasic
> = ImagePropsInclude<Image>
  & SkeletonPropsInclude
  & TextSourcePropsInclude
  & {
    /** Caption under the media / Подпись под медиа */
    caption?: string
    /** Name of the source or author of the media / Название источника или автора медиа */
    source?: string
    /** Address of the source / Адрес источника */
    sourceHref?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FigureProps = FigurePropsBasic & FigurePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFigure = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
