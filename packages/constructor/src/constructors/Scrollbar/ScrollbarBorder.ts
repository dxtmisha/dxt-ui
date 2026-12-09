// ai-none

import { type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  EventItem
} from '@dxtmisha/functional'

import type { ScrollbarProps } from './props'
import type { ScrollbarEmits } from './types'

/** Scroll shift offset threshold in pixels / Пороговое смещение скролла в пикселях */
const SCROLLBAR_SHIFT = 8

/**
 * ScrollbarBorder class provides functionality for updating scroll position and displaying borders.
 * It monitors scroll events and manages visual feedback for top and bottom scroll boundaries.
 *
 * Класс ScrollbarBorder предоставляет функциональность для обновления положения скролла и отображения границ.
 * Он отслеживает события скролла и управляет визуальной обратной связью для верхней и нижней границ скролла.
 */
export class ScrollbarBorder extends DesignLifecycleAbstract {
  /** Top boundary state / Состояние верхней границы */
  protected top?: boolean

  /** Bottom boundary state / Состояние нижней границы */
  protected bottom?: boolean

  /**
   * Constructor for ScrollbarBorder class.
   *
   * Конструктор класса ScrollbarBorder.
   * @param props properties / свойства
   * @param element scrollable container element / элемент контейнера скролла
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    protected readonly props: Readonly<ScrollbarProps>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly emits?: ConstrEmit<ScrollbarEmits>
  ) {
    super()
  }

  /**
   * Checks if border tracking is enabled.
   *
   * Проверяет, включено ли отслеживание границ.
   * @param props properties / свойства
   * @returns true if border tracking is active / true, если отслеживание границ активно
   */
  static is(props?: Readonly<ScrollbarProps>): boolean {
    return Boolean(
      props?.divider
      || props?.dividerTop
      || props?.dividerBottom
    )
  }

  /**
   * Updating the monitoring element for the event object.
   *
   * Обновление элемента слежения для объекта события.
   */
  readonly reset = (): void => {
    if (this.element.value) {
      this.toggle()
    } else {
      this.stop()
    }
  }

  /**
   * Initializes border tracking and reactive watchers after component mount.
   *
   * Инициализирует отслеживание границ и реактивные наблюдатели после монтирования компонента.
   */
  override readonly onMounted = (): void => {
    this.reset()

    this.stopWatch()
    this.registerWatch(
      watch([
        this.element,
        () => this.props.divider,
        () => this.props.dividerTop,
        () => this.props.dividerBottom
      ], this.reset)
    )
  }

  /**
   * Stops border tracking, resets boundary attributes, and disposes watchers on unmount.
   *
   * Останавливает отслеживание границ, сбрасывает атрибуты границ и очищает наблюдатели при демонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stop()
    this.stopAll()
  }

  /**
   * Start monitoring the scroll.
   *
   * Начать слежение за скроллом.
   */
  start(): void {
    const element = this.element.value

    if (!element) {
      return
    }

    if (this.hasEventItem('scroll')) {
      this.getEventItem<HTMLElement, Event>('scroll')?.setElement(element).start()
    } else {
      this.registerEventItem(
        'scroll',
        () => new EventItem<HTMLElement, Event>(element, ['scroll-sync', 'resize'], this.on),
        true
      )
    }

    const firstChild = element.children[0]

    if (firstChild instanceof HTMLElement) {
      if (this.hasEventItem('resize')) {
        this.getEventItem<HTMLElement, Event>('resize')?.setElement(firstChild).start()
      } else {
        this.registerEventItem(
          'resize',
          () => new EventItem<HTMLElement, Event>(firstChild, ['resize'], this.on),
          true
        )
      }
    } else {
      this.stopResize()
    }

    this.on()
  }

  /**
   * Stopping the monitoring of scroll changes.
   *
   * Остановка слежения за изменениями скролла.
   */
  stop(): void {
    this.stopEventAll()

    if (
      this.top !== undefined
      || this.bottom !== undefined
    ) {
      this.top = undefined
      this.bottom = undefined
      this.update()
    }
  }

  /**
   * Changing the monitoring status depending on the border parameter.
   *
   * Изменение статуса слежения в зависимости от параметра border.
   */
  toggle(): void {
    if (ScrollbarBorder.is(this.props)) {
      this.start()
    } else {
      this.stop()
    }
  }

  /**
   * Changing the data for class output.
   *
   * Изменение данных для вывода класса.
   * @param top status of the top border display / статус отображения верхнего бордера
   * @param bottom status of the bottom border display / статус отображения нижнего бордера
   * @returns this instance / текущий экземпляр
   */
  protected setData(
    top: boolean,
    bottom: boolean
  ): this {
    if (
      this.top !== top
      || this.bottom !== bottom
    ) {
      this.setTop(top, bottom)
        .setBottom(bottom)
        .update()
    }

    return this
  }

  /**
   * Sets the top boundary state and emits related events.
   *
   * Устанавливает состояние верхней границы и генерирует связанные события.
   * @param top status of the top border display / статус отображения верхнего бордера
   * @param bottom status of the bottom border display / статус отображения нижнего бордера
   * @returns this instance / текущий экземпляр
   */
  protected setTop(
    top: boolean,
    bottom: boolean = Boolean(this.bottom)
  ): this {
    if (this.top !== top) {
      const wasTop = this.top
      this.top = top

      const isTop = !top
      const isBottom = !bottom

      this.emits?.('top', isTop)
      this.emits?.('edge', isTop, isBottom, 'top')

      if (isTop) {
        this.emits?.('reachTop')
      } else if (wasTop !== undefined) {
        this.emits?.('leaveTop')
      }
    }

    return this
  }

  /**
   * Sets the bottom boundary state and emits related events.
   *
   * Устанавливает состояние нижней границы и генерирует связанные события.
   * @param bottom status of the bottom border display / статус отображения нижнего бордера
   * @returns this instance / текущий экземпляр
   */
  protected setBottom(bottom: boolean): this {
    if (this.bottom !== bottom) {
      const wasBottom = this.bottom
      this.bottom = bottom

      const isTop = !this.top
      const isBottom = !bottom

      this.emits?.('bottom', isBottom)
      this.emits?.('edge', isTop, isBottom, 'bottom')

      if (isBottom) {
        this.emits?.('reachBottom')
      } else if (wasBottom !== undefined) {
        this.emits?.('leaveBottom')
      }
    }
    return this
  }

  /**
   * Updates the list of active data attributes.
   *
   * Обновляет список активных data-атрибутов.
   */
  protected update(): void {
    const element = this.element.value

    if (element) {
      element.dataset.top = this.top ? 'top' : 'none'
      element.dataset.bottom = this.bottom ? 'bottom' : 'none'
      element.dataset.scrollbarDivider = this.top || this.bottom ? 'divider' : 'none'
    }
  }

  /**
   * Function for the event of monitoring scroll changes.
   *
   * Функция для события слежения за изменениями скролла.
   */
  protected readonly on = (): void => {
    const element = this.element.value

    if (element) {
      this.setData(
        element.scrollTop > SCROLLBAR_SHIFT,
        element.scrollTop < element.scrollHeight - element.clientHeight - SCROLLBAR_SHIFT
      )
    }
  }

  /**
   * Stopping the monitoring of resize changes.
   *
   * Остановка слежения за изменениями размера.
   */
  protected stopResize(): void {
    this.removeEventItem('resize')
  }
}
