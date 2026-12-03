// ai-none

import type { WindowElement } from './WindowElement'

/**
 * Sentinel value for an "unset" client coordinate.
 * Used to distinguish the absence of data from a valid point (including 0,0).
 * -1 is chosen as a value that cannot occur for clientX/clientY within the visible viewport.
 *
 * Маркерное значение для «не заданных» координат клика пользователя.
 * Используется, чтобы отличать отсутствие данных от валидной точки (включая 0,0).
 * -1 выбран как значение, невозможное для clientX/clientY в видимой области.
 */
const WINDOW_NULL_VALUE = -1

/**
 * The class stores the coordinates of the mouse click. It is used for the opening
 * animation, when the element appears from the point of click. And also for the contextmenu event.
 *
 * Класс хранит координаты нажатия мыши. Используется для анимации открытия,
 * когда элемент появляется от точки нажатия. А также для события contextmenu.
 */
export class WindowClient {
  /** Client X coordinate / Клиентская координата X */
  protected x: number = WINDOW_NULL_VALUE
  /** Client Y coordinate / Клиентская координата Y */
  protected y: number = WINDOW_NULL_VALUE

  /**
   * Constructor.
   *
   * Конструктор.
   * @param element function returning element manager / функция, возвращающая менеджер элементов
   */
  constructor(
    protected readonly element: () => WindowElement
  ) {
  }

  /**
   * Checks if the button was pressed.
   *
   * Проверяет, было ли нажатие на кнопку.
   * @returns true if coordinates are set / true, если координаты заданы
   */
  is(): boolean {
    return this.x !== WINDOW_NULL_VALUE && this.y !== WINDOW_NULL_VALUE
  }

  /**
   * Checks if the coordinates are at the origin (0,0).
   *
   * Проверяет, находятся ли координаты в начале координат (0,0).
   * @returns true if coordinates are (0, 0) / true, если координаты равны (0, 0)
   */
  isZero(): boolean {
    return this.x === 0 && this.y === 0
  }

  /**
   * Returns the X coordinate.
   *
   * Возвращает координату X.
   * @returns X coordinate / координата X
   */
  getX(): number {
    return this.x
  }

  /**
   * Returns the Y coordinate.
   *
   * Возвращает координату Y.
   * @returns Y coordinate / координата Y
   */
  getY(): number {
    return this.y
  }

  /**
   * Returns the shift along the X coordinate.
   *
   * Возвращает сдвиг по координате X.
   * @param value reference X position / опорная позиция X
   * @returns shift along X / сдвиг по оси X
   */
  getShiftX(value: number): number {
    return this.x - value
  }

  /**
   * Returns the shift along the Y coordinate.
   *
   * Возвращает сдвиг по координате Y.
   * @param value reference Y position / опорная позиция Y
   * @returns shift along Y / сдвиг по оси Y
   */
  getShiftY(value: number): number {
    return this.y - value
  }

  /**
   * Changes the coordinates.
   *
   * Изменяет координаты.
   * @param x value of X / значение X
   * @param y value of Y / значение Y
   * @returns this instance / текущий экземпляр
   */
  set(x: number, y: number): this {
    this.x = x
    this.y = y

    return this
  }

  /**
   * The method updates the current position.
   *
   * Метод обновляет текущее положение.
   * @returns this instance / текущий экземпляр
   */
  update(): this {
    if (
      this.is()
      && this.isZero()
    ) {
      const rect = this.element().getControlRect()

      if (rect) {
        this.set(
          rect.left + (rect.width / 2),
          rect.top + (rect.height / 2)
        )
      }
    }

    return this
  }

  /**
   * Resets all data to initial values.
   *
   * Сбрасывает все данные к начальным значениям.
   * @returns this instance / текущий экземпляр
   */
  reset(): this {
    this.x = WINDOW_NULL_VALUE
    this.y = WINDOW_NULL_VALUE

    return this
  }
}
