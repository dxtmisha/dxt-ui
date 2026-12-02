import { anyToString, isObjectNotArray } from '@dxtmisha/functional'

import type { TextInclude } from '../TextInclude'

import type { FieldElementInclude } from './FieldElementInclude'
import type { FieldValueInclude } from './FieldValueInclude'

import {
  FIELD_GROUP_DEFAULT,
  type FieldAllProps,
  type FieldMatch,
  type FieldMatchItem,
  type FieldValidationItem
} from '../../types/fieldTypes'

/**
 * Class for checking input value matching with another element.
 *
 * Класс для проверки совпадения вводимого значения с другим элементом.
 */
export class FieldMatchInclude {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param element function returning object for working with input element / функция, возвращающая объект для работы с элементом ввода
   * @param value function returning object for working with value / функция, возвращающая объект для работы со значениями
   * @param text function returning object for working with texts / функция, возвращающая объект для работы с текстами
   */
  constructor(
    protected readonly props: Readonly<FieldAllProps>,
    protected readonly element: () => FieldElementInclude,
    protected readonly value: () => FieldValueInclude,
    protected readonly text?: () => TextInclude | undefined
  ) {
  }

  /**
   * Checks whether matching verification is enabled.
   *
   * Проверяет, включена ли проверка совпадения.
   * @returns true if matching is enabled / true, если проверка включена
   */
  is(): boolean {
    return Boolean(this.getSelectors())
  }

  /**
   * Returns selector used to find external element.
   *
   * Возвращает селектор для поиска внешнего элемента.
   * @returns selector or undefined / селектор или undefined
   */
  getSelectors(): string | HTMLInputElement | undefined {
    const match = this.props.match

    if (match) {
      if (this.isMatchItem(match)) {
        return match.name || undefined
      }

      return match
    }

    return undefined
  }

  /**
   * Returns validation error text.
   *
   * Возвращает текст ошибки валидации.
   * @returns validation message / текст ошибки
   */
  getValidationMessage(): string {
    if (this.is()) {
      if (
        this.isMatchItem(this.props.match)
        && this.props.match.validationMessage
      ) {
        return this.props.match.validationMessage
      }

      return this.text?.()?.entriesMatch ?? ''
    }

    return ''
  }

  /**
   * Checks value against external element.
   *
   * Проверяет совпадение значения с внешним элементом.
   * @returns validation item data or undefined / данные элемента валидации или undefined
   */
  check(): FieldValidationItem | undefined {
    const selectors = this.getSelectors()

    if (selectors) {
      const element = this.element()
      const input = element.findByName(selectors)
      const value = this.value()

      if (
        input
        && anyToString(input.value) !== value.string
      ) {
        return {
          group: FIELD_GROUP_DEFAULT,
          status: false,
          input: element.get(),
          validationMessage: this.getValidationMessage(),
          value: value.item.value
        }
      }
    }

    return undefined
  }

  /**
   * Checks whether the match configuration is a plain FieldMatchItem object rather than a DOM Element.
   *
   * Проверяет, является ли конфигурация match объектом FieldMatchItem, а не DOM-элементом.
   * @param match match configuration value / значение конфигурации match
   * @returns true if match is FieldMatchItem / true, если match является FieldMatchItem
   */
  protected isMatchItem(match?: FieldMatch): match is FieldMatchItem {
    return isObjectNotArray(match)
      && (typeof Element === 'undefined' || !(match instanceof Element))
  }
}
