// ai-none

import { computed, type ComputedRef, ref, type Ref } from 'vue'
import {
  computedAsync,
  ErrorCenter,
  Icons,
  inArray,
  isString,
  skipFrame
} from '@dxtmisha/functional'

import { ImageBackground } from './ImageBackground'
import { ImageFile } from './ImageFile'
import { ImageLazy } from './ImageLazy'
import { ImagePdf } from './ImagePdf'
import { ImageSource } from './ImageSource'
import type { ImageType } from './ImageType'
import type { ImageUint8Array } from './ImageUint8Array'

import { CONSTRUCTOR_ERROR_GROUP } from '../../types/errorTypes'
import { type ImageEventItem, type ImageItem, type ImageTypeItem, ImageTypeValue } from './basicTypes'
import { type ImageProps } from './props'

/**
 * A class for obtaining image or icon data.
 *
 * Класс для получения данных изображения или иконки.
 */
export class ImageData {
  /**
   * Checks whether the source type requires reactive image data.
   *
   * Проверяет, требует ли тип источника реактивных данных изображения.
   * @param type image source type / тип источника изображения
   * @returns true if the source has image data / true, если источник содержит данные изображения
   */
  static is(type?: ImageTypeItem): boolean {
    return ImageData.isImage(type)
      || type === ImageTypeValue.pdf
      || type === ImageTypeValue.public
      || type === ImageTypeValue.icon
      || type === ImageTypeValue.flag
  }

  /**
   * Checks if the image type can produce an ImageItem object.
   *
   * Проверяет, может ли тип изображения создать объект ImageItem.
   * @param type image type / тип изображения
   * @returns true if type supports ImageItem / true, если тип поддерживает ImageItem
   */
  static isImage(type?: ImageTypeItem): boolean {
    return Boolean(
      type
      && inArray(
        [
          ImageTypeValue.file,
          ImageTypeValue.image,
          ImageTypeValue.array
        ],
        type
      )
    )
  }

  /**
   * Constructor for initializing reactive image data resolution.
   *
   * Конструктор для инициализации реактивного получения данных изображения.
   * @param props input data / входные данные
   * @param lazy function returning ImageLazy object / функция, возвращающая объект ImageLazy
   * @param type function returning ImageType object / функция, возвращающая объект ImageType
   * @param uint8Array function returning ImageUint8Array object / функция, возвращающая объект ImageUint8Array
   * @param isMounted whether the component is mounted / смонтирован ли компонент
   */
  constructor(
    protected readonly props: Readonly<ImageProps>,
    protected readonly lazy: () => ImageLazy,
    protected readonly type: () => ImageType,
    protected readonly uint8Array: () => ImageUint8Array,
    protected readonly isMounted: Ref<boolean>
  ) {
    const result = computedAsync(
      async () => ({ source: this.props.value, image: await this.init() }),
      () => ({ source: this.props.value, image: this.initSsr() })
    )

    this.image = computed(() => {
      const current = result.value

      // Never embed a previous image as a PDF while the new source loads.
      // Пока загружается PDF, не передаём в него предыдущее изображение.
      if (this.type().get() === ImageTypeValue.pdf && current?.source !== this.props.value) {
        return undefined
      }

      return current?.image
    })
  }

  /** Image data / Данные изображения */
  readonly image: ComputedRef<ImageEventItem>

  /** Whether the latest preload attempt failed / Флаг ошибки последней попытки предзагрузки */
  protected readonly error = ref<boolean>(false)

  /**
   * Checks if there are values.
   *
   * Проверяет, есть ли значения.
   * @returns true if the value is not undefined / true, если значение не является undefined
   */
  is(): this is { readonly image: ComputedRef<NonNullable<ImageEventItem>> } {
    return this.image.value !== undefined
  }

  /**
   * Checks if the latest preload attempt failed.
   *
   * Проверяет, завершилась ли последняя попытка предзагрузки ошибкой.
   * @returns true if image preload failed / true, если предзагрузка изображения завершилась ошибкой
   */
  isError(): boolean {
    return this.error.value
  }

  /**
   * Checks if the value is an image object.
   *
   * Проверяет, является ли значение объектом изображения.
   * @returns true if the value is an image object / true, если значение является объектом изображения
   */
  isImage(): this is { readonly image: ComputedRef<ImageItem> } {
    return this.is() && !isString(this.image.value)
  }

  /**
   * Checks if the value is a link, that is, a type of string.
   *
   * Проверяет, является ли значение ссылкой, то есть видом строки.
   * @returns true if the value is a string link / true, если значение является строковой ссылкой
   */
  isLink(): this is { readonly image: ComputedRef<string> } {
    return isString(this.image.value)
  }

  /**
   * Checks whether the browser selects the displayed source itself and the intrinsic size of `value` is not used.
   *
   * Проверяет, выбирает ли браузер отображаемый источник сам и не используется ли исходный размер `value`.
   * @returns true if preloading is not needed / true, если предзагрузка не нужна
   */
  protected isSelectedByBrowser(): boolean {
    // `picture` and `srcset` are read first, so that other properties do not restart loading of plain images
    return Boolean(this.props.picture || this.props.srcset)
      && Boolean(this.props.tagImg)
      && !ImageBackground.isImageSizeRequired(this.props)
  }

  /**
   * Data initialization.
   *
   * Инициализация данных.
   * @returns initialized image event item / инициализированный элемент события изображения
   */
  protected async init(): Promise<ImageEventItem> {
    const image = this.props.value
    this.error.value = false

    if (image) {
      switch (this.type().get()) {
        case ImageTypeValue.pdf:
          if (isString(image) || image instanceof File) {
            await skipFrame()
            return await ImagePdf.get(image)
          }

          break
        case ImageTypeValue.array: {
          const result = await this.uint8Array().createImage()

          if (!result) {
            this.error.value = true
          }

          return result
        }
        case ImageTypeValue.image:
        case ImageTypeValue.file:
          try {
            if (
              !this.isMounted.value
              || (
                ImageLazy.is(this.props)
                && this.lazy().isLazy()
              )
              // `picture` and `srcset` load their own source, preloading `value` would be a wasted request
              || (
                isString(image)
                && this.isSelectedByBrowser()
              )
            ) {
              return this.initSsr()
            }

            if (isString(image) || image instanceof File) {
              const result = await ImageFile.createImage(
                ImageSource.getName(image) ?? image
              )

              if (!result) {
                this.error.value = true
              }

              return result
            }
          } catch {
            this.error.value = true
            ErrorCenter.on({
              group: CONSTRUCTOR_ERROR_GROUP,
              code: 'image-data'
            })
          }
          break
        case ImageTypeValue.public:
        case ImageTypeValue.icon:
        case ImageTypeValue.flag:
          if (isString(image)) {
            return await Icons.get(image, this.props.url)
          }

          break
      }
    }

    return undefined
  }

  /**
   * Initial image data for server-side rendering (SSR) and deferred loading.
   *
   * Начальные данные изображения для серверного рендеринга (SSR) и отложенной загрузки.
   * @returns initial image data / начальные данные изображения
   */
  protected initSsr(): ImageEventItem {
    const image = this.props.value

    if (image) {
      switch (this.type().get()) {
        case ImageTypeValue.image:
        case ImageTypeValue.file:
          if (isString(image) && (!this.props.lazy || this.props.tagImg)) {
            return ImageSource.getName(image) ?? image
          }

          return undefined
        case ImageTypeValue.public:
        case ImageTypeValue.icon:
        case ImageTypeValue.flag:
          if (isString(image)) {
            return Icons.getAsync(image, this.props.url)
          }

          break
      }
    }

    return undefined
  }
}
