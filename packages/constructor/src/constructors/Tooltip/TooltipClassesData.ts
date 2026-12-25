// ai-none

import { getElementId, type DesignName, isDomRuntime, isFunction } from '@dxtmisha/functional'

/** CSS selector of elements that can receive the focus / CSS-селектор элементов, способных получить фокус */
const SELECTOR_FOCUSABLE = 'a[href],'
  + 'button:not(:disabled),'
  + 'input:not(:disabled):not([type="hidden"]),'
  + 'select:not(:disabled),'
  + 'textarea:not(:disabled),'
  + 'summary,'
  + '[contenteditable]:not([contenteditable="false"]),'
  + '[tabindex]:not([tabindex="-1"])'

/**
 * Class for working with class names.
 *
 * Класс для работы с названиями классов.
 */
export class TooltipClassesData {
  /** Identification of the current tooltip / Идентификация текущего тултипа */
  protected readonly id = `tooltip--${getElementId()}`
  /** Identification of the current item / Идентификация текущего элемента */
  protected readonly idItem = `${this.id}-item`

  /**
   * Constructor.
   *
   * Конструктор.
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly naming: DesignName
  ) {
  }

  /**
   * Returns a class for control.
   *
   * Возвращает класс для контроля.
   * @returns control class / класс контроля
   */
  getClassControl(): string {
    return this.naming.getSubClass('control')
  }

  /**
   * Returns a full class string for control.
   *
   * Возвращает полную строку классов для контроля.
   * @returns full control class / полный класс контроля
   */
  getControl(): string {
    return `${this.getClassControl()} ${this.getId()}`
  }

  /**
   * Returns the identifier of the current tooltip.
   *
   * Возвращает идентификатор текущего тултипа.
   * @returns identifier of the tooltip / идентификатор тултипа
   */
  getId(): string {
    return this.id
  }

  /**
   * Returns the identifier of the current item.
   *
   * Возвращает идентификатор текущего элемента.
   * @returns identifier of the item / идентификатор элемента
   */
  getIdItem(): string {
    return this.idItem
  }

  /**
   * Returns the class selector for control.
   *
   * Возвращает селектор класса для управления.
   * @returns selector of the control / селектор управления
   */
  getSelectorControl(): string {
    return `.${this.getClassControl()}.${this.getId()}`
  }

  /**
   * Finds the control element.
   *
   * Находит элемент управления.
   * @returns html element or undefined / html-элемент или undefined
   */
  findControl(): HTMLElement | undefined {
    if (isDomRuntime()) {
      return document.querySelector<HTMLElement>(this.getSelectorControl()) ?? undefined
    }

    return undefined
  }

  /**
   * Finds the control element among its descendants.
   *
   * Находит элемент управления среди его потомков.
   * @param target selected element / выбранный элемент
   * @returns html element or undefined / html-элемент или undefined
   */
  findControlByTarget(target?: EventTarget | null): HTMLElement | undefined {
    if (isDomRuntime() && target instanceof Element) {
      return target.closest<HTMLElement>(this.getSelectorControl()) ?? undefined
    }

    return undefined
  }

  /**
   * Finds the element of the control that can receive the focus.
   *
   * Находит элемент управления, способный получить фокус.
   * @param last whether to take the last one in the Tab order / брать ли последний в порядке обхода Tab
   * @returns html element or undefined / html-элемент или undefined
   */
  findFocusableControl(last?: boolean): HTMLElement | undefined {
    const control = this.findControl()

    if (!control) {
      return undefined
    }

    const elements = Array.from(control.querySelectorAll<HTMLElement>(SELECTOR_FOCUSABLE))
      .filter(element => this.isReachable(element))

    if (control.matches(SELECTOR_FOCUSABLE)) {
      elements.unshift(control)
    }

    return last ? elements.pop() : elements.shift()
  }

  /**
   * Checks whether the Tab key can reach the element inside the control.
   * Opacity is not checked: fields keep a transparent input for the focus.
   *
   * Проверяет, можно ли клавишей Tab попасть на элемент внутри элемента управления.
   * Прозрачность не проверяется: поля держат для фокуса прозрачный input.
   * @param element element to check / проверяемый элемент
   * @returns true if the element is reachable / true, если элемент достижим
   */
  protected isReachable(element: HTMLElement): boolean {
    return element.tabIndex >= 0
      && !element.closest('[inert]')
      && (
        !isFunction(element.checkVisibility)
        || element.checkVisibility({ checkVisibilityCSS: true })
      )
  }
}
