// ai-none

import { isDomRuntime } from '@dxtmisha/functional'
import type { WindowClassesData } from './WindowClassesData'
import type { WindowElement } from './WindowElement'

/**
 * A class for working with coordinates.
 *
 * Класс для работы с координатами.
 */
export class WindowCoordinates {
  /** Top coordinate of control / Верхняя координата элемента управления */
  protected top: number = 0
  /** Right coordinate of control / Правая координата элемента управления */
  protected right: number = 0
  /** Bottom coordinate of control / Нижняя координата элемента управления */
  protected bottom: number = 0
  /** Left coordinate of control / Левая координата элемента управления */
  protected left: number = 0
  /** Width of window element / Ширина элемента окна */
  protected width: number = 0
  /** Height of window element / Высота элемента окна */
  protected height: number = 0
  /** Height of window body used for the location / Высота тела окна, использованная для положения */
  protected bodyHeight: number = 0
  /** Viewport inner width / Внутренняя ширина окна браузера */
  protected innerWidth: number = 0
  /** Viewport inner height / Внутренняя высота окна браузера */
  protected innerHeight: number = 0
  /** Width of control element / Ширина элемента управления */
  protected controlWidth: number = 0
  /** Height of control element / Высота элемента управления */
  protected controlHeight: number = 0
  /** Computed vertical padding / Вычисленный вертикальный отступ */
  protected padding: number = 0
  /** Calculated vertical location string / Вычисленная строка вертикального положения */
  protected location: string = ''

  /**
   * Constructor.
   *
   * Конструктор.
   * @param classes function returning an object for working with classes and searching for elements / функция, возвращающая объект для работы с классами и поиском элементов
   * @param element function returning element manager / функция, возвращающая менеджер элементов
   */
  constructor(
    protected readonly classes: () => WindowClassesData,
    protected readonly element: () => WindowElement
  ) {
  }

  /**
   * Returns the distance from the top point.
   *
   * Возвращает расстояние от верхней точки.
   * @returns top coordinate / верхняя координата
   */
  getTop(): number {
    return this.top
  }

  /**
   * Returns the distance from the right point.
   *
   * Возвращает расстояние от правой точки.
   * @returns right coordinate / правая координата
   */
  getRight(): number {
    return this.right
  }

  /**
   * Returns the distance from the lower point.
   *
   * Возвращает расстояние от нижней точки.
   * @returns bottom coordinate / нижняя координата
   */
  getBottom(): number {
    return this.bottom
  }

  /**
   * Returns the distance from the left point.
   *
   * Возвращает расстояние от левой точки.
   * @returns left coordinate / левая координата
   */
  getLeft(): number {
    return this.left
  }

  /**
   * Returns the width of the element.
   *
   * Возвращает ширину элемента.
   * @returns element width / ширина элемента
   */
  getWidth(): number {
    return this.width
  }

  /**
   * Returns the height of the element.
   *
   * Возвращает высоту элемента.
   * @returns element height / высота элемента
   */
  getHeight(): number {
    return this.height
  }

  /**
   * Returns the width of the window.
   *
   * Возвращает ширину окна.
   * @returns viewport inner width / внутренняя ширина окна браузера
   */
  getInnerWidth(): number {
    return this.innerWidth
  }

  /**
   * Returns the height of the window.
   *
   * Возвращает высоту окна.
   * @returns viewport inner height / внутренняя высота окна браузера
   */
  getInnerHeight(): number {
    return this.innerHeight
  }

  /**
   * Returns the width of the control element.
   *
   * Возвращает ширину элемента управления.
   * @returns control width / ширина элемента управления
   */
  getControlWidth(): number {
    return this.controlWidth
  }

  /**
   * Returns the height of the control element.
   *
   * Возвращает высоту элемента управления.
   * @returns control height / высота элемента управления
   */
  getControlHeight(): number {
    return this.controlHeight
  }

  /**
   * Returns the margins of the element.
   *
   * Возвращает отступы у элемента.
   * @returns padding value in pixels / значение отступа в пикселях
   */
  getPadding(): number {
    return this.padding
  }

