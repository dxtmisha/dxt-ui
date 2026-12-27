import type { ConstrBind } from '@dxtmisha/functional'
import type { GalleryThumbnailsPropsBasic } from './props'

/** Image of a gallery thumbnail / Изображение миниатюры галереи */
export type GalleryThumbnailsItem = {
  /** Source of the full-size image / Источник полноразмерного изображения */
  image: string
  /** Source of the preview, `image` is used when absent / Источник превью, при отсутствии используется `image` */
  thumbnail?: string
  /** Alternative text of the image / Альтернативный текст изображения */
  alt?: string
  /** Unique key of the image / Уникальный ключ изображения */
  key?: string | number
}

/** Data passed to the thumbnail slot / Данные, передаваемые в слот миниатюры */
export type GalleryThumbnailsSlotData = {
  /** Image data / Данные изображения */
  item: GalleryThumbnailsItem
  /** 1-based index of the image / Номер изображения, начиная с 1 */
  index: number
  /** Whether the image is selected / Выбрано ли изображение */
  selected: boolean
}

/** Requirement for embedding the GalleryThumbnails component / Требования для встраивания компонента GalleryThumbnails */
export type GalleryThumbnailsComponentInclude = {
  /** GalleryThumbnails component configuration / Конфигурация компонента GalleryThumbnails */
  galleryThumbnails?: object
}

/**
 * Properties for embedding the GalleryThumbnails component inside another component.
 *
 * Свойства для встраивания компонента GalleryThumbnails внутри другого компонента.
 */
export type GalleryThumbnailsPropsInclude<
  GalleryThumbnails extends GalleryThumbnailsPropsBasic = GalleryThumbnailsPropsBasic
> = {
  /** Additional attributes passed to GalleryThumbnails / Дополнительные атрибуты для GalleryThumbnails */
  galleryThumbnailsAttrs?: ConstrBind<GalleryThumbnails>
}
