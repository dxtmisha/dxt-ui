// ai-none

import { shallowRef, watch } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  DesignLifecycleAbstract
} from '@dxtmisha/functional'

import { ImageData } from './ImageData'
import type { ImageType } from './ImageType'

import type { ImageEmits } from './types'
import type { ImageItem, ImageTypeItem } from './basicTypes'
import type { ImageProps } from './props'

/**
 * Class for tracking the responsive image source selected by the browser.
 * It binds the rendered img element, reads the loaded candidate, and emits its load event.
 *
 * Класс для отслеживания адаптивного источника изображения, выбранного браузером.
 * Привязывает отображаемый элемент img, читает загруженный вариант и испускает событие его загрузки.
 */
export class ImageResponsive extends DesignLifecycleAbstract {
  /**
   * Checks whether the browser selects a source for the rendered image.
   *
   * Проверяет, выбирает ли браузер источник для отображаемого изображения.
   * @param props image properties / свойства изображения
   * @param type source type / тип источника
   * @returns true for a rendered responsive image / true для отображаемого адаптивного изображения
   */
  static is(props: ImageProps, type: ImageTypeItem): boolean {
    return Boolean(props.tagImg)
      && Boolean(props.picture || props.srcset)
      && ImageData.isImage(type)
  }

  /**
   * Constructor for initializing responsive source tracking.
   *
   * Конструктор для инициализации отслеживания адаптивного источника.
   * @param props input data / входные данные
   * @param type function returning ImageType object / функция, возвращающая объект ImageType
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    protected readonly props: Readonly<ImageProps>,
    protected readonly type: () => ImageType,
    protected readonly emits?: ConstrEmit<ImageEmits>
  ) {
    super()
  }

  /** Rendered responsive image / Отображаемый элемент адаптивного изображения */
  protected readonly element = shallowRef<HTMLImageElement | null>(null)

  /** Currently loaded image candidate selected by the browser / Текущий загруженный вариант изображения, выбранный браузером */
  protected readonly selectedCurrent = shallowRef<ImageItem>()

  /**
   * Returns bindings for the rendered responsive image.
   *
   * Возвращает привязки для отображаемого адаптивного изображения.
   * @returns responsive image bindings / привязки адаптивного изображения
   */
  get binds(): ConstrBind | undefined {
    if (this.is()) {
      return {
        ref: this.element,
        onLoad: this.onLoad,
        onError: this.onLoad
      }
    }
  }

  /**
   * Reads the loaded candidate selected by the browser.
   *
   * Читает загруженный вариант изображения, выбранный браузером.
   * @returns data of the currently loaded candidate / данные текущего загруженного варианта
   */
  get selectedImage(): ImageItem | undefined {
    const image = this.element.value

    if (this.isSameSelection()) {
      return this.selectedCurrent.value
    }

    if (!this.isLoaded(image)) {
      return undefined
    }

    return {
      image,
      src: image.currentSrc,
      width: image.naturalWidth,
      height: image.naturalHeight
    }
  }

  /**
   * Checks whether the browser currently selects a source for the rendered image.
   *
   * Проверяет, выбирает ли браузер источник для отображаемого изображения в текущий момент.
   * @returns true for a rendered responsive image / true для отображаемого адаптивного изображения
   */
  is(): boolean {
    return ImageResponsive.is(this.props, this.type().get())
  }

  /** Callback after component mounting / Обработчик после монтирования компонента */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(this.element, this.onLoad, { immediate: true, flush: 'post' })
    )
  }

  /**
   * Emits load for a new browser-selected candidate, including images loaded before hydration.
   *
   * Испускает load для нового выбранного браузером варианта, включая изображения, загруженные до гидратации.
   */
  readonly onLoad = (): void => {
    const selected = this.is() ? this.selectedImage : undefined

    if (selected !== this.selectedCurrent.value) {
      this.selectedCurrent.value = selected

      if (selected) {
        this.emits?.('load', { type: this.type().get(), image: selected })
      }
    }
  }

  /**
   * Checks whether the rendered image is a fully loaded candidate with valid dimensions.
   *
   * Проверяет, является ли отображаемое изображение полностью загруженным вариантом с корректными размерами.
   * @param image rendered image element / отображаемый элемент изображения
   * @returns true for a loaded candidate / true для загруженного варианта
   */
  protected isLoaded(image: HTMLImageElement | null): image is HTMLImageElement {
    return Boolean(
      image?.complete
      && image.currentSrc
      && image.naturalWidth > 0
      && image.naturalHeight > 0
    )
  }

  /**
   * Checks whether the rendered image still matches the saved browser selection.
   *
   * Проверяет, соответствует ли отображаемое изображение сохранённому варианту, выбранному браузером.
   * @returns true when the selection is unchanged / true, если вариант не изменился
   */
  protected isSameSelection(): boolean {
    const image = this.element.value
    const previous = this.selectedCurrent.value

    return Boolean(
      previous
      && image
      && image === previous.image
      && image.currentSrc === previous.src
      && image.naturalWidth === previous.width
      && image.naturalHeight === previous.height
    )
  }
}
