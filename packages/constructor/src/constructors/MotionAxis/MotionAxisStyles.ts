// ai-none

import type { Ref } from 'vue'
import { type DesignName, isRtl } from '@dxtmisha/functional'

import type { MotionAxisSelected } from './MotionAxisSelected'

/**
 * Class for managing dynamic CSS variables and layout coordinates for transition slides.
 * It measures slide rectangles and sets custom properties for animations on the component container.
 *
 * Класс для управления динамическими CSS-переменными и координатами макета переходных слайдов.
 * Измеряет прямоугольники слайдов и устанавливает пользовательские свойства для анимации на контейнере компонента.
 */
export class MotionAxisStyles {
  /** Cached CSS custom property name for top offset / Кэшированное имя CSS-переменной смещения сверху */
  protected readonly styleTop: string
  /** Cached CSS custom property name for inline-start offset / Кэшированное имя CSS-переменной смещения от начала строки */
  protected readonly styleLeft: string
  /** Cached CSS custom property name for outgoing slide width / Кэшированное имя CSS-переменной ширины уходящего слайда */
  protected readonly styleWidth: string
  /** Cached CSS custom property name for outgoing slide height / Кэшированное имя CSS-переменной высоты уходящего слайда */
  protected readonly styleHeight: string
  /** Cached CSS custom property name for incoming slide height / Кэшированное имя CSS-переменной высоты входящего слайда */
  protected readonly styleNextHeight: string

  /**
   * Constructor for initializing style coordinators.
   *
   * Конструктор для инициализации координаторов стилей.
   * @param element window element / элемент окна
   * @param naming component naming helper / помощник именования компонента
   * @param selected getter for managing the active element / геттер для управления активным элементом
   */
  constructor(
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly naming: DesignName,
    protected readonly selected: () => MotionAxisSelected
  ) {
    this.styleTop = naming.getStyle('top')
    this.styleLeft = naming.getStyle('left')
    this.styleWidth = naming.getStyle('width')
    this.styleHeight = naming.getStyle('height')
    this.styleNextHeight = naming.getStyle('next-height')
  }

  /**
   * Calculates boundaries of the outgoing slide and sets absolute offset variables.
   *
   * Вычисляет границы уходящего слайда и устанавливает переменные абсолютного смещения.
   * @param slide slide title / название слайда
   */
  add(
    slide?: string
  ): void {
    const element = this.element.value

    if (
      slide !== undefined
      && element
    ) {
      const item = this.getItemElement(element, slide)

      if (item) {
        const geometry = this.getItemGeometry(element, item)

        if (geometry) {
          element.style.setProperty(this.styleTop, `${geometry.top}px`)
          element.style.setProperty(this.styleLeft, `${geometry.inlineStart}px`)
          element.style.setProperty(this.styleWidth, `${geometry.width}px`)
          element.style.setProperty(this.styleHeight, `${geometry.height}px`)
        }
      }
    }
  }

  /**
   * Calculates boundaries of the incoming slide and sets next element transition height variable.
   *
   * Вычисляет границы входящего слайда и устанавливает переменную высоты перехода следующего элемента.
   */
  addNext(): void {
    const element = this.element.value
    const selected = this.selected().item.value

    if (
      element
      && selected !== undefined
    ) {
      const item = this.getItemElement(element, selected)

      if (item) {
        const height = this.getItemHeight(element, item)

        if (height !== undefined) {
          element.style.setProperty(this.styleNextHeight, `${height}px`)
        }
      }
    }
  }

  /**
   * Cleans up and removes all dynamic transition CSS variables from component style sheet.
   *
   * Очищает и удаляет все динамические CSS-переменные переходов из таблицы стилей компонента.
   */
  remove(): void {
    const element = this.element.value

    if (element) {
      element.style.removeProperty(this.styleTop)
      element.style.removeProperty(this.styleLeft)
      element.style.removeProperty(this.styleWidth)
      element.style.removeProperty(this.styleHeight)
      element.style.removeProperty(this.styleNextHeight)
    }
  }

  /**
   * Finds a direct child slide element matching the given key.
   *
   * Находит прямой дочерний элемент слайда, соответствующий указанному ключу.
   * @param element container element / элемент контейнера
   * @param key slide identifier / идентификатор слайда
   * @returns matching slide element or null / найденный элемент слайда или null
   */
  protected getItemElement(
    element: HTMLDivElement,
    key: string
  ): Element | null {
    for (let index = 0, length = element.children.length; index < length; index++) {
      const child = element.children[index]

      if (child?.getAttribute('data-key') === key) {
        return child
      }
    }

    return null
  }

  /**
   * Computes transform-independent layout geometry of a slide relative to its container.
   * Prefers layout offset metrics when the container is the element's offsetParent so active CSS transforms
   * (translate/scale) never skew outgoing coordinates; falls back to getBoundingClientRect() otherwise.
   *
   * Вычисляет не зависящую от CSS-трансформаций геометрию слайда относительно контейнера.
   * Предпочитает offset-метрики, когда контейнер является offsetParent слайда, чтобы активные transform/translate/scale
   * не искажали координаты уходящего слайда; в остальных случаях использует getBoundingClientRect().
   * @param element container element / элемент контейнера
   * @param item slide element / элемент слайда
   * @returns layout geometry or undefined / геометрия макета или undefined
   */
  protected getItemGeometry(
    element: HTMLDivElement,
    item: Element
  ): { top: number, inlineStart: number, width: number, height: number } | undefined {
    if (
      item instanceof HTMLElement
      && item.offsetParent === element
    ) {
      const inlineStart = isRtl(element)
        ? element.clientWidth - item.offsetLeft - item.offsetWidth
        : item.offsetLeft

      return {
        top: item.offsetTop,
        inlineStart,
        width: item.offsetWidth,
        height: item.offsetHeight
      }
    }

    const itemRect = item.getBoundingClientRect()
    const elementRect = element.getBoundingClientRect()

    if (itemRect && elementRect) {
      const inlineStart = isRtl(element)
        ? elementRect.right - itemRect.right
        : itemRect.left - elementRect.left

      return {
        top: itemRect.top - elementRect.top,
        inlineStart,
        width: itemRect.width,
        height: itemRect.height
      }
    }

    return undefined
  }

  /**
   * Computes transform-independent height of the incoming slide.
   * Prefers offsetHeight when the container is the element's offsetParent so Z-axis scale does not shrink next-height.
   *
   * Вычисляет не зависящую от CSS-трансформаций высоту входящего слайда.
   * Предпочитает offsetHeight, когда контейнер является offsetParent, чтобы масштабирование по оси Z не искажало next-height.
   * @param element container element / элемент контейнера
   * @param item slide element / элемент слайда
   * @returns slide height in pixels or undefined / высота слайда в пикселях или undefined
   */
  protected getItemHeight(
    element: HTMLDivElement,
    item: Element
  ): number | undefined {
    if (
      item instanceof HTMLElement
      && item.offsetParent === element
    ) {
      return item.offsetHeight
    }

    return item.getBoundingClientRect()?.height
  }
}
