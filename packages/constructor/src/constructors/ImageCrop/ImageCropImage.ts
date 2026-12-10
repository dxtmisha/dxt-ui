// ai-none

import { ref, watch } from 'vue'
import {
  type ConstrEmit,
  type ConstrStyles,
  DesignLifecycleAbstract,
  type DesignName,
  isFilled,
  isObject
} from '@dxtmisha/functional'

import type { ImageEventData } from '../Image'
import type { ImageCropEmits } from './types'
import type { ImageCropProps } from './props'

/**
 * Class managing image loading state, aspect ratio calculation, and styles for ImageCrop.
 *
 * Класс для управления состоянием загрузки изображения, вычислением соотношения сторон и стилями для ImageCrop.
 */
export class ImageCropImage extends DesignLifecycleAbstract {
  /** Loading state: true while a source is set and not loaded yet / Состояние загрузки: true, пока источник задан и ещё не загружен */
  protected readonly loading = ref<boolean>(false)

  /** Aspect ratio of the loaded image / Соотношение сторон загруженного изображения */
  protected readonly aspectRatio = ref<string | undefined>()

  /** Property names map / Карта имен свойств */
  protected readonly property: {
    /** CSS property for aspect ratio / Свойство CSS для соотношения сторон */
    aspectRatio: string
    /** CSS property for body width / Свойство CSS для ширины body */
    width: string
    /** CSS property for body height / Свойство CSS для высоты body */
    height: string
  }

  /**
   * Reset aspect ratio and loading state when source image changes.
   *
   * Сбрасывает соотношение сторон и состояние загрузки при смене исходного изображения.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.image,
        (image) => {
          this.aspectRatio.value = undefined
          this.loading.value = isFilled(image)
        }
      )
    )
  }

  /**
   * Handles image load event, updates aspect ratio and loading state.
   *
   * Обрабатывает событие загрузки изображения, обновляет соотношение сторон и состояние загрузки.
   * @param event image event payload data / данные события изображения
   */
  readonly onLoad = (event: ImageEventData): void => {
    this.loading.value = false

    const image = event.image
    if (isObject(image) && 'width' in image && 'height' in image) {
      const width = Number(image.width)
      const height = Number(image.height)

      if (
        Number.isFinite(width)
        && Number.isFinite(height)
        && width > 0
        && height > 0
      ) {
        this.aspectRatio.value = `${width} / ${height}`
      }
    }

    this.emits?.('load', event)
  }

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param naming component naming helper / помощник именования компонента
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    protected readonly props: Readonly<ImageCropProps>,
    naming: DesignName,
    protected readonly emits?: ConstrEmit<ImageCropEmits>
  ) {
    super()

    this.loading.value = isFilled(props.image)
    this.property = {
      aspectRatio: naming.getStyle('aspect-ratio'),
      width: naming.getStyle('width'),
      height: naming.getStyle('height')
    }
  }

  /**
   * Returns dynamic CSS variable styles for the root element.
   *
   * Возвращает динамические стили через CSS-переменные для корневого элемента.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    if (this.aspectRatio.value) {
      return {
        [this.property.aspectRatio]: this.aspectRatio.value,
        [this.property.width]: 'auto',
        [this.property.height]: 'auto'
      }
    }

    return {}
  }

  /**
   * Returns whether the image is currently loading.
   *
   * Возвращает, загружается ли изображение в данный момент.
   * @returns true if the image is loading / true, если изображение загружается
   */
  isLoading(): boolean {
    return this.loading.value
  }
}
