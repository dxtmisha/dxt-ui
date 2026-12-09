// ai-none

import type {
  MotionFlipElementOrigin,
  MotionFlipElementSizeRect
} from './basicTypes'
import type { MotionFlipElement } from './MotionFlipElement'

/**
 * List of system CSS property suffixes applied to FLIP items.
 *
 * Список суффиксов системных CSS-свойств, применяемых к элементам FLIP.
 */
const MOTION_FLIP_STYLE_PROPERTIES = [
  'top',
  'left',
  'width',
  'width-to',
  'height',
  'height-to'
] as const

/**
 * Class for managing individual FLIP item elements.
 * Calculates bounding rectangles and manages system CSS properties for smooth transition.
 *
 * Класс для управления отдельными элементами FLIP.
 * Вычисляет прямоугольники размеров и управляет системными CSS-свойствами для плавного перехода.
 */
export class MotionFlipItem {
  /** Original element size and position rectangle / Исходный прямоугольник размера и положения элемента */
  protected original?: MotionFlipElementSizeRect

  /**
   * Constructor
   *
   * Конструктор
   * @param element item HTML element / HTML-элемент элемента
   * @param elementManager main element manager getter / геттер главного менеджера элемента
   */
  constructor(
    protected readonly element: HTMLElement,
    protected readonly elementManager: () => MotionFlipElement
  ) { }

  /**
   * Checks if target element matches this item HTML element.
   *
   * Проверяет, совпадает ли целевой элемент с HTML-элементом этого элемента.
   * @param target target element / целевой элемент
   * @returns true if elements match / true, если элементы совпадают
   */
  isElement(target?: EventTarget | null): boolean {
    return this.element === target
  }

  /**
   * Returns current bounding client rectangle of the item element.
   *
   * Возвращает текущий прямоугольник размеров элемента.
   * @returns DOMRect rectangle / прямоугольник DOMRect
   */
  getRectangle(): DOMRect {
    return this.element.getBoundingClientRect()
  }

  /**
   * Returns item rectangle normalized relative to the container scroll origin.
   *
   * Возвращает прямоугольник элемента, нормализованный относительно начала координат контейнера с учётом прокрутки.
   * @param origin optional pre-calculated container origin / необязательное предварительно вычисленное начало координат контейнера
   * @returns container-relative rectangle / прямоугольник относительно контейнера
   */
  getRelativeRectangle(
    origin: MotionFlipElementOrigin | undefined = this.elementManager().getOrigin()
  ): MotionFlipElementSizeRect {
    const rectangle = this.getRectangle()

    return {
      top: rectangle.top - (origin?.top ?? 0),
      left: rectangle.left - (origin?.left ?? 0),
      width: rectangle.width,
      height: rectangle.height
    }
  }

  /**
   * Updates CSS position and size variables for the item element based on original rectangle.
   *
   * Обновляет переменные CSS положения и размера для элемента на основе исходного прямоугольника.
   * @param currentRectangle pre-calculated current rectangle / предварительно вычисленный текущий прямоугольник
   * @returns current instance / текущий экземпляр
   */
  update(currentRectangle?: MotionFlipElementSizeRect): this {
    if (this.original) {
      const rectangle = currentRectangle ?? this.getRelativeRectangle()
      const className = this.elementManager().getClassName()

      this
        .setStyle('top', this.original.top - rectangle.top, className)
        .setStyle('left', this.original.left - rectangle.left, className)
        .setStyle('width', rectangle.width, className)
        .setStyle('width-to', this.original.width, className)
        .setStyle('height', rectangle.height, className)
        .setStyle('height-to', this.original.height, className)
        .addClass(className)
    }

    return this
  }

  /**
   * Removes item sub-class and resets system CSS properties on the element.
   *
   * Удаляет подкласс элемента и сбрасывает системные CSS-свойства с элемента.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    const className = this.elementManager().getClassName()

    return this
      .resetStyle(className)
      .removeClass(className)
  }

  /**
   * Initializes and caches the original size and container-relative position rectangle.
   *
   * Инициализирует и кэширует исходный прямоугольник размеров и положения относительно контейнера.
   * @param origin optional pre-calculated container origin / необязательное предварительно вычисленное начало координат контейнера
   * @returns current instance / текущий экземпляр
   */
  initOriginalSize(origin?: MotionFlipElementOrigin): this {
    this.original = this.getRelativeRectangle(origin)

    return this
  }

  /**
   * Returns item sub-class name.
   *
   * Возвращает название подкласса элемента.
   * @param className optional resolved base class name / необязательное вычисленное базовое имя класса
   * @returns item class name string / строка названия класса элемента
   */
  protected getItemClassName(
    className: string = this.elementManager().getClassName()
  ): string {
    return `${className}__item`
  }

  /**
   * Sets a custom CSS property on the item element.
   *
   * Устанавливает кастомное CSS-свойство для элемента.
   * @param name property name / название свойства
   * @param value property numeric value / числовое значение свойства
   * @param className optional resolved base class name / необязательное вычисленное базовое имя класса
   * @returns current instance / текущий экземпляр
   */
  protected setStyle(
    name: string,
    value: number,
    className: string = this.elementManager().getClassName()
  ): this {
    this.element.style.setProperty(`--${className}-sys-${name}`, `${value}px`)
    return this
  }

  /**
   * Adds item sub-class to the element.
   *
   * Добавляет подкласс элемента на элемент.
   * @param className optional resolved base class name / необязательное вычисленное базовое имя класса
   * @returns current instance / текущий экземпляр
   */
  protected addClass(
    className: string = this.elementManager().getClassName()
  ): this {
    this.element.classList.add(this.getItemClassName(className))
    return this
  }

  /**
   * Removes item sub-class from the element.
   *
   * Удаляет подкласс элемента с элемента.
   * @param className optional resolved base class name / необязательное вычисленное базовое имя класса
   * @returns current instance / текущий экземпляр
   */
  protected removeClass(
    className: string = this.elementManager().getClassName()
  ): this {
    this.element.classList.remove(this.getItemClassName(className))
    return this
  }

  /**
   * Removes a custom CSS property from the item element.
   *
   * Удаляет кастомное CSS-свойство с элемента.
   * @param name property name / название свойства
   * @param className optional resolved base class name / необязательное вычисленное базовое имя класса
   * @returns current instance / текущий экземпляр
   */
  protected removeStyle(
    name: string,
    className: string = this.elementManager().getClassName()
  ): this {
    this.element.style.removeProperty(`--${className}-sys-${name}`)
    return this
  }

  /**
   * Resets system CSS properties on the item element.
   *
   * Сбрасывает системные CSS-свойства с элемента.
   * @param className optional resolved base class name / необязательное вычисленное базовое имя класса
   * @returns current instance / текущий экземпляр
   */
  protected resetStyle(
    className: string = this.elementManager().getClassName()
  ): this {
    MOTION_FLIP_STYLE_PROPERTIES.forEach(name => this.removeStyle(name, className))
    return this
  }
}
