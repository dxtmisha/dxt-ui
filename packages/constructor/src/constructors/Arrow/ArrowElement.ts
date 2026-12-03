// ai-none

import { type Ref } from 'vue'
import {
  type DesignName,
  isDomRuntime,
  toNumber
} from '@dxtmisha/functional'

/**
 * Class for working with the arrow element.
 * It provides methods for obtaining the size, coordinates, and CSS variables of the arrow.
 *
 * Класс для работы с элементом стрелки.
 * Предоставляет методы для получения размеров, координат и CSS-переменных стрелки.
 */
export class ArrowElement {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param element arrow element / элемент стрелки
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    readonly element: Ref<HTMLElement | undefined>,
    protected readonly naming: DesignName
  ) {
  }

  /**
   * Gets the width of the arrow.
   *
   * Получает ширину стрелки.
   * @returns arrow width in pixels / ширина стрелки в пикселях
   */
  get width(): number {
    const size = this.getStyleProperty(this.nameArrowWidth)

    if (size) {
      return toNumber(size)
    }

    return 0
  }

  /**
   * Gets the height of the arrow.
   *
   * Получает высоту стрелки.
   * @returns arrow height in pixels / высота стрелки в пикселях
   */
  get height(): number {
    const size = this.getStyleProperty(this.nameArrowHeight)

    if (size) {
      return toNumber(size)
    }

    return 0
  }

  /**
   * Checks that the element exists.
   *
   * Проверяет, что элемент существует.
   * @returns element existence status / статус существования элемента
   */
  is(): this is { element: Ref<HTMLElement> } {
    return Boolean(this.element.value)
  }

  /**
   * Gets the element's bounding rectangle.
   *
   * Получает ограничивающий прямоугольник элемента.
   * @returns bounding rectangle or undefined / ограничивающий прямоугольник или undefined
   */
  getRect(): DOMRect | undefined {
    return this.element.value?.getBoundingClientRect()
  }

  /**
   * Gets the bounding rectangle of the arrow line element.
   *
   * Получает ограничивающий прямоугольник элемента линии стрелки.
   * @returns bounding rectangle or undefined / ограничивающий прямоугольник или undefined
   */
  getRectArrowLine(): DOMRect | undefined {
    return this.element.value
      ?.querySelector(`.${this.naming.getSubClass('arrowLine')}`)
      ?.getBoundingClientRect()
  }

  /**
   * Gets the bounding rectangle of the border element.
   *
   * Получает ограничивающий прямоугольник элемента границы.
   * @returns bounding rectangle or undefined / ограничивающий прямоугольник или undefined
   */
  getRectBorder(): DOMRect | undefined {
    return this.element.value
      ?.querySelector(`.${this.naming.getSubClass('border')}`)
      ?.getBoundingClientRect()
  }

  /** The name of the arrow width variable / Имя переменной ширины стрелки */
  protected get nameArrowWidth(): string {
    return `--${this.naming.getName()}-arrowWidth`
  }

  /** The name of the arrow height variable / Имя переменной высоты стрелки */
  protected get nameArrowHeight(): string {
    return `--${this.naming.getName()}-arrowHeight`
  }

  /**
   * Gets a CSS property value from the element's computed styles.
   *
   * Получает значение CSS-свойства из вычисленных стилей элемента.
   * @param propertyName CSS property name / имя CSS-свойства
   * @returns CSS property value or undefined / значение CSS-свойства или undefined
   */
  protected getStyleProperty(propertyName: string): string | undefined {
    if (
      this.is()
      && isDomRuntime()
    ) {
      return getComputedStyle(this.element.value)
        .getPropertyValue(propertyName)
    }

    return undefined
  }
}
