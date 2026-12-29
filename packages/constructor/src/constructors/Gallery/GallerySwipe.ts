import { type ConstrBind } from '@dxtmisha/functional'
import { isRtl } from '@dxtmisha/functional-basic'

import type { GallerySelected } from './GallerySelected'

/** Horizontal movement in pixels after which a touch counts as a swipe / Горизонтальное смещение в пикселях, после которого касание считается свайпом */
const SWIPE_DISTANCE = 40

/**
 * Swipe that starts on an arrow of the gallery. The arrows lie over the slides outside of
 * their scroll container, so the browser does not scroll the images from there.
 *
 * Свайп, начатый на стрелке галереи. Стрелки лежат поверх слайдов вне их прокручиваемого
 * контейнера, поэтому браузер оттуда изображения не прокручивает.
 */
export class GallerySwipe {
  /** Start point of the current touch / Начальная точка текущего касания */
  protected start?: { x: number, y: number }

  /**
   * Constructor for GallerySwipe.
   *
   * Конструктор для GallerySwipe.
   * @param selected lazy getter of the selection / ленивый геттер выбора
   */
  constructor(
    protected readonly selected: () => GallerySelected
  ) {}

  /**
   * Returns the touch listeners of an arrow button.
   *
   * Возвращает слушатели касаний кнопки-стрелки.
   * @returns button bindings / привязки кнопки
   */
  getBinds(): ConstrBind {
    return {
      onTouchstartPassive: this.onTouchStart,
      onTouchendPassive: this.onTouchEnd,
      onTouchcancelPassive: this.onTouchCancel
    }
  }

  /**
   * Remembers the start of a single finger touch.
   *
   * Запоминает начало касания одним пальцем.
   * @param event native touch event / нативное событие касания
   */
  readonly onTouchStart = (event: TouchEvent): void => {
    const touch = event.touches.length === 1 ? event.touches[0] : undefined

    this.start = touch ? { x: touch.clientX, y: touch.clientY } : undefined
  }

  /**
   * Changes the image if the finished touch was a horizontal swipe.
   *
   * Меняет изображение, если завершённое касание было горизонтальным свайпом.
   * @param event native touch event / нативное событие касания
   */
  readonly onTouchEnd = (event: TouchEvent): void => {
    const start = this.start
    const touch = event.changedTouches[0]

    this.start = undefined

    if (!start || !touch) {
      return
    }

    const horizontal = touch.clientX - start.x

    if (
      Math.abs(horizontal) < SWIPE_DISTANCE
      || Math.abs(horizontal) <= Math.abs(touch.clientY - start.y)
    ) {
      return
    }

    if ((horizontal < 0) !== isRtl()) {
      this.selected().next()
    } else {
      this.selected().previous()
    }
  }

  /**
   * Forgets a touch interrupted by the browser.
   *
   * Забывает касание, прерванное браузером.
   */
  readonly onTouchCancel = (): void => {
    this.start = undefined
  }
}
