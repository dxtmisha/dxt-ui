// ai-none

import type {
  MotionFlipElementOrigin,
  MotionFlipElementSizeRect,
  MotionFlipStyleProperties
} from './basicTypes'
import type { MotionFlipElement } from './MotionFlipElement'

/**
 * Minimum pixel delta required to animate a FLIP item rather than leaving it stationary.
 *
 * Минимальная дельта в пикселях, необходимая для анимации FLIP-элемента вместо оставления его неподвижным.
 */
const MOTION_FLIP_DELTA_THRESHOLD = 0.5

/**
 * Class for managing individual FLIP item elements.
 * Calculates container-relative bounding rectangles and manages system CSS properties only for items whose geometry actually changed.
 *
 * Класс для управления отдельными элементами FLIP.
 * Вычисляет прямоугольники относительно контейнера и управляет системными CSS-свойствами только для элементов с реально изменившейся геометрией.
 */
export class MotionFlipItem {
  /** Flag indicating whether FLIP styles and sub-class are currently applied to the element / Флаг применения FLIP-стилей и подкласса к элементу */
  protected isUpdated = false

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
   * Checks whether FLIP styles and sub-class are currently applied to this item.
   *
   * Проверяет, применены ли сейчас FLIP-стили и подкласс к этому элементу.
   * @returns true if FLIP animation styles are active on the element / true, если FLIP-стили активны на элементе
   */
  isActive(): boolean {
    return this.isUpdated
  }

  /**
   * Checks whether the wrapped element is still a direct child of the given container.
   *
   * Проверяет, является ли оборачиваемый элемент прямым потомком указанного контейнера.
   * @param container container HTML element / HTML-элемент контейнера
   * @returns true if element is attached to container / true, если элемент прикреплён к контейнеру
   */
  isAttached(container?: HTMLElement): boolean {
    return Boolean(container && this.element.parentElement === container)
  }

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
   * Updates CSS position and size variables for the item element when its position or dimensions changed beyond the subpixel threshold.
   *
   * Обновляет CSS-переменные положения и размера элемента, если его позиция или размеры изменились сверх субпиксельного порога.
   * @param currentRectangle pre-calculated current rectangle / предварительно вычисленный текущий прямоугольник
   * @returns current instance / текущий экземпляр
   */
  update(currentRectangle?: MotionFlipElementSizeRect): this {
    if (this.original) {
      const rectangle = currentRectangle ?? this.getRelativeRectangle()
      const deltaTop = this.original.top - rectangle.top
      const deltaLeft = this.original.left - rectangle.left
      const deltaWidth = this.original.width - rectangle.width
      const deltaHeight = this.original.height - rectangle.height
      const hasLayoutSize = (
        this.original.width > 0
        || this.original.height > 0
        || rectangle.width > 0
        || rectangle.height > 0
      )

      if (
        hasLayoutSize
        && Math.abs(deltaTop) < MOTION_FLIP_DELTA_THRESHOLD
        && Math.abs(deltaLeft) < MOTION_FLIP_DELTA_THRESHOLD
        && Math.abs(deltaWidth) < MOTION_FLIP_DELTA_THRESHOLD
        && Math.abs(deltaHeight) < MOTION_FLIP_DELTA_THRESHOLD
      ) {
        if (this.isUpdated) {
          this.reset()
        }

        return this
      }

      const manager = this.elementManager()
      const properties = manager.getStyleProperties()
      const style = this.element.style

      style.setProperty(properties.top, `${deltaTop}px`)
      style.setProperty(properties.left, `${deltaLeft}px`)
      style.setProperty(properties.width, `${rectangle.width}px`)
      style.setProperty(properties.widthTo, `${this.original.width}px`)
      style.setProperty(properties.height, `${rectangle.height}px`)
      style.setProperty(properties.heightTo, `${this.original.height}px`)

      this.element.classList.add(manager.getClassItem())
      this.isUpdated = true
    }

    return this
  }

  /**
   * Removes item sub-class and resets system CSS properties on the element when active.
   *
   * Удаляет подкласс элемента и сбрасывает системные CSS-свойства с элемента, если они были применены.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    if (!this.isUpdated) {
      return this
    }

    const manager = this.elementManager()

    this.isUpdated = false
    this.resetStyle(manager.getStyleProperties())
    this.element.classList.remove(manager.getClassItem())

    return this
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
   * Resets system CSS properties on the item element.
   *
   * Сбрасывает системные CSS-свойства с элемента.
   * @param properties cached CSS custom property names / кэшированные имена CSS-переменных
   */
  protected resetStyle(properties: MotionFlipStyleProperties): void {
    const style = this.element.style

    style.removeProperty(properties.top)
    style.removeProperty(properties.left)
    style.removeProperty(properties.width)
    style.removeProperty(properties.widthTo)
    style.removeProperty(properties.height)
    style.removeProperty(properties.heightTo)
  }
}
