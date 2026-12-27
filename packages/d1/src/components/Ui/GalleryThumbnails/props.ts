import { type GalleryThumbnailsPropsBasic, defaultsGalleryThumbnails } from '@dxtmisha/constructor/GalleryThumbnails'

import type { ImageProps } from '../Image'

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
export type GalleryThumbnailsProps = GalleryThumbnailsPropsBasic<ImageProps> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsGalleryThumbnails,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
