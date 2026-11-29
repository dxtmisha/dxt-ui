import { type Ref } from 'vue'
import { type DesignName } from '@dxtmisha/functional'
import {
  getElementOrWindow,
  isDomRuntime,
  isString,
  setElementItemDataset,
  type ElementOrWindow
} from '@dxtmisha/functional-basic'

import type {
  HeadroomElementRect,
  HeadroomEventItem,
  HeadroomPropsInclude
} from '../../types/headroomTypes'

/**
 * Class for managing DOM elements, scroll target resolution, geometry measurements,
 * and attribute/style updates for Headroom.
 *
 * Класс для управления DOM-элементами, определения цели прокрутки, измерения геометрии
 * и обновления атрибутов и CSS-свойств для Headroom.
 */
export class HeadroomElement {
  /**
   * Constructor for HeadroomElement.
   *
   * Конструктор для HeadroomElement.
   * @param props input headroom properties / входные свойства headroom
   * @param element reference to target HTML element / ссылка на целевой HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly props: Readonly<HeadroomPropsInclude>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly naming: DesignName
  ) {
  }

  /**
   * Returns target element or window for scroll listening.
   *
   * Возвращает целевой элемент или окно для прослушивания прокрутки.
   * @returns scroll target element or window, or undefined in non-DOM runtime / элемент или окно для прокрутки, либо undefined вне DOM-среды
   */
  get eventElement(): ElementOrWindow | undefined {
    const scrollElement = this.props.scrollElement

    if (
      scrollElement
      && (!isString(scrollElement) || scrollElement.trim() !== '')
    ) {
      const targetElement = getElementOrWindow(scrollElement)

      if (targetElement) {
        return targetElement
      }
    }

    if (isDomRuntime()) {
      return window
    }

    return undefined
  }

  /**
   * Returns the target HTML element.
   *
   * Возвращает целевой HTML-элемент.
   * @returns target HTML element or undefined / целевой HTML-элемент или undefined
   */
  get(): HTMLElement | undefined {
    return this.element.value
  }

  /**
   * Returns top position relative to scroll element and height of element.
   *
   * Возвращает верхнюю позицию относительно элемента прокрутки и высоту элемента.
   * @returns object containing element height and top position / объект, содержащий высоту и верхнюю позицию элемента
   */
  getPosition(): HeadroomElementRect {
    const mainElement = this.get()

    if (mainElement) {
      const boundingClientRect = mainElement.getBoundingClientRect()

      return {
        height: boundingClientRect.height,
        top: boundingClientRect.top - this.getScrollElementTop()
      }
    }

    return {
      height: 0,
      top: 0
    }
  }

  /**
   * Returns current scroll position of event target element or window.
   *
   * Возвращает текущую позицию прокрутки целевого элемента или окна.
   * @returns current scroll position in pixels / текущее значение прокрутки в пикселях
   */
  getScroll(): number {
    const targetElement = this.eventElement

    if (targetElement) {
      if ('scrollY' in targetElement) {
        return targetElement.scrollY ?? 0
      }

      return targetElement.scrollTop ?? 0
    }

    return 0
  }

  /**
   * Returns top position of scroll element.
   *
   * Возвращает верхнюю позицию элемента прокрутки.
   * @returns top position of scroll element in pixels / верхняя позиция элемента прокрутки в пикселях
   */
  getScrollElementTop(): number {
    const scrollElement = this.eventElement

    if (
      scrollElement
      && isDomRuntime()
      && scrollElement !== window
      && 'getBoundingClientRect' in scrollElement
    ) {
      return scrollElement.getBoundingClientRect().top
    }

    return 0
  }

  /**
   * Updates data-* attributes on target HTML element.
   *
   * Обновляет data-* атрибуты на целевом HTML-элементе.
   * @param item headroom event metrics / метрики события headroom
   * @returns this instance / текущий экземпляр
   */
  updateData(item: Readonly<HeadroomEventItem>): this {
    const mainElement = this.get()

    if (mainElement) {
      setElementItemDataset(mainElement, 'headroom', this.getSticky(item.isSticky))
      setElementItemDataset(mainElement, 'headroomDirection', this.getDirection(item.valueDifference))
      setElementItemDataset(
        mainElement,
        'headroomTransform',
        item.transformThreshold > 0 ? item.transformThreshold : undefined
      )
    }

    return this
  }

  /**
   * Updates element CSS custom property for disappears scroll mode.
   *
   * Обновляет пользовательское CSS-свойство элемента для режима прокрутки disappears.
   * @param disappearsValue calculated top offset in pixels / вычисленное верхнее смещение в пикселях
   * @returns this instance / текущий экземпляр
   */
  updateDisappears(disappearsValue: number): this {
    const mainElement = this.get()

    if (mainElement) {
      const property = this.naming.getStyle('top')

      if (this.props.disappears) {
        this.setStyleProperty(mainElement, property, `${disappearsValue}px`)
      } else if (mainElement.style.getPropertyValue(property) !== '') {
        mainElement.style.removeProperty(property)
      }
    }

    return this
  }

  /**
   * Updates element transform CSS custom properties.
   *
   * Обновляет пользовательские свойства CSS трансформации элемента.
   * @param item headroom event metrics / метрики события headroom
   * @returns this instance / текущий экземпляр
   */
  updateTransform(item: Readonly<HeadroomEventItem>): this {
    const mainElement = this.get()

    if (mainElement) {
      this.setStyleProperty(mainElement, this.naming.getStyle('threshold'), `${item.transformThreshold}px`)
      this.setStyleProperty(mainElement, this.naming.getStyle('value'), `${item.transformValue}px`)
      this.setStyleProperty(mainElement, this.naming.getStyle('percent'), `${item.transformPercent}`)
      this.setStyleProperty(mainElement, this.naming.getStyle('difference'), `${item.valueDifference}px`)
    }

    return this
  }

  /**
   * Returns scroll direction state based on scroll offset difference.
   *
   * Возвращает состояние направления прокрутки на основе разницы смещения.
   * @param valueDifference scroll offset difference / разница смещения прокрутки
   * @returns scroll direction state / состояние направления прокрутки
   */
  protected getDirection(valueDifference: number): 'down' | 'up' | 'none' {
    if (valueDifference < 0) {
      return 'down'
    }

    if (valueDifference > 0) {
      return 'up'
    }

    return 'none'
  }

  /**
   * Returns sticky state string based on sticky flag.
   *
   * Возвращает строковое состояние прилипания на основе флага sticky.
   * @param isSticky sticky state flag / флаг состояния прилипания
   * @returns sticky state string / строковое состояние прилипания
   */
  protected getSticky(isSticky: boolean): 'sticky' | 'none' {
    return isSticky ? 'sticky' : 'none'
  }

  /**
   * Sets a CSS custom property on the target element only if its value has changed.
   *
   * Устанавливает пользовательское CSS-свойство на целевом элементе только при изменении его значения.
   * @param element target HTML element / целевой HTML-элемент
   * @param property CSS custom property name / имя пользовательского CSS-свойства
   * @param value CSS property value / значение CSS-свойства
   */
  private setStyleProperty(
    element: HTMLElement,
    property: string,
    value: string
  ): void {
    if (element.style.getPropertyValue(property) !== value) {
      element.style.setProperty(property, value)
    }
  }
}
