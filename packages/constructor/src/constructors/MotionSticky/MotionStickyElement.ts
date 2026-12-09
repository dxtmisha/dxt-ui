// ai-none

import { type Ref } from 'vue'
import {
  type ConstrEmit,
  getElement,
  getElementOrWindow,
  isDomRuntime,
  isWindow
} from '@dxtmisha/functional'

import type { MotionStickyPosition, MotionStickyStylePosition } from './basicTypes'
import type { MotionStickyProps } from './props'
import type { MotionStickyEmits } from './types'

/**
 * Class for working with sticky element position calculations.
 * Resolves scroll containers, computes sticky CSS and viewport offsets, and updates sticky dataset states, activity classes, and events.
 *
 * Класс для работы с вычислениями положения липкого элемента.
 * Определяет контейнеры прокрутки, вычисляет CSS- и viewport-смещения и обновляет dataset-состояния, классы активности и события прилипания.
 */
export class MotionStickyElement {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param element input element / элемент ввода
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    protected readonly props: Readonly<MotionStickyProps>,
    readonly element: Ref<HTMLElement | undefined>,
    protected readonly emits?: ConstrEmit<MotionStickyEmits>
  ) {}

  /**
   * Element for event management.
   *
   * Элемент для управления событием.
   * @returns scroll container element or window / элемент контейнера прокрутки или window
   */
  get eventElement(): HTMLElement | Window | undefined {
    if (isDomRuntime()) {
      if (this.props.elementScroll) {
        return getElementOrWindow(this.props.elementScroll)
      }

      return window
    }

    return undefined
  }

  /**
   * Element for control management.
   *
   * Элемент для контроля управления.
   * @returns scroll container or document scrolling element / контейнер прокрутки или элемент прокрутки документа
   */
  get focusElement(): HTMLElement | Element | undefined {
    if (isDomRuntime()) {
      const scrollElement = isWindow(this.props.elementScroll)
        ? undefined
        : getElement(this.props.elementScroll)

      return scrollElement
        ?? document.scrollingElement
        ?? document.documentElement
    }

    return undefined
  }

  /**
   * Returns target element.
   *
   * Возвращает целевой элемент.
   * @returns DOM element or undefined / DOM-элемент или undefined
   */
  getElement(): HTMLElement | undefined {
    return this.element.value ?? undefined
  }

  /**
   * Returns the current position of the element.
   *
   * Возвращает текущую позицию элемента.
   * @returns sticky positions / липкие позиции
   */
  getPositionElement(): MotionStickyPosition | undefined {
    const targetElement = this.element.value

    if (
      targetElement
      && isDomRuntime()
    ) {
      const focusElement = this.focusElement

      if (focusElement) {
        const targetRectangle = targetElement.getBoundingClientRect()
        const focusRectangle = focusElement.getBoundingClientRect()
        const isDocumentScroll = focusElement === document.scrollingElement
          || focusElement === document.documentElement
        const focusTop = isDocumentScroll
          ? (focusRectangle.top > 0 ? focusRectangle.top + focusElement.clientTop : 0)
          : focusRectangle.top + focusElement.clientTop
        const focusBorderBottom = this.parsePositionOffset(
          getComputedStyle(focusElement).borderBottomWidth
        ) ?? 0
        const focusBottom = isDocumentScroll && focusRectangle.bottom > window.innerHeight
          ? window.innerHeight
          : focusRectangle.bottom - focusBorderBottom
        const topOffset = Math.round(targetRectangle.top - focusTop)
        const bottomOffset = Math.round(focusBottom - targetRectangle.bottom)

        return {
          top: topOffset <= 0 ? 0 : topOffset,
          bottom: bottomOffset === 0 ? 0 : bottomOffset
        }
      }
    }

    return undefined
  }

  /**
   * Returns the position of the styles.
   *
   * Возвращает позицию стилей.
   * @returns sticky positions / липкие позиции
   */
  getPositionStyle(): MotionStickyStylePosition | undefined {
    const targetElement = this.element.value

    if (
      targetElement
      && isDomRuntime()
    ) {
      const computedStyle = getComputedStyle(targetElement)

      if (computedStyle.position === 'sticky') {
        return {
          top: this.parsePositionOffset(computedStyle.top),
          bottom: this.parsePositionOffset(computedStyle.bottom)
        }
      }
    }

    return undefined
  }

  /**
   * Change the attachment status.
   *
   * Изменить статус прикрепления.
   * @param stickyStatus status for change / статус для изменения
   */
  setStatus(stickyStatus: boolean): void {
    const targetElement = this.element.value

    if (targetElement) {
      const stickyValue = stickyStatus ? 'sticky' : 'none'
      const scrollState = this.getScrollState()

      const classActivity = this.props.classActivity?.trim()

      if (classActivity) {
        for (const className of classActivity.split(/\s+/)) {
          targetElement.classList.toggle(className, stickyStatus)
        }
      }

      if (this.updateSticky(stickyValue)) {
        this.emits?.('sticky', stickyStatus)
      }

      this.updateScrollState(scrollState)
    }
  }

  /**
   * Returns the current scroll state value.
   *
   * Возвращает текущее значение состояния прокрутки.
   * @returns scroll state status / статус состояния прокрутки
   */
  protected getScrollState(): string {
    const eventElement = this.eventElement

    if (
      eventElement
      && (
        (
          'scrollTop' in eventElement
          && eventElement.scrollTop === 0
        )
        || (
          'scrollY' in eventElement
          && eventElement.scrollY === 0
        )
      )
    ) {
      return 'zero'
    }

    return 'active'
  }

  /**
   * Set target dataset if scroll state has changed.
   *
   * Установка dataset при изменении статуса прокрутки.
   * @param scrollState value for change / значение для изменения
   * @returns true if scroll state has changed / true, если статус прокрутки изменился
   */
  protected updateScrollState(scrollState: string): boolean {
    const targetElement = this.element.value

    if (
      targetElement
      && scrollState !== targetElement.dataset.stickyScroll
    ) {
      targetElement.dataset.stickyScroll = scrollState
      return true
    }

    return false
  }

  /**
   * Set target dataset if sticky state has changed.
   *
   * Установка dataset при изменении статуса прикрепления.
   * @param stickyValue value for change / значение для изменения
   * @returns true if sticky state has changed / true, если статус прикрепления изменился
   */
  protected updateSticky(stickyValue: string): boolean {
    const targetElement = this.element.value

    if (
      targetElement
      && stickyValue !== targetElement.dataset.sticky
    ) {
      targetElement.dataset.sticky = stickyValue
      return true
    }

    return false
  }

  /**
   * Parses computed CSS offset value into finite pixels or undefined for auto/invalid values.
   *
   * Преобразует вычисленное CSS-значение смещения в число пикселей или undefined для auto/некорректных значений.
   * @param value computed style offset value / вычисленное CSS-значение смещения
   * @returns numeric offset in pixels or undefined / числовое смещение в пикселях или undefined
   */
  protected parsePositionOffset(value: string): number | undefined {
    const parsed = Number.parseFloat(value)

    if (Number.isFinite(parsed)) {
      return parsed === 0 ? 0 : parsed
    }

    return undefined
  }
}
