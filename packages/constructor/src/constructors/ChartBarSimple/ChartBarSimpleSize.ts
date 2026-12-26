import { ref, watch, type Ref } from 'vue'
import { DesignLifecycleAbstract, isDomRuntime } from '@dxtmisha/functional'

import { ResizeObserverInstance, type ResizeObserverBatchItem } from '../../classes/ResizeObserverInstance'
import type { ChartBarSimpleProps } from './props'

/**
 * Tracks container width for ChartBarSimple using the pooled SSR-safe ResizeObserverInstance.
 *
 * Отслеживает ширину контейнера ChartBarSimple через общий SSR-безопасный ResizeObserverInstance.
 */
export class ChartBarSimpleSize extends DesignLifecycleAbstract implements ResizeObserverBatchItem {
  /** Measured width in pixels / Измеренная ширина в пикселях */
  protected readonly measuredWidth = ref<number>(0)

  /** Currently observed DOM elements / Текущие отслеживаемые DOM-элементы */
  protected readonly observedElements = new Set<Element>()

  /** Pending width read during batched ResizeObserver flush / Ожидающая запись ширины в фазе чтения */
  protected pendingWidth: number = 0

  /**
   * Constructor for ChartBarSimpleSize.
   *
   * Конструктор для ChartBarSimpleSize.
   * @param props component properties / свойства компонента
   * @param element root element reference / ссылка на корневой элемент
   */
  constructor(
    protected readonly props: Readonly<ChartBarSimpleProps>,
    protected readonly element: Ref<HTMLDivElement | undefined>
  ) {
    super()
  }

  /**
   * Effective container width preferring explicit prop.
   *
   * Итоговая ширина контейнера.
   * @returns container width in pixels / ширина контейнера в пикселях
   */
  get width(): number {
    if (typeof this.props.width === 'number' && Number.isFinite(this.props.width)) {
      return Math.max(0, this.props.width)
    }

    return this.measuredWidth.value
  }

  /**
   * Registers resize observer and watches target element changes on mount.
   *
   * Регистрирует наблюдатель изменения размеров и следит за элементом при монтировании.
   */
  override readonly onMounted = (): void => {
    this.syncObserver()
    this.updateWidth()
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.element.value,
        () => {
          this.syncObserver()
          this.updateWidth()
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
   * Phase 1 of batched ResizeObserver flush: reads container width.
   *
   * Фаза 1 пакетного обновления ResizeObserver: читает ширину контейнера.
   * @returns true when width changed / true, если ширина изменилась
   */
  measure(): boolean {
    const target = this.element.value

    if (!target) {
      return false
    }

    const nextWidth = target.offsetWidth || target.getBoundingClientRect().width

    if (nextWidth === this.measuredWidth.value) {
      return false
    }

    this.pendingWidth = nextWidth
    return true
  }

  /**
   * Phase 2 of batched ResizeObserver flush: commits measured width.
   *
   * Фаза 2 пакетного обновления ResizeObserver: применяет измеренную ширину.
   */
  apply(): void {
    this.measuredWidth.value = this.pendingWidth
  }

  /**
   * Synchronizes observed element set with the current root ref.
   *
   * Синхронизирует набор отслеживаемых элементов с текущей ссылкой на корневой элемент.
   */
  protected syncObserver(): void {
    if (!isDomRuntime()) {
      return
    }

    const nextTargets = new Set<Element>()

    if (this.element.value) {
      nextTargets.add(this.element.value)
    }

    ResizeObserverInstance.getInstance().sync(this.observedElements, nextTargets, this)
  }

  /**
   * Performs an immediate synchronous width read when mounted in DOM.
   *
   * Выполняет немедленное чтение ширины в браузерном DOM.
   */
  protected updateWidth(): void {
    if (!isDomRuntime() || !this.element.value) {
      return
    }

    const nextWidth = this.element.value.offsetWidth || this.element.value.getBoundingClientRect().width

    if (nextWidth > 0) {
      this.measuredWidth.value = nextWidth
    }
  }
}
