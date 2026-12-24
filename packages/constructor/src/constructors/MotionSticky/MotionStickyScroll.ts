// ai-none

import { watch } from 'vue'
import {
  DesignLifecycleAbstract,
  EventItem,
  isWindow
} from '@dxtmisha/functional'

import type { MotionStickyElement } from './MotionStickyElement'
import type { MotionStickyProps } from './props'

/**
 * Class for working with sticky element scrolling event bindings.
 * Manages scroll and resize listeners, reactive target/container rebinding, animation-frame coalescing, and sticky boundary evaluation.
 *
 * Класс для работы с привязкой событий прокрутки липкого элемента.
 * Управляет слушателями прокрутки и изменения размеров, реактивным перепривязыванием элемента/контейнера, объединением кадров анимации и вычислением границ прилипания.
 */
export class MotionStickyScroll extends DesignLifecycleAbstract {
  /** Half a CSS pixel accounts for subpixel layout differences / Половина CSS-пикселя учитывает дробные погрешности вёрстки */
  protected readonly boundaryTolerance = 0.5

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param stickyElement helper class getter for sticky element calculations / геттер вспомогательного класса для вычислений липкого элемента
   */
  constructor(
    protected readonly props: Readonly<MotionStickyProps>,
    protected readonly stickyElement: () => MotionStickyElement
  ) {
    super()
  }

  /**
   * Updates listeners and performs scroll position calculation.
   *
   * Обновляет слушатели и выполняет расчет позиции прокрутки.
   */
  readonly update = (): void => {
    this.make()
    this.startAnimationFrame(this.onScroll)
  }

  /**
   * Initializes scroll listeners and reactive watchers on mount.
   *
   * Инициализирует слушатели прокрутки и реактивные наблюдатели при монтировании.
   */
  override readonly onMounted = (): void => {
    this.update()

    this.stopWatch()
    this.registerWatch(
      watch(
        [
          () => this.stickyElement().element.value,
          () => this.stickyElement().eventElement
        ],
        this.update
      )
    )
  }

  /**
   * Cleans up scroll listeners, watchers, and pending animation frames on unmount.
   *
   * Очищает слушатели прокрутки, наблюдатели и ожидающие кадры анимации при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopAll()
  }

  /**
   * Initialize scroll and resize listeners.
   *
   * Инициализация слушателей прокрутки и изменения размеров.
   */
  protected make(): void {
    this.stop()

    const element = this.stickyElement().eventElement

    if (element) {
      this.registerEventItem(
        'viewportResize',
        () => new EventItem(window, 'resize', this.onResize),
        true
      )

      if (!isWindow(element)) {
        this.registerEventItem(
          'containerResize',
          () => new EventItem(element, 'resize', this.onResize),
          true
        )
      }

      this.registerEventItem(
        'scroll',
        () => new EventItem(
          element,
          'scroll',
          this.onScroll,
          { passive: true }
        ),
        true
      )
    }
  }

  /**
   * Schedules a position check after layout changes.
   *
   * Планирует проверку положения после изменения размеров.
   */
  protected readonly onResize = (): void => {
    this.startAnimationFrame(this.onScroll)
  }

  /**
   * Evaluates sticky boundaries and updates element status.
   *
   * Вычисляет границы прилипания и обновляет статус элемента.
   */
  protected readonly onScroll = (): void => {
    const stickyElement = this.stickyElement()
    const positionStyle = stickyElement.getPositionStyle()

    if (!positionStyle) {
      if (stickyElement.getElement()?.dataset.sticky !== undefined) {
        stickyElement.setStatus(false)
      }
      return
    }

    const positionElement = stickyElement.getPositionElement()

    if (positionElement) {
      stickyElement.setStatus(
        (
          positionStyle.top !== undefined
          && Math.abs(positionStyle.top - positionElement.top) <= this.boundaryTolerance
        )
        || (
          positionStyle.bottom !== undefined
          && Math.abs(positionStyle.bottom - positionElement.bottom) <= this.boundaryTolerance
        )
      )
    }
  }

  /**
   * Stop event listeners and cancel pending frame.
   *
   * Останавливает слушатели событий и отменяет ожидающий кадр анимации.
   */
  protected stop(): void {
    this.stopAnimationFrame()
    this.stopEventAll()
  }
}
