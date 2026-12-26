import { type Ref, unref } from 'vue'
import { isDomRuntime, isFunction, isObject, isString } from '@dxtmisha/functional'

import type { FieldAllProps, FieldBasicExpose, FieldElementInput } from '../../types/fieldTypes'

/** Default CSS selector matching focusable controls inside wrapper elements / CSS-селектор по умолчанию для поиска фокусируемых элементов управления внутри обёрток */
const DEFAULT_FOCUS_SELECTOR = 'input:not([type="hidden"]), textarea, select, button, [role="slider"], [tabindex]:not([tabindex="-1"])'

/** CSS selector matching directly focusable interactive controls / CSS-селектор непосредственно фокусируемых интерактивных элементов */
const DIRECT_FOCUS_SELECTOR = 'input:not([type="hidden"]), textarea, select, button, [role="slider"], [role="button"], [tabindex]:not([tabindex="-1"])'

/**
 * Class for resolving and interacting with the underlying input DOM element of a field component.
 * Unwraps component exposes (`input` or `elementHtml` refs/nodes) and direct DOM elements,
 * delegates `clear()` calls to wrapped inputs, and performs SSR-safe form/document lookup by name or selector.
 *
 * Класс для получения и взаимодействия с базовым DOM-элементом ввода компонента поля.
 * Извлекает элемент из обёрток компонентов (`input` или `elementHtml` как ref/узел) и прямых DOM-элементов,
 * делегирует вызов `clear()` обёрнутым элементам и выполняет SSR-безопасный поиск по имени в форме или по селектору.
 */
export class FieldElementInclude {
  /**
   * Moves keyboard focus to the resolved DOM control or first matching descendant.
   *
   * Переводит фокус ввода на разрешённый DOM-элемент управления или первый подходящий дочерний элемент.
   * @param target element reference value or component expose / значение ref элемента или expose компонента
   * @param selector optional CSS selector for finding a descendant control / необязательный CSS-селектор для поиска дочернего элемента управления
   */
  static focusElement(
    target: FieldElementInput,
    selector?: string
  ): void {
    if (!isDomRuntime()) {
      return
    }

    const element = FieldElementInclude.resolveElement(target)

    if (!element) {
      return
    }

    const matchSelector = selector ?? DIRECT_FOCUS_SELECTOR
    const querySelector = selector ?? DEFAULT_FOCUS_SELECTOR

    if (
      isFunction(element.matches)
      && !element.matches(matchSelector)
    ) {
      if (isFunction(element.querySelector)) {
        element.querySelector<HTMLElement>(querySelector)?.focus()
      }

      return
    }

    if (isFunction(element.focus)) {
      element.focus()
    }
  }

  /**
   * Unwraps a native input element from direct nodes or component exposes (`input` or `elementHtml`).
   *
   * Извлекает нативный элемент ввода из прямых DOM-узлов или expose-объектов компонентов (`input` или `elementHtml`).
   * @param target element reference value or component expose / значение ref элемента или expose компонента
   * @returns unwrapped HTML element or undefined / извлечённый HTML-элемент или undefined
   */
  static resolveElement(target: FieldElementInput): HTMLInputElement | undefined {
    if (isObject(target)) {
      if ('input' in target) {
        return (unref(target.input) as HTMLInputElement | null | undefined) ?? undefined
      }

      if ('elementHtml' in target) {
        return (unref(target.elementHtml) as HTMLInputElement | null | undefined) ?? undefined
      }

      return target as unknown as HTMLInputElement
    }

    return undefined
  }

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param element input element / элемент ввода
   */
  constructor(
    protected readonly props: Readonly<FieldAllProps>,
    protected readonly element: Ref<FieldElementInput>
  ) {
  }

  /**
   * Returns the input element.
   *
   * Возвращает элемент ввода.
   * @returns input element or undefined / элемент ввода или undefined
   */
  get(): HTMLInputElement | undefined {
    return FieldElementInclude.resolveElement(this.element.value)
  }

