import { ref, watch, type Ref } from 'vue'
import { DesignLifecycleAbstract, isDomRuntime } from '@dxtmisha/functional'

import {
  ResizeObserverInstance,
  type ResizeObserverBatchItem
} from '../../classes/ResizeObserverInstance'
import type { ChartProps } from './props'

/**
 * Observes chart canvas dimensions via the pooled SSR-safe ResizeObserverInstance.
 *
 * Отслеживает размеры области графика через общий SSR-безопасный ResizeObserverInstance.
 */
export class ChartSize extends DesignLifecycleAbstract implements ResizeObserverBatchItem {
  /** Measured width in CSS pixels / Измеренная ширина в пикселях CSS */
  protected readonly measuredWidth = ref<number>(0)

  /** Measured height in CSS pixels / Измеренная высота в пикселях CSS */
  protected readonly measuredHeight = ref<number>(0)

  /** Currently observed DOM elements / Текущие отслеживаемые DOM-элементы */
  protected readonly observedElements = new Set<Element>()

  /** Pending width captured during measure phase / Ожидающая ширина из фазы чтения */
  protected pendingWidth: number = 0

  /** Pending height captured during measure phase / Ожидающая высота из фазы чтения */
  protected pendingHeight: number = 0

  /**
   * Constructor for ChartSize.
   *
   * Конструктор для ChartSize.
   * @param props component properties / свойства компонента
   * @param canvasElement reference to chart canvas DOM element / ссылка на DOM-элемент области графика
   * @param onResizeCallback optional callback invoked when dimensions update / необязательный колбэк при изменении размеров
   */
  constructor(
    protected readonly props: Readonly<ChartProps>,
    protected readonly canvasElement: Ref<HTMLDivElement | undefined>,
    protected readonly onResizeCallback?: () => void
  ) {
    super()
  }

  /**
   * Effective canvas width in CSS pixels preferring explicit prop.
   *
   * Итоговая ширина области графика в пикселях.
   * @returns canvas width in pixels / ширина области графика в пикселях
   */
  get rawWidth(): number {
    if (typeof this.props.width === 'number' && Number.isFinite(this.props.width)) {
      return Math.max(0, this.props.width)
    }

    return this.measuredWidth.value
  }

  /**
   * Effective canvas height in CSS pixels preferring explicit prop.
   *
   * Итоговая высота области графика в пикселях.
   * @returns canvas height in pixels / высота области графика в пикселях
   */
  get rawHeight(): number {
    if (typeof this.props.height === 'number' && Number.isFinite(this.props.height)) {
      return Math.max(0, this.props.height)
    }

    return this.measuredHeight.value
  }

  /**
   * Checks whether canvas has non-zero dimensions ready for rendering.
   *
   * Проверяет, готовы ли ненулевые размеры для рендеринга.
   * @returns true if width or height is positive / true, если ширина или высота больше нуля
   */
  isReady(): boolean {
    return this.rawWidth > 0 || this.rawHeight > 0
  }

  /**
   * Starts observing canvas element and reads initial size on mount.
   *
   * Запускает наблюдение за областью графика и читает начальные размеры при монтировании.
   */
  override readonly onMounted = (): void => {
    this.syncObserver()
    this.updateSize()
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.canvasElement.value,
        () => {
          this.syncObserver()
          this.updateSize()
        }
      )
    )
  }

  /**
   * Detaches ResizeObserver subscriptions on unmount.
   *
   * Отписывает ResizeObserver при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    ResizeObserverInstance.getInstance().unobserveAll(this.observedElements, this)
  }

  /**
   * Phase 1 of batched ResizeObserver flush: reads canvas dimensions.
   *
   * Фаза 1 пакетного обновления ResizeObserver: читает размеры области графика.
   * @returns true when width or height changed / true, если ширина или высота изменилась
   */
  measure(): boolean {
    const element = this.canvasElement.value

    if (!element) {
      return false
    }

    const rectangle = element.getBoundingClientRect()
    const nextWidth = rectangle.width || element.clientWidth
    const nextHeight = rectangle.height || element.clientHeight

    if (nextWidth === this.measuredWidth.value && nextHeight === this.measuredHeight.value) {
      return false
    }

    this.pendingWidth = nextWidth
    this.pendingHeight = nextHeight
    return true
  }

  /**
   * Phase 2 of batched ResizeObserver flush: commits measured dimensions and triggers overlap check.
   *
   * Фаза 2 пакетного обновления ResizeObserver: применяет размеры и запускает пересчёт пересечений.
   */
  apply(): void {
    this.measuredWidth.value = this.pendingWidth
    this.measuredHeight.value = this.pendingHeight
    this.onResizeCallback?.()
  }

  /**
   * Performs an immediate synchronous size read in DOM runtimes.
   *
   * Выполняет немедленное синхронное чтение размеров в браузерном DOM.
   */
  readonly updateSize = (): void => {
    if (!isDomRuntime() || !this.canvasElement.value) {
      return
    }

    const rectangle = this.canvasElement.value.getBoundingClientRect()
    const nextWidth = rectangle.width || this.canvasElement.value.clientWidth
    const nextHeight = rectangle.height || this.canvasElement.value.clientHeight

    if (nextWidth !== this.measuredWidth.value || nextHeight !== this.measuredHeight.value) {
      this.measuredWidth.value = nextWidth
      this.measuredHeight.value = nextHeight
      this.onResizeCallback?.()
    }
  }

  /**
   * Synchronizes observed element set with the current canvas ref.
   *
   * Синхронизирует набор отслеживаемых элементов с текущей ссылкой на область графика.
   */
  protected syncObserver(): void {
    if (!isDomRuntime()) {
      return
    }

    const nextTargets = new Set<Element>()

    if (this.canvasElement.value) {
      nextTargets.add(this.canvasElement.value)
    }

    ResizeObserverInstance.getInstance().sync(this.observedElements, nextTargets, this)
  }
}
