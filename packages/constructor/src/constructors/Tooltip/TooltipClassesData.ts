// ai-none

import { getElementId, type DesignName, isDomRuntime } from '@dxtmisha/functional'

/**
 * Class for working with class names.
 *
 * Класс для работы с названиями классов.
 */
export class TooltipClassesData {
  /** Identification of the current tooltip / Идентификация текущего тултипа */
  protected readonly id = `tooltip--${getElementId()}`
  /** Identification of the current item / Идентификация текущего элемента */
  protected readonly idItem = `tooltip--${getElementId()}-item`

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
    return `.${this.getClassControl()}.${this.id}`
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
}
