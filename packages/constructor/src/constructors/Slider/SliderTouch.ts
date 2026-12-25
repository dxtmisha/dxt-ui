// ai-none

import {
  DesignLifecycleAbstract,
  getMouseClient,
  type ImageCoordinator,
  isDomRuntime
} from '@dxtmisha/functional'

import type { SliderDragEvent } from './SliderDragEvent'

import type { SliderProps } from './props'

/** Finger travel in pixels after which the direction of a gesture is known / Путь пальца в пикселях, после которого ясно направление жеста */
const TOUCH_SLOP = 5

/**
 * Class that waits for the direction of a touch before the slider reacts, so a swipe across the track scrolls the page.
 *
 * Класс, ожидающий направления касания до реакции слайдера, чтобы свайп поперёк дорожки прокручивал страницу.
 */
export class SliderTouch extends DesignLifecycleAbstract {
  /** Press to perform once the gesture belongs to the slider / Нажатие, выполняемое, когда жест относится к слайдеру */
  protected press: ((coordinate: number) => void) | undefined = undefined

  /** Point where the finger landed / Точка, в которой палец коснулся экрана */
  protected startPoint: ImageCoordinator | undefined = undefined

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param dragEvent getter returning drag event manager / функция, возвращающая менеджер событий перетаскивания
   */
  constructor(
    protected readonly props: Readonly<SliderProps>,
    protected readonly dragEvent: () => SliderDragEvent
  ) {
    super()
  }

  /**
   * Stops waiting when the component unmounts.
   *
   * Прекращает ожидание при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stop()
  }

  /**
   * Gives the gesture up when the browser cancels the touch.
   *
   * Отказывается от жеста, когда браузер отменяет касание.
   */
  readonly onTouchCancel = (): void => {
    this.stop()
  }

  /**
   * Treats a touch that ended without movement as a tap: presses and releases at its start point.
   *
   * Считает касание без перемещения тапом: нажимает и отпускает в начальной точке.
   * @param event touch event / событие касания
   */
  readonly onTouchEnd = (event: TouchEvent): void => {
    if (!this.press || event.touches.length > 0) {
      return
    }

    // A release away from the start or after scrolling is a swipe whose moves never arrived
    // Отпускание вдали от начала или после прокрутки — это свайп, движения которого не пришли
    if (!event.cancelable || !this.isNearStart(event)) {
      this.stop()
      return
    }

    event.preventDefault()
    this.begin()
    this.dragEvent().onPointerEnd()
  }

  /**
   * Starts dragging on movement along the track and leaves movement across it to the page.
   *
   * Начинает перетаскивание при движении вдоль дорожки и оставляет движение поперёк неё странице.
   * @param event touch event / событие касания
   */
  readonly onTouchMove = (event: TouchEvent): void => {
    if (!this.startPoint) {
      return
    }

    if (!event.cancelable || event.touches.length > 1) {
      this.stop()
      return
    }

    if (this.isNearStart(event)) {
      return
    }

    const point = getMouseClient(event)
    const deltaX = Math.abs(point.x - this.startPoint.x)
    const deltaY = Math.abs(point.y - this.startPoint.y)

    if (this.props.vertical ? deltaY < deltaX : deltaX < deltaY) {
      this.stop()
      return
    }

    event.preventDefault()
    this.begin()
    this.dragEvent().onPointerMove(event)
  }

  /**
   * Stops waiting for the direction of the current touch.
   *
   * Прекращает ожидание направления текущего касания.
   */
  stop(): void {
    this.press = undefined
    this.startPoint = undefined

    if (isDomRuntime()) {
      window.removeEventListener('touchmove', this.onTouchMove)
      window.removeEventListener('touchend', this.onTouchEnd)
      window.removeEventListener('touchcancel', this.onTouchCancel)
    }
  }

  /**
   * Waits for the direction of a single touch; a touch that stops page scrolling or adds a finger is ignored.
   *
   * Ждёт направления одиночного касания; касание, останавливающее прокрутку или добавляющее палец, игнорируется.
   * @param event touch start event / событие начала касания
   * @param press action receiving the start coordinate along the track / действие, получающее начальную координату вдоль дорожки
   */
  wait(event: TouchEvent, press: (coordinate: number) => void): void {
    this.stop()

    if (
      !isDomRuntime()
      || !event.cancelable
      || event.touches.length !== 1
    ) {
      return
    }

    this.press = press
    this.startPoint = getMouseClient(event)

    window.addEventListener('touchmove', this.onTouchMove, { passive: false })
    window.addEventListener('touchend', this.onTouchEnd)
    window.addEventListener('touchcancel', this.onTouchCancel)
  }

  /**
   * Checks whether the finger is still where it landed.
   *
   * Проверяет, остаётся ли палец там, где коснулся экрана.
   * @param event touch event / событие касания
   * @returns true if the travel is within the slop / true, если путь в пределах допуска
   */
  protected isNearStart(event: TouchEvent): boolean {
    const startPoint = this.startPoint

    if (!startPoint) {
      return false
    }

    const point = getMouseClient(event)

    return Math.max(
      Math.abs(point.x - startPoint.x),
      Math.abs(point.y - startPoint.y)
    ) < TOUCH_SLOP
  }

  /**
   * Performs the pending press at the start point.
   *
   * Выполняет отложенное нажатие в начальной точке.
   */
  protected begin(): void {
    const press = this.press
    const startPoint = this.startPoint

    this.stop()

    if (press && startPoint) {
      press(this.props.vertical ? startPoint.y : startPoint.x)
    }
  }
}
