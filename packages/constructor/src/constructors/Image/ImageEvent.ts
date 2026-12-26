// ai-none

import { watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isObject
} from '@dxtmisha/functional'

import { ImageData } from './ImageData'
import type { ImageResponsive } from './ImageResponsive'
import type { ImageType } from './ImageType'

import type { ImageEmits } from './types'
import type { ImageTypeItem } from './basicTypes'

/**
 * Class for working with image events.
 *
 * Класс для работы с событиями изображения.
 */
export class ImageEvent extends DesignLifecycleAbstract {
  /**
   * Checks whether the image type can emit a decoded load event.
   *
   * Проверяет, может ли тип изображения испускать событие завершения декодирования.
   * @param type image source type / тип источника изображения
   * @returns true for decoded image types / true для декодируемых типов изображений
   */
  static is(type?: ImageTypeItem): boolean {
    return ImageData.isImage(type)
  }

  /**
   * Constructor for initializing image load event watching.
   *
   * Конструктор для инициализации отслеживания события загрузки изображения.
   * @param data function returning ImageData object / функция, возвращающая объект ImageData
   * @param responsive getter for the active ImageResponsive instance, if present / функция получения активного экземпляра ImageResponsive, если он есть
   * @param type function returning ImageType object / функция, возвращающая объект ImageType
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    protected readonly data: () => ImageData,
    protected readonly responsive: () => ImageResponsive | undefined,
    protected readonly type: () => ImageType,
    protected readonly emits?: ConstrEmit<ImageEmits>
  ) {
    super()
  }

  /** Callback after component mounting / Обработчик после монтирования компонента */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.responsive()?.is() ? undefined : this.data().image.value,
        this.onLoad,
        { immediate: true }
      )
    )
    this.registerWatch(
      watch(
        () => this.responsive()?.is() ? false : this.data().isError(),
        this.onError,
        { immediate: true }
      )
    )
  }

  /**
   * Emits error event when image preloading fails.
   *
   * Вызывает событие error при ошибке предзагрузки изображения.
   * @param isError whether preload failed / признак ошибки предзагрузки
   */
  readonly onError = (isError: boolean): void => {
    if (isError && !this.responsive()?.is()) {
      this.emits?.('error', new Event('error'))
    }
  }

  /**
   * Emits load event when image data is loaded.
   *
   * Вызывает событие load при загрузке данных изображения.
   */
  readonly onLoad = (): void => {
    if (this.responsive()?.is()) {
      return
    }

    const image = this.data().image.value

    if (isObject(image)) {
      this.emits?.('load', {
        type: this.type().get(),
        image
      })
    }
  }
}
