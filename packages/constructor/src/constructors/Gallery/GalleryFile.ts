import { MediaFile } from '@dxtmisha/media'

import type { GalleryItem } from './basicTypes'

/**
 * Items of the gallery that are files rather than images. The type and the icon come from `MediaFile`,
 * the icons have to be registered by the application with `registerFileIcons` of `@dxtmisha/media/files`.
 *
 * Элементы галереи, являющиеся файлами, а не изображениями. Тип и иконку определяет `MediaFile`,
 * иконки регистрирует приложение через `registerFileIcons` из `@dxtmisha/media/files`.
 */
export class GalleryFile {
  /**
   * Checks whether the item is a file of a known type that is not an image.
   *
   * Проверяет, является ли элемент файлом известного типа, не являющимся изображением.
   * @param item gallery item / элемент галереи
   * @returns true for a file / true для файла
   */
  static is(item?: GalleryItem): boolean {
    if (!item) {
      return false
    }

    const file = new MediaFile(item.image)

    return Boolean(file.extension) && !file.isNeutral() && !file.isImage()
  }

  /**
   * Returns the link to download: `download` of the item, or the file itself.
   *
   * Возвращает ссылку для скачивания: `download` элемента или сам файл.
   * @param item gallery item / элемент галереи
   * @returns link or undefined / ссылка или undefined
   */
  static getDownload(item?: GalleryItem): string | undefined {
    return item?.download || (this.is(item) ? item?.image : undefined)
  }

  /**
   * Returns the icon of the file.
   *
   * Возвращает иконку файла.
   * @param item gallery item / элемент галереи
   * @returns icon, undefined for an image / иконка, undefined для изображения
   */
  static getIcon(item?: GalleryItem): string | undefined {
    return item && this.is(item) ? new MediaFile(item.image).icon || undefined : undefined
  }

  /**
   * Returns the name of the file from its link.
   *
   * Возвращает имя файла из его ссылки.
   * @param item gallery item / элемент галереи
   * @returns file name / имя файла
   */
  static getName(item: GalleryItem): string {
    return new MediaFile(item.image).name
  }

  /**
   * Returns the list of the thumbnail strip, where a file without a preview shows its icon.
   *
   * Возвращает список ленты миниатюр, где файл без превью показывает свою иконку.
   * @param list gallery items / элементы галереи
   * @returns items of the strip / элементы ленты
   */
  static getThumbnails(list?: GalleryItem[]): GalleryItem[] | undefined {
    return list?.map((item) => {
      const icon = item.thumbnail ? undefined : this.getIcon(item)

      return icon ? { ...item, thumbnail: icon } : item
    })
  }
}
