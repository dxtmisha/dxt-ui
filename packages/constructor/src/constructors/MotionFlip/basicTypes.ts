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
 * Type describing container dimensions snapshot for resize change detection.
 *
 * Тип, описывающий снимок размеров контейнера для обнаружения изменений размера.
 */
export type MotionFlipElementSize = {
  /** Width value / Значение ширины */
  width: number
  /** Height value / Значение высоты */
  height: number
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

/**
 * Type describing cached CSS custom property names used for FLIP item animations.
 *
 * Тип, описывающий кэшированные имена CSS-переменных для FLIP-анимации элементов.
 */
export type MotionFlipStyleProperties = {
  /** Top offset CSS custom property / CSS-переменная смещения сверху */
  top: string
  /** Left offset CSS custom property / CSS-переменная смещения слева */
  left: string
  /** Target width CSS custom property / CSS-переменная целевой ширины */
  width: string
  /** Original width CSS custom property / CSS-переменная исходной ширины */
  widthTo: string
  /** Target height CSS custom property / CSS-переменная целевой высоты */
  height: string
  /** Original height CSS custom property / CSS-переменная исходной высоты */
  heightTo: string
}
