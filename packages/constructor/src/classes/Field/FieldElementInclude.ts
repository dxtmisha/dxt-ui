import { type Ref, unref } from 'vue'
import { isDomRuntime, isFunction, isObject, isString } from '@dxtmisha/functional'

import type { FieldAllProps, FieldElementInput } from '../../types/fieldTypes'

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
    const element = this.element.value

    if (isObject(element)) {
      if ('input' in element) {
        return (unref(element.input) as HTMLInputElement | null | undefined) ?? undefined
      }

      if ('elementHtml' in element) {
        return (unref(element.elementHtml) as HTMLInputElement | null | undefined) ?? undefined
      }

      return element as unknown as HTMLInputElement
    }

    return undefined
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