  /**
   * Returns a reference to the input element.
   *
   * Возвращает ссылку на элемент ввода.
   * @returns ref to the input element / ссылка на элемент ввода
   */
  getElement(): Ref<FieldElementInput> {
    return this.element
  }

  /**
   * Clear all values to the original ones.
   *
   * Очистить все значения до оригинальных.
   * @returns current instance / текущий экземпляр
   */
  clear(): this {
    const element = this.element.value

    if (
      isObject(element)
      && 'clear' in element
      && isFunction(element.clear)
    ) {
      element.clear()
    }

    return this
  }

  /**
   * Returns element interaction methods for expose.
   *
   * Возвращает методы взаимодействия с элементом для экспонирования.
   * @param selector optional CSS selector for finding a descendant control / необязательный CSS-селектор для поиска дочернего элемента управления
   * @returns element expose object / объект экспонирования элемента
   */
  readonly expose = (selector?: string): Pick<FieldBasicExpose, 'toFocus'> => {
    return {
      toFocus: () => this.focus(selector)
    }
  }

  /**
   * Moves keyboard focus to the underlying field control element.
   *
   * Переводит фокус ввода на базовый элемент управления поля.
   * @param selector optional CSS selector for finding a descendant control / необязательный CSS-селектор для поиска дочернего элемента управления
   */
  readonly focus = (selector?: string): void => {
    FieldElementInclude.focusElement(this.element.value, selector)
  }

  /**
   * Search for an element by its name inside a group or by selector.
   *
   * Поиск элемента по его названию внутри группы или по селектору.
   * @param nameSelectors element name or selector / название элемента или селектор
   * @param isGlobal whether to search globally in the document / искать ли глобально в документе
   * @returns input element or undefined / элемент ввода или undefined
   */
  findByName(
    nameSelectors?: string | HTMLInputElement,
    isGlobal: boolean = true
  ): HTMLInputElement | undefined {
    if (
      !isDomRuntime()
      || !nameSelectors
    ) {
      return undefined
    }

    if (
      typeof Element !== 'undefined'
      && nameSelectors instanceof Element
    ) {
      return nameSelectors
    }

    if (!isString(nameSelectors)) {
      return undefined
    }

    const item = this.findByForm(nameSelectors)

    if (item) {
      return item
    }

    if (isGlobal) {
      return this.querySelector(nameSelectors)
    }

    return undefined
  }

  /**
   * Escapes special characters for safe interpolation inside a double-quoted CSS attribute selector value.
   *
   * Экранирует специальные символы для безопасной подстановки внутрь значения CSS-селектора атрибута в двойных кавычках.
   * @param value raw attribute value / исходное значение атрибута
   * @returns escaped CSS string value / экранированное строковое значение для CSS
   */
  protected escapeAttributeValue(value: string): string {
    return value
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\n/g, '\\a ')
      .replace(/\r/g, '\\d ')
      .replace(/\f/g, '\\c ')
  }

  /**
   * Searches for an input element by name within the parent form.
   *
   * Ищет элемент ввода по имени внутри родительской формы.
   * @param nameSelectors element name / имя элемента
   * @returns input element or undefined / элемент ввода или undefined
   */
  protected findByForm(nameSelectors: string): HTMLInputElement | undefined {
    const form = this.get()?.form

    if (form) {
      return this.querySelector(`[name="${this.escapeAttributeValue(nameSelectors)}"]`, form)
    }

    return undefined
  }

  /**
   * Searches for an input element by CSS selector within the given parent node.
   *
   * Ищет элемент ввода по CSS-селектору внутри указанного родительского узла.
   * @param selectors CSS selector / CSS-селектор
   * @param element parent node to search within / родительский узел для поиска
   * @returns input element or undefined / элемент ввода или undefined
   */
  protected querySelector(
    selectors: string,
    element?: ParentNode
  ): HTMLInputElement | undefined {
    if (
      !isDomRuntime()
      || !selectors
    ) {
      return undefined
    }

    try {
      return (element ?? document).querySelector<HTMLInputElement>(selectors) ?? undefined
    } catch {
      return undefined
    }
  }
}
