import type { GalleryThumbnailsItem } from '../GalleryThumbnails'
import type { WindowControlItem } from '../Window'

/** Image of a gallery / Изображение галереи */
export type GalleryItem = GalleryThumbnailsItem & {
  /** Caption shown over the bottom of the image / Подпись поверх низа изображения */
  caption?: string
  /** Link to the file to download, the download button is shown only with it / Ссылка на файл для скачивания, кнопка скачивания показывается только при её наличии */
  download?: string
}

/** Data passed to the control slot / Данные, передаваемые в слот control */
export type GallerySlotControl = WindowControlItem & {
  /** Opens the gallery at the given 1-based index / Открывает галерею на изображении с указанным номером */
  openAt(index: number): void
}

/** Data passed to the caption slot / Данные, передаваемые в слот подписи */
export type GallerySlotCaption = {
  /** Selected image / Выбранное изображение */
  item: GalleryItem
  /** 1-based index of the image / Номер изображения, начиная с 1 */
  index: number
}

/** Data of one slide / Данные одного слайда */
export type GallerySlide = {
  /** Image data / Данные изображения */
  item: GalleryItem
  /** 1-based index of the image / Номер изображения, начиная с 1 */
  index: number
  /** Whether the slide is selected / Выбран ли слайд */
  selected: boolean
  /** Whether the image of the slide has to be rendered / Нужно ли рендерить изображение слайда */
  near: boolean
}
