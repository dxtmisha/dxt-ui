/**
 * Callback function executed during layout change update.
 *
 * Функция обратного вызова, выполняемая при обновлении макета.
 */
export type MotionFlipCallback = () => Promise<void> | void

/**
 * Type describing container coordinate origin adjusted for scroll.
 *
 * Тип, описывающий начало координат контейнера с учётом прокрутки.
 */
export type MotionFlipElementOrigin = {
  /** Top coordinate / Верхняя координата */
  top: number
  /** Left coordinate / Левая координата */
  left: number
}

/**
 * Type describing element size and position rectangle.
 *
 * Тип, описывающий прямоугольник размера и положения элемента.
 */
export type MotionFlipElementSizeRect = {
  /** Top coordinate / Верхняя координата */
  top: number
  /** Left coordinate / Левая координата */
  left: number
  /** Width value / Значение ширины */
  width: number
  /** Height value / Значение высоты */
  height: number
}
