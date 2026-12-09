// ai-none

import { watch } from 'vue'
import {
  DesignLifecycleAbstract,
  EventItem
} from '@dxtmisha/functional'

import type { MotionStickyElement } from './MotionStickyElement'
import type { MotionStickyProps } from './props'

/**
 * Class for working with sticky element scrolling event bindings.
 * Manages passive scroll listeners, reactive target/container rebinding, animation-frame coalescing, and sticky boundary evaluation.
 *
 * Класс для работы с привязкой событий прокрутки липкого элемента.
 * Управляет пассивными слушателями прокрутки, реактивным перепривязыванием элемента/контейнера, объединением кадров анимации и вычислением границ прилипания.
 */
export class MotionStickyScroll extends DesignLifecycleAbstract {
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
   * Initialize scroll event listener.
   *
   * Инициализация слушателя события прокрутки.
   */
  protected make(): void {
    this.stop()

    const element = this.stickyElement().eventElement

    if (element) {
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
   * Evaluates sticky boundaries and updates element status on scroll.
   *
   * Вычисляет границы прилипания и обновляет статус элемента при прокрутке.
   */
  protected readonly onScroll = (): void => {
    const stickyElement = this.stickyElement()
    const positionStyle = stickyElement.getPositionStyle()

    if (positionStyle) {
      const positionElement = stickyElement.getPositionElement()

      if (positionElement) {
        stickyElement.setStatus(
          (
            positionStyle.top !== undefined
            && (
              positionStyle.top === Math.round(positionElement.top)
              || positionStyle.top === Math.floor(positionElement.top)
            )
          )
          || (
            positionStyle.bottom !== undefined
            && (
              positionStyle.bottom === Math.ceil(positionElement.bottom)
              || positionStyle.bottom === Math.floor(positionElement.bottom)
            )
          )
        )
      }
    }
  }

  /**
   * Stop scroll event listener and cancel pending frame.
   *
   * Останавливает слушатель событий прокрутки и отменяет ожидающий кадр анимации.
   */
  protected stop(): void {
    this.stopAnimationFrame()
    this.stopEventAll()
  }
}
