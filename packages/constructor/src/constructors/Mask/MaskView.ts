// ai-none

import { computed } from 'vue'
import type { DesignName } from '@dxtmisha/functional'

import type { MaskDate } from './MaskDate'
import type { MaskFormat } from './MaskFormat'
import type { MaskItem } from './MaskItem'
import type { MaskRubber } from './MaskRubber'
import type { MaskSpecial } from './MaskSpecial'
import type { MaskType } from './MaskType'
import type { MaskValidation } from './MaskValidation'
import type { MaskValueBasic } from './MaskValueBasic'

import { MASK_CHAR_DELETE, type MaskViewList, MASK_VIEW_DEFAULT } from './basicTypes'
import type { MaskProps } from './props'

/**
 * Class for working with data to output to the screen.
 *
 * Класс для работы с данными для вывода на экран.
 */
export class MaskView {
  /** Class name prefix for item / Класс для элемента */
  protected readonly classNameItem: string

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param naming component naming helper / помощник именования компонента
   * @param date object for working with date types / объект для работы с типом даты
   * @param format object for managing numeric mask types / объект для управления числовыми типами масок
   * @param mask object for managing masks / объект управления маской
   * @param rubber object for working with rubber types / объект для работы с резиновыми типами
   * @param special object for working with special characters / объект для работы со специальными символами
   * @param type object for working with the mask type / объект для работы с типом маски
   * @param validation object for working with validation / объект для работы с валидацией
   * @param valueBasic object for working with base values / объект для работы с базовыми значениями
   */
  constructor(
    protected readonly props: Readonly<MaskProps>,
    naming: DesignName,
    protected readonly date: () => MaskDate,
    protected readonly format: () => MaskFormat,
    protected readonly mask: () => MaskItem,
    protected readonly rubber: () => MaskRubber,
    protected readonly special: () => MaskSpecial,
    protected readonly type: () => MaskType,
    protected readonly validation: () => MaskValidation,
    protected readonly valueBasic: () => MaskValueBasic
  ) {
    this.classNameItem = naming.getSubClass('character', 'item')
  }

  /** View items list / Список данных для отображения */
  readonly item = computed<MaskViewList>(() => {
    const data: MaskViewList = []
    const valueBasic = this.valueBasic().chars.value

    this.mask().item.value.forEach((char, index) => {
      const value = valueBasic[index]

      data.push({
        className: `${this.classNameItem} ${this.classNameItem}--${this.getStatus(char, value)}`,
        value: this.getValue(char, value)
      })
    })

    return data
  })

  /** Input value with special view characters / Значение ввода со спецсимволами отображения */
  readonly input = computed<string>(() => {
    const valueBasic = this.valueBasic().item.value

    if (!valueBasic.includes(MASK_CHAR_DELETE)) {
      return valueBasic
    }

    const list = this.mask().item.value
    const chars = this.valueBasic().chars.value
    const length = chars.length
    let value = ''

    for (let index = 0; index < length; index++) {
      const char = chars[index]

      value += char === MASK_CHAR_DELETE
        ? this.getSpecialToView(list[index] ?? '')
        : char
    }

    return value
  })

  /**
   * Checks if the value is filled in.
   *
   * Проверяет, заполнено ли значение.
   * @param value checked value / проверяемое значение
   * @returns true if value is non-empty and not deleted / true, если значение непустое и не удалено
   */
  protected isValue(value?: string): value is string {
    return Boolean(value && value !== MASK_CHAR_DELETE)
  }

  /**
   * Returns display version of special mask symbol (placeholder).
   *
   * Возвращает отображаемую версию специального символа маски (плейсхолдер).
   * @param char mask symbol / символ маски
   * @returns placeholder character for display / отображаемый символ-плейсхолдер
   */
  protected getSpecialToView(char: string): string {
    if (this.special().isSpecial(char)) {
      const view = this.getViewChar(char)
        ?? this.special().getView(char)
        ?? this.props.view

      return view ? view : MASK_VIEW_DEFAULT
    }

    return char
  }

  /**
   * Returns the status by mask symbol and its position.
   *
   * Возвращает статус по символу маски и месту его расположения.
   * @param char mask symbol / символ маски
   * @param value entered value for this position / введённое значение для позиции
   * @returns BEM status modifier / модификатор статуса BEM
   */
  protected getStatus(char: string, value?: string): string {
    if (this.isValue(value)) {
      if (!this.special().isSpecial(char)) {
        return 'standard'
      }

      if (this.validation().isError(char)) {
        return 'error'
      }

      return 'special'
    }

    if (this.rubber().isTransition(char)) {
      return 'transition'
    }

    return 'placeholder'
  }

  /**
   * Returns symbol for rendering: real value or placeholder.
   *
   * Возвращает символ для отображения: реальное значение или плейсхолдер.
   * @param char mask symbol / символ маски
   * @param value entered value for position / введённое значение позиции
   * @returns rendered character / отображаемый символ
   */
  protected getValue(char: string, value?: string): string {
    return this.isValue(value) ? value : this.getSpecialToView(char)
  }

  /**
   * Returns special character for view by its group name.
   *
   * Возвращает специальный символ для отображения по имени группы.
   * @param groupName group name / имя группы
   * @returns type-specific view symbol or undefined / символ отображения для типа маски или undefined
   */
  protected getViewChar(groupName: string): string | undefined {
    if (this.type().isDate()) {
      return this.date().getView(groupName)
    }

    if (this.type().isCurrencyOrNumber()) {
      return this.format().view
    }

    return undefined
  }
}
