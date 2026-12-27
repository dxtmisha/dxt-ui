import { type GalleryPropsBasic, defaultsGallery } from '@dxtmisha/constructor/Gallery'

import type { ButtonProps } from '../Button'
import type { CarouselProps } from '../Carousel'
import type { GalleryThumbnailsProps } from '../GalleryThumbnails'
import type { IconProps } from '../Icon'
import type { ImageZoomProps } from '../ImageZoom'
import type { WindowProps } from '../Window'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type GalleryProps = GalleryPropsBasic<
  ButtonProps,
  CarouselProps,
  IconProps,
  ImageZoomProps,
  GalleryThumbnailsProps,
  WindowProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsGallery,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
