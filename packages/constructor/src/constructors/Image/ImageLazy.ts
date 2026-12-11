// ai-none

import {
  type Ref,
  ref,
  shallowRef,
  watch
} from 'vue'
import {
  DesignLifecycleAbstract,
  useLazyItemByMarginRef
} from '@dxtmisha/functional'

import type { ImageProps } from './props'

/** Preload distance when no offset is supplied / Расстояние предзагрузки при отсутствии отступа */
const DEFAULT_PRELOAD_OFFSET = '256px'

/**
 * Class for managing lazy loading of image elements.
 * Tracks element visibility via IntersectionObserver, manages preload offsets,
 * and controls deferred resource loading states.
 *
 * Класс для управления ленивой загрузкой элементов изображения.
 * Отслеживает видимость элемента через IntersectionObserver, управляет отступами предзагрузки
 * и контролирует состояния отложенной загрузки ресурсов.
 */
export class ImageLazy extends DesignLifecycleAbstract {
  /**
   * Determines whether lazy loading is enabled based on properties.
   *
   * Определяет, включена ли ленивая загрузка на основе свойств.
   * @param props input data / входные данные
   * @returns true if lazy loading is enabled / true, если ленивая загрузка включена
   */
  static is(props?: ImageProps): boolean {
    return Boolean(props?.lazy)
  }

  /**
   * Constructor for creating a lazy loading manager.
   *
   * Конструктор для создания менеджера ленивой загрузки.
   * @param props input data / входные данные
   * @param element image element / элемент изображения
   */
  constructor(
    protected readonly props: Readonly<ImageProps>,
    protected readonly element: Ref<HTMLElement | undefined>
  ) {
    super()
  }

  /** Initialization status / Статус инициализации */
  protected readonly init = ref<boolean>(false)

  /** Active visibility registration / Активная подписка на видимость */
  protected readonly item = shallowRef<ReturnType<typeof useLazyItemByMarginRef>>()

  /**
   * Determines whether lazy loading is enabled.
   *
   * Определяет, включена ли ленивая загрузка.
   * @returns true if lazy loading is enabled / true, если ленивая загрузка включена
   */
  isLazy(): boolean {
    return ImageLazy.is(this.props) && !this.init.value
  }

  /**
   * Updates lazy loading status and listener based on element and props.
   *
   * Обновляет статус и слушатель ленивой загрузки на основе элемента и свойств.
   */
  update(): void {
    if (
      ImageLazy.is(this.props)
      && this.element.value
    ) {
      this.make()
    } else {
      this.reset()
    }
  }

  /**
   * Resets lazy loading status and releases the visibility registration.
   *
   * Сбрасывает статус ленивой загрузки и снимает подписку на видимость.
   */
  reset(): void {
    this.init.value = false
    this.stop()
  }

  /**
   * Initializes lazy loading.
   *
   * Инициализирует ленивую загрузку.
   */
  make(): void {
    this.reset()

    const preloadOffset = this.props.preloadOffset ?? DEFAULT_PRELOAD_OFFSET
    this.item.value = useLazyItemByMarginRef(this.element, `${preloadOffset} 0px`)

    if (this.item.value.lazyItemStatus.value) {
      this.onVisible()
    }
  }

  /** Callback after component mounting / Обработчик после монтирования компонента */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        [
          this.element,
          () => this.props.lazy,
          () => this.props.preloadOffset
        ],
        () => this.update(),
        { immediate: true }
      ),
      watch(
        () => this.item.value?.lazyItemStatus.value,
        (visible) => {
          if (visible) {
            this.onVisible()
          }
        }
      )
    )
  }

  /** Callback after component unmounting / Обработчик после демонтирования компонента */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.reset()
  }

  /**
   * Releases the current visibility registration.
   *
   * Снимает текущую подписку на видимость.
   */
  stop(): void {
    this.item.value?.removeLazyItem()
    this.item.value = undefined
  }

  /**
   * Enables loading and releases this image's visibility subscription.
   *
   * Разрешает загрузку и снимает подписку на видимость этого изображения.
   */
  protected readonly onVisible = (): void => {
    this.init.value = true
    this.stop()
  }
}
