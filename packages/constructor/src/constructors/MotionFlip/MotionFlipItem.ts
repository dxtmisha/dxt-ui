// ai-none

import type { MotionFlipElementSizeRect } from './basicTypes'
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
  isElement(target?: HTMLElement | null): boolean {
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
   * Updates CSS position and size variables for the item element based on original rectangle.
   *
   * Обновляет переменные CSS положения и размера для элемента на основе исходного прямоугольника.
   * @param currentRectangle pre-calculated current rectangle / предварительно вычисленный текущий прямоугольник
   * @returns current instance / текущий экземпляр
   */
  update(currentRectangle?: DOMRect): this {
    if (this.original) {
      const rectangle = currentRectangle ?? this.getRectangle()

      this
        .setStyle('top', this.original.top - rectangle.top)
        .setStyle('left', this.original.left - rectangle.left)
        .setStyle('width', rectangle.width)
        .setStyle('width-to', this.original.width)
        .setStyle('height', rectangle.height)
        .setStyle('height-to', this.original.height)
        .addClass()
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
    return this
      .resetStyle()
      .removeClass()
  }

  /**
   * Initializes and caches the original size and position rectangle.
   *
   * Инициализирует и кэширует исходный прямоугольник размера и положения.
   * @returns current instance / текущий экземпляр
   */
  initOriginalSize(): this {
    const rectangle = this.element.getBoundingClientRect()

    this.original = {
      top: rectangle.top,
      left: rectangle.left,
      width: rectangle.width,
      height: rectangle.height
    }

    return this
  }

  /**
   * Returns item sub-class name.
   *
   * Возвращает название подкласса элемента.
   * @returns item class name string / строка названия класса элемента
   */
  protected getItemClassName(): string {
    return `${this.elementManager().getClassName()}__item`
  }

  /**
   * Sets a custom CSS property on the item element.
   *
   * Устанавливает кастомное CSS-свойство для элемента.
   * @param name property name / название свойства
   * @param value property numeric value / числовое значение свойства
   * @returns current instance / текущий экземпляр
   */
  protected setStyle(name: string, value: number): this {
    const className = this.elementManager().getClassName()
    this.element.style.setProperty(`--${className}-sys-${name}`, `${value}px`)
    return this
  }

  /**
   * Adds item sub-class to the element.
   *
   * Добавляет подкласс элемента на элемент.
   * @returns current instance / текущий экземпляр
   */
  protected addClass(): this {
    this.element.classList.add(this.getItemClassName())
    return this
  }

  /**
   * Removes item sub-class from the element.
   *
   * Удаляет подкласс элемента с элемента.
   * @returns current instance / текущий экземпляр
   */
  protected removeClass(): this {
    this.element.classList.remove(this.getItemClassName())
    return this
  }

  /**
   * Removes a custom CSS property from the item element.
   *
   * Удаляет кастомное CSS-свойство с элемента.
   * @param name property name / название свойства
   * @returns current instance / текущий экземпляр
   */
  protected removeStyle(name: string): this {
    const className = this.elementManager().getClassName()
    this.element.style.removeProperty(`--${className}-sys-${name}`)
    return this
  }

  /**
   * Resets system CSS properties on the item element.
   *
   * Сбрасывает системные CSS-свойства с элемента.
   * @returns current instance / текущий экземпляр
   */
  protected resetStyle(): this {
    MOTION_FLIP_STYLE_PROPERTIES.forEach(name => this.removeStyle(name))
    return this
  }
}
