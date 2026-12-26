// ai-none

import { ref, watch } from 'vue'
import {
  type ConstrEmit,
  type ConstrStyles,
  DesignLifecycleAbstract,
  type DesignName,
  isObject
} from '@dxtmisha/functional'

import { ImageInclude } from '../Image'
import type { ImageEventData } from '../Image'
import type { ImageCropEmits } from './types'
import type { ImageCropProps } from './props'

/**
 * Class managing image loading state, aspect ratio calculation, and styles for ImageCrop.
 *
 * Класс для управления состоянием загрузки изображения, вычислением соотношения сторон и стилями для ImageCrop.
 */
export class ImageCropImage extends DesignLifecycleAbstract {
  /** Aspect ratio of the loaded image / Соотношение сторон загруженного изображения */
  protected readonly aspectRatio = ref<string | undefined>()

  /** Last tracked image source reference / Последняя отслеженная ссылка на источник изображения */
  protected lastImage: ImageCropProps['image']

  /** Loading state: true while a source is set and not loaded yet / Состояние загрузки: true, пока источник задан и ещё не загружен */
  protected readonly loading = ref<boolean>(false)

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

    this.lastImage = props.image
    this.loading.value = ImageInclude.is(props)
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

  /**
   * Handles image error event, clears loading state and resets aspect ratio.
   *
   * Обрабатывает событие ошибки загрузки изображения, снимает состояние загрузки и сбрасывает соотношение сторон.
   */
  readonly onError = (): void => {
    this.loading.value = false
    this.aspectRatio.value = undefined
  }

  /**
   * Handles image load event, updates aspect ratio and loading state.
   *
   * Обрабатывает событие загрузки изображения, обновляет соотношение сторон и состояние загрузки.
   * @param event image event payload data / данные события изображения
   */
  readonly onLoad = (event: ImageEventData): void => {
    this.loading.value = false
    this.aspectRatio.value = this.toAspectRatio(event)
    this.emits?.('load', event)
  }

  /**
   * Synchronizes loading state if image changed before mount and watches subsequent changes.
   *
   * Синхронизирует состояние загрузки при смене изображения до монтирования и отслеживает дальнейшие изменения.
   */
  override readonly onMounted = (): void => {
    if (this.props.image !== this.lastImage) {
      this.resetState(this.props.image)
    }

    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.image,
        (image) => {
          this.resetState(image)
        }
      )
    )
  }

  /**
   * Resets aspect ratio and updates loading state for a new image source.
   *
   * Сбрасывает соотношение сторон и обновляет состояние загрузки для нового источника изображения.
   * @param image incoming image source / входящий источник изображения
   */
  protected resetState(image: ImageCropProps['image']): void {
    this.lastImage = image
    this.aspectRatio.value = undefined
    this.loading.value = ImageInclude.is({ image })
  }

  /**
   * Extracts a validated CSS aspect-ratio string from an image load event.
   *
   * Извлекает проверенную строку CSS aspect-ratio из события загрузки изображения.
   * @param event image event payload data / данные события изображения
   * @returns aspect ratio string or undefined / строка соотношения сторон или undefined
   */
  protected toAspectRatio(event: ImageEventData): string | undefined {
    const image = event.image

    if (
      ImageInclude.is(this.props)
      && isObject(image)
      && 'width' in image
      && 'height' in image
    ) {
      const width = Number(image.width)
      const height = Number(image.height)

      if (
        Number.isFinite(width)
        && Number.isFinite(height)
        && width > 0
        && height > 0
      ) {
        return `${width} / ${height}`
      }
    }

    return undefined
  }
}
