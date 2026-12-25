// ai-none

import {
  DesignLifecycleAbstract,
  getMouseClientX,
  getMouseClientY,
  isDomRuntime
} from '@dxtmisha/functional'

import type { SliderEmit } from './SliderEmit'
import type { SliderGo } from './SliderGo'
import type { SliderValue } from './SliderValue'

import type { SliderValueType } from './basicTypes'
import type { SliderProps } from './props'

/**
 * Class for managing global drag interaction events and pointer movements for slider.
 *
 * Класс для управления глобальными событиями перетаскивания и перемещения указателя слайдера.
 */
export class SliderDragEvent extends DesignLifecycleAbstract {
  /** Latest queued pointer coordinate for the next animation frame / Последняя координата указателя в очереди на следующий кадр анимации */
  protected pendingCoordinate: number | undefined = undefined

  /** Previous pointer position for drag optimization / Предыдущая позиция указателя для оптимизации перетаскивания */
  protected previousPointerPosition: number | undefined = undefined

  /** Value the current drag started from / Значение, с которого началось текущее перетаскивание */
  protected startValue: SliderValueType | undefined = undefined

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param emitsItem getter returning event emission manager / функция, возвращающая менеджер эмита событий
   * @param go getter returning navigation step manager / функция, возвращающая менеджер навигации и шагов
   * @param value getter returning slider value bounds manager / функция, возвращающая менеджер значений слайдера
   */
  constructor(
    protected readonly props: Readonly<SliderProps>,
    protected readonly emitsItem: () => SliderEmit,
    protected readonly go: () => SliderGo,
    protected readonly value: () => SliderValue
  ) {
    super()
  }

  /**
   * Cleans up global drag event listeners when the component unmounts.
   *
   * Очищает глобальные слушатели событий перетаскивания при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stop()
  }

  /**
   * Extracts pointer coordinate value from MouseEvent or TouchEvent.
   *
   * Извлекает значение координаты указателя из MouseEvent или TouchEvent.
   * @param event pointer or touch event / событие указателя или касания
   * @returns numeric coordinate / числовая координата
   */
  getCoordinates(event: MouseEvent | TouchEvent): number {
    return this.props.vertical
      ? getMouseClientY(event)
      : getMouseClientX(event)
  }

  /**
   * Global pointer end/up/cancel/blur event listener. Emits change when the drag changed the value.
   *
   * Глобальный слушатель завершения или отмены перемещения указателя. Отправляет change, если значение изменилось.
   * @param event event that ended the drag / событие, завершившее перетаскивание
   */
  readonly onPointerEnd = (event?: Event): void => {
    // Keeps the browser from emulating mouse events after a touch drag
    // Не даёт браузеру эмулировать события мыши после перетаскивания пальцем
    if (event && 'changedTouches' in event && event.cancelable) {
      event.preventDefault()
    }

    this.flushPendingMove()
    this.stop()

    if (!this.value().isEqual(this.startValue)) {
      this.emitsItem().emit('change')
    }
  }

  /**
   * Global pointer move event listener.
   *
   * Глобальный слушатель события перемещения указателя.
   * @param event MouseEvent or TouchEvent / событие мыши или касания
   */
  readonly onPointerMove = (event: MouseEvent | TouchEvent): void => {
    if (this.isNoButtons(event)) {
      this.onPointerEnd()
      return
    }

    if ('touches' in event && event.cancelable) {
      event.preventDefault()
    }

    const coordinate = this.getCoordinates(event)

    if (coordinate !== this.previousPointerPosition) {
      this.scheduleMove(coordinate)
    }
  }

  /**
   * Starts drag global event listeners.
   *
   * Запускает глобальные слушатели событий перетаскивания.
   * @param startValue value before the drag / значение до перетаскивания
   */
  start(startValue?: SliderValueType): void {
    this.stop()
    this.startValue = startValue

    if (isDomRuntime()) {
      window.addEventListener('mousemove', this.onPointerMove)
      window.addEventListener('mouseup', this.onPointerEnd)
      window.addEventListener('touchmove', this.onPointerMove, { passive: false })
      window.addEventListener('touchend', this.onPointerEnd)
      window.addEventListener('touchcancel', this.onPointerEnd)
      window.addEventListener('pointercancel', this.onPointerEnd)
      window.addEventListener('blur', this.onPointerEnd)
    }
  }

  /**
   * Stops drag global event listeners.
   *
   * Останавливает глобальные слушатели событий перетаскивания.
   */
  stop(): void {
    this.cancelMoveFrame()
    this.previousPointerPosition = undefined

    if (isDomRuntime()) {
      window.removeEventListener('mousemove', this.onPointerMove)
      window.removeEventListener('mouseup', this.onPointerEnd)
      window.removeEventListener('touchmove', this.onPointerMove)
      window.removeEventListener('touchend', this.onPointerEnd)
      window.removeEventListener('touchcancel', this.onPointerEnd)
      window.removeEventListener('pointercancel', this.onPointerEnd)
      window.removeEventListener('blur', this.onPointerEnd)
    }
  }

  /**
   * Checks whether a mouse moves with no button pressed, which means its release was lost.
   *
   * Проверяет, движется ли мышь без нажатых кнопок, то есть её отпускание потеряно.
   * @param event MouseEvent or TouchEvent / событие мыши или касания
   * @returns true if no mouse button is pressed / true, если кнопки мыши не нажаты
   */
  protected isNoButtons(event: MouseEvent | TouchEvent): boolean {
    return typeof MouseEvent === 'function'
      && event instanceof MouseEvent
      && event.buttons === 0
  }

  /**
   * Cancels any pending animation frame without applying queued coordinates.
   *
   * Отменяет ожидающий кадр анимации без применения накопленных координат.
   */
  protected cancelMoveFrame(): void {
    this.stopAnimationFrame()
    this.pendingCoordinate = undefined
  }

  /**
   * Flushes queued pointer coordinate to the slider navigation helper.
   *
   * Применяет отложенную координату указателя к помощнику навигации слайдера.
   */
  protected readonly flushMove = (): void => {
    const coordinate = this.pendingCoordinate
    this.pendingCoordinate = undefined

    if (
      coordinate !== undefined
      && coordinate !== this.previousPointerPosition
    ) {
      this.previousPointerPosition = coordinate
      this.go().updateFromCoordinate(coordinate)
    }
  }

  /**
   * Cancels pending animation frame and synchronously applies the last queued coordinate.
   *
   * Отменяет ожидающий кадр анимации и синхронно применяет последнюю накопленную координату.
   */
  protected flushPendingMove(): void {
    if (this.animationFrameStops?.length) {
      this.stopAnimationFrame()
      this.flushMove()
    }
  }

  /**
   * Queues pointer coordinate update for the next animation frame.
   *
   * Ставит обновление координаты указателя в очередь на следующий кадр анимации.
   * @param coordinate pointer coordinate / координата указателя
   */
  protected scheduleMove(coordinate: number): void {
    this.pendingCoordinate = coordinate

    if (!this.animationFrameStops?.length) {
      if (typeof requestAnimationFrame === 'function') {
        this.startAnimationFrame(this.flushMove, true)
      } else {
        this.flushMove()
      }
    }
  }
}