  /**
   * Returns the values of the element's position.
   *
   * Возвращает значения положения элемента.
   * @returns position location string / строка положения элемента
   */
  getLocation(): string {
    return this.location
  }

  /**
   * Returns the maximum height of the body.
   *
   * Возвращает максимальную высоту у body.
   * @returns maximum height in pixels / максимальная высота в пикселях
   */
  getMaxHeight(): number {
    return (isDomRuntime() ? window.innerHeight : 0) - (this.padding * 2)
  }

  /**
   * Data updates.
   *
   * Обновления данных.
   * @returns true if coordinates changed / true, если координаты изменились
   */
  update(): boolean {
    if (!isDomRuntime()) {
      return false
    }

    const element = this.element().getMain()
    const rect = this.element().getControlRect()

    if (
      element
      && rect
      && (
        this.top !== rect.top
        || this.right !== rect.right
        || this.bottom !== rect.bottom
        || this.left !== rect.left
        || this.width !== element.offsetWidth
        || this.height !== element.offsetHeight
        || this.innerWidth !== window.innerWidth
        || this.innerHeight !== window.innerHeight
        || this.bodyHeight !== this.getBodyHeight()
      )
    ) {
      this.top = rect.top
      this.right = rect.right
      this.bottom = rect.bottom
      this.left = rect.left
      this.width = element.offsetWidth
      this.height = element.offsetHeight
      this.innerWidth = window.innerWidth
      this.innerHeight = window.innerHeight
      this.controlWidth = rect.width
      this.controlHeight = rect.height
      this.padding = this.initPadding()
      this.location = this.initLocation(rect.top + (rect.height / 2))

      return true
    }

    return false
  }

  /**
   * Recalculates only the vertical location when the body height changes.
   *
   * Пересчитывает только вертикальное положение при изменении высоты тела окна.
   * @returns true if location was recalculated / true, если положение пересчитано
   */
  updateLocation(): boolean {
    if (
      !this.location
      || this.bodyHeight === this.getBodyHeight()
    ) {
      return false
    }

    this.location = this.initLocation(this.top + (this.controlHeight / 2))

    return true
  }

  /**
   * Resets all data to initial values.
   *
   * Сбрасывает все данные к начальным значениям.
   * @returns this instance / текущий экземпляр
   */
  reset(): this {
    this.top = 0
    this.right = 0
    this.bottom = 0
    this.left = 0
    this.width = 0
    this.height = 0
    this.bodyHeight = 0
    this.innerWidth = 0
    this.innerHeight = 0
    this.controlWidth = 0
    this.controlHeight = 0
    this.padding = 0
    this.location = ''

    return this
  }

  /**
   * Returns the current height of the window body.
   *
   * Возвращает текущую высоту тела окна.
   * @returns body height in pixels / высота тела в пикселях
   */
  protected getBodyHeight(): number {
    return this.element().getBody()?.offsetHeight ?? 0
  }

  /**
   * Initializes padding value from computed styles.
   *
   * Инициализирует значение отступов из вычисленных стилей.
   * @returns padding value in pixels / значение отступа в пикселях
   */
  protected initPadding(): number {
    const element = this.element().getMain()
    let padding = 0

    if (element) {
      const style = getComputedStyle(element)
      const paddingTop = parseFloat(style.paddingTop)
      const paddingBottom = parseFloat(style.paddingBottom)

      padding = (paddingTop + paddingBottom) / 2
    }

    return padding > 0 ? padding : 16
  }

  /**
   * Calculates control position values.
   *
   * Вычисляет значения положения контроля.
   * @param top position of an element / положение элемента
   * @returns CSS pixel value for location / CSS-значение положения в пикселях
   */
  protected initLocation(
    top: number
  ): string {
    const height = this.getBodyHeight()
    this.bodyHeight = height

    const half = height / 2
    const max = Math.max(0, this.innerHeight - (this.padding * 2) - height)
    const position = top - half - this.padding

    if (
      position < this.padding
    ) {
      return '0px'
    }

    if (top + half >= this.innerHeight - this.padding) {
      return `${max}px`
    }

    return `${position}px`
  }
}
