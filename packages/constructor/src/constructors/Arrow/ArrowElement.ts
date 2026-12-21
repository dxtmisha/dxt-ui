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
   * Gets the element's unscaled bounding rectangle.
   *
   * Получает немасштабированный ограничивающий прямоугольник элемента.
   * @returns bounding rectangle or undefined / ограничивающий прямоугольник или undefined
   */
  getRect(): DOMRect | undefined {
    return this.getRectUnscaled(this.element.value)
  }

  /**
   * Gets the unscaled bounding rectangle of the arrow line element.
   *
   * Получает немасштабированный ограничивающий прямоугольник элемента линии стрелки.
   * @returns bounding rectangle or undefined / ограничивающий прямоугольник или undefined
   */
  getRectArrowLine(): DOMRect | undefined {
    const targetElement = this.element.value
      ?.querySelector(`.${this.naming.getSubClass('arrowLine')}`)

    return this.getRectUnscaled(targetElement)
  }

  /**
   * Gets the unscaled bounding rectangle of the border element.
   *
   * Получает немасштабированный ограничивающий прямоугольник элемента границы.
   * @returns bounding rectangle or undefined / ограничивающий прямоугольник или undefined
   */
  getRectBorder(): DOMRect | undefined {
    const targetElement = this.element.value
      ?.querySelector(`.${this.naming.getSubClass('border')}`)

    return this.getRectUnscaled(targetElement)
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
   * Reads the bounding rectangle while temporarily disabling parent scale transforms.
   *
   * Считывает ограничивающий прямоугольник, временно отключая масштабирующие трансформации родителя.
   * @param targetElement target DOM element to measure / целевой DOM-элемент для измерения
   * @returns bounding rectangle or undefined / ограничивающий прямоугольник или undefined
   */
  protected getRectUnscaled(targetElement?: Element | null): DOMRect | undefined {
    if (!targetElement) {
      return undefined
    }

    const parent = this.element.value?.parentElement

    if (!parent || !isDomRuntime()) {
      return targetElement.getBoundingClientRect()
    }

    const computedStyle = getComputedStyle(parent)
    const hasTransform = Boolean(
      computedStyle.transform
      && computedStyle.transform !== 'none'
      && !computedStyle.transform.startsWith('matrix(1, 0, 0, 1,')
      && !computedStyle.transform.startsWith('matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0,')
    )
    const hasScale = Boolean(
      computedStyle.scale
      && computedStyle.scale !== 'none'
    )

    if (!hasTransform && !hasScale) {
      return targetElement.getBoundingClientRect()
    }

    const previousTransition = parent.style.transition
    const previousTransform = parent.style.transform
    const previousScale = parent.style.scale

    parent.style.transition = 'none'

    if (hasTransform) {
      parent.style.transform = 'none'
    }

    if (hasScale) {
      parent.style.scale = 'none'
    }

    try {
      return targetElement.getBoundingClientRect()
    } finally {
      parent.style.transform = previousTransform
      parent.style.scale = previousScale
      parent.style.transition = previousTransition
    }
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
