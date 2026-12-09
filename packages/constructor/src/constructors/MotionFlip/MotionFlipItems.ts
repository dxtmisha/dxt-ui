// ai-none

import type { MotionFlipElement } from './MotionFlipElement'
import { MotionFlipItem } from './MotionFlipItem'

/**
 * Class for managing the collection of FLIP item elements.
 * Tracks existing items in a Map for O(1) lookup, skips detached and stationary items, and animates newly inserted child elements.
 *
 * Класс для управления коллекцией элементов FLIP.
 * Хранит существующие элементы в Map для поиска за O(1), пропускает удалённые и неподвижные элементы и анимирует вновь добавленные дочерние элементы.
 */
export class MotionFlipItems {
  /** Newly added child elements currently animating opacity enter transition / Вновь добавленные дочерние элементы с активной анимацией появления */
  protected enterElements: Set<HTMLElement> = new Set()

  /** Map of tracked FLIP item instances keyed by their HTML element / Карта отслеживаемых экземпляров FLIP по их HTML-элементу */
  protected items: Map<HTMLElement, MotionFlipItem> = new Map()

  /**
   * Constructor
   *
   * Конструктор
   * @param elementManager main element manager getter / геттер главного менеджера элемента
   */
  constructor(
    protected readonly elementManager: () => MotionFlipElement
  ) { }

  /**
   * Updates positions and sizes for attached child items and marks newly inserted children for enter animation.
   *
   * Обновляет положения и размеры прикреплённых дочерних элементов и помечает вновь добавленные элементы для анимации появления.
   * @returns true if at least one item changed geometry or entered / true, если хотя бы один элемент изменил геометрию или появился
   */
  update(): boolean {
    const manager = this.elementManager()
    const element = manager.getElement()

    if (!element) {
      return false
    }

    const attachedItems: MotionFlipItem[] = []
    const enteringElements: HTMLElement[] = []

    this.items.forEach((item, childElement) => {
      if (item.isAttached(element)) {
        attachedItems.push(item)
      } else {
        item.reset()
        this.items.delete(childElement)
      }
    })

    const children = element.children
    const childrenLength = children.length

    for (let index = 0; index < childrenLength; index++) {
      const childElement = children[index] as HTMLElement

      if (!this.items.has(childElement)) {
        enteringElements.push(childElement)
      }
    }

    let hasChanges = false

    if (attachedItems.length > 0) {
      const origin = manager.getOrigin()
      const rectangles = attachedItems.map(item => item.getRelativeRectangle(origin))

      attachedItems.forEach((item, index) => {
        item.update(rectangles[index])

        if (item.isActive()) {
          hasChanges = true
        }
      })
    }

    if (enteringElements.length > 0) {
      const enterClassName = manager.getClassEnter()

      enteringElements.forEach((childElement) => {
        childElement.classList.add(enterClassName)
        this.enterElements.add(childElement)
      })

      hasChanges = true
    }

    return hasChanges
  }

  /**
   * Resets all active FLIP item elements and entering elements.
   *
   * Сбрасывает все активные FLIP-элементы и появляющиеся элементы.
   */
  reset(): void {
    this.items.forEach(item => item.reset())

    if (this.enterElements.size > 0) {
      const enterClassName = this.elementManager().getClassEnter()

      this.enterElements.forEach((childElement) => {
        childElement.classList.remove(enterClassName)
      })

      this.enterElements.clear()
    }
  }

  /**
   * Resets a matching FLIP item or entering element when its CSS transition completes.
   *
   * Сбрасывает соответствующий FLIP-элемент или появляющийся элемент при завершении его CSS-перехода.
   * @param event transition event / событие перехода
   * @returns true if a tracked item or entering element transition matched and finished / true, если переход отслеживаемого или нового элемента совпал и завершился
   */
  resetItem(event: TransitionEvent): boolean {
    const propertyName = event.propertyName
    const target = event.target

    if (
      propertyName === 'transform'
      || propertyName === 'width'
      || propertyName === 'height'
    ) {
      if (target && 'parentElement' in target) {
        const item = this.find(target.parentElement as EventTarget | null)

        if (item?.isActive()) {
          item.reset()
          return true
        }
      }

      return false
    }

    if (
      propertyName === 'opacity'
      && target instanceof HTMLElement
      && this.enterElements.has(target)
    ) {
      target.classList.remove(this.elementManager().getClassEnter())
      this.enterElements.delete(target)
      return true
    }

    return false
  }

  /**
   * Resets active animation styles and releases all tracked DOM element references.
   *
   * Сбрасывает активные стили анимации и освобождает все отслеживаемые ссылки на DOM-элементы.
   */
  clear(): void {
    this.reset()
    this.items.clear()
  }

  /**
   * Initializes and creates all child item elements with their original sizes.
   *
   * Инициализирует и создаёт все дочерние элементы с их исходными размерами.
   */
  init(): void {
    this.clear()

    const manager = this.elementManager()
    const element = manager.getElement()

    if (element) {
      const children = element.children
      const childrenLength = children.length

      if (childrenLength > 0) {
        const origin = manager.getOrigin()

        for (let index = 0; index < childrenLength; index++) {
          const childElement = children[index] as HTMLElement

          this.items.set(
            childElement,
            new MotionFlipItem(childElement, this.elementManager).initOriginalSize(origin)
          )
        }
      }
    }
  }

  /**
   * Initializes and caches original sizes for all attached child item elements while pruning detached ones.
   *
   * Инициализирует и кэширует исходные размеры для всех прикреплённых дочерних элементов, удаляя отсоединённые.
   */
  initOriginalSize(): void {
    if (this.items.size === 0) {
      return
    }

    const manager = this.elementManager()
    const element = manager.getElement()

    if (!element) {
      return
    }

    const origin = manager.getOrigin()

    this.items.forEach((item, childElement) => {
      if (item.isAttached(element)) {
        item.initOriginalSize(origin)
      } else {
        this.items.delete(childElement)
      }
    })
  }

  /**
   * Finds a MotionFlipItem instance by target HTML element in O(1) time.
   *
   * Находит экземпляр MotionFlipItem по целевому HTML-элементу за время O(1).
   * @param element target element / целевой элемент
   * @returns item instance or undefined / экземпляр элемента или undefined
   */
  protected find(element?: EventTarget | null): MotionFlipItem | undefined {
    if (element instanceof HTMLElement) {
      return this.items.get(element)
    }

    return undefined
  }
}
