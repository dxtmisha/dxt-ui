import type { ConstrBind } from '@dxtmisha/functional'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { ControlProps } from '../../types/controlTypes'
import type { ModelPropsSelected } from '../../types/modelTypes'
import type {
  TextSlidePropsInclude,
  TextThumbnailsPropsInclude
} from '../../types/textTypes'

import type { ImagePropsBasic } from '../Image'

import type { GalleryThumbnailsItem } from './basicTypes'

/** GalleryThumbnails design token properties / Свойства дизайн-токенов GalleryThumbnails */
type GalleryThumbnailsPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the GalleryThumbnails component / Базовые свойства компонента GalleryThumbnails */
export type GalleryThumbnailsPropsBasic<
  Image extends ImagePropsBasic = ImagePropsBasic
> = ControlProps
  & AriaLabelPropsInclude
  & ModelPropsSelected<number | string, number>
  & TextSlidePropsInclude
  & TextThumbnailsPropsInclude
  & {
    /** Images of the gallery / Изображения галереи */
    list?: GalleryThumbnailsItem[]

    /** 1-based index of the selected image / Номер выбранного изображения, начиная с 1 */
    selected?: number | string

    /** Additional attributes of each thumbnail Image / Дополнительные атрибуты изображения каждой миниатюры */
    imageAttrs?: ConstrBind<Image>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type GalleryThumbnailsProps = GalleryThumbnailsPropsBasic & GalleryThumbnailsPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsGalleryThumbnails = {
  control: true,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
