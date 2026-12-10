// ai-none

import { isFilled } from '@dxtmisha/functional'

import type { FieldMessageProps } from './props'
import type { FieldMessageSlots } from './types'

/**
 * Class for managing message strings (helper, warning, and validation text).
 *
 * Класс для работы со строками сообщений (вспомогательным текстом, предупреждением и текстом валидации).
 */
export class FieldMessageMessage {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param slots object for working with slots / объект для работы со слотами
   */
  constructor(
    protected readonly props: Readonly<FieldMessageProps>,
    protected readonly slots?: FieldMessageSlots
  ) {
  }

  /**
   * Returns text of the active message.
   *
   * Возвращает текст активного сообщения.
   * @returns message text / текст сообщения
   */
  get item(): string | undefined {
    if (isFilled(this.props.validationMessage, true)) {
      return this.props.validationMessage
    }

    if (isFilled(this.props.warningMessage, true)) {
      return this.props.warningMessage
    }

    if (isFilled(this.props.helperMessage, true)) {
      return this.props.helperMessage
    }

    return undefined
  }

  /**
   * Checks if there is any message text or active slot.
   *
   * Проверяет, есть ли текст сообщения или активный слот.
   * @returns boolean value / логическое значение
   */
  is(): boolean {
    return this.isHelper() || this.isWarning() || this.isValidation()
  }

  /**
   * Checks if there is a helper message or active helper slot.
   *
   * Проверяет, есть ли вспомогательное сообщение или активный слот helper.
   * @returns boolean value / логическое значение
   */
  isHelper(): boolean {
    return Boolean(
      isFilled(this.props.helperMessage, true)
      || this.slots?.helper
    )
  }

  /**
   * Checks if there is a warning message or active warning slot.
   *
   * Проверяет, есть ли предупреждающее сообщение или активный слот warning.
   * @returns boolean value / логическое значение
   */
  isWarning(): boolean {
    return Boolean(
      isFilled(this.props.warningMessage, true)
      || this.slots?.warning
    )
  }

  /**
   * Checks if there is an error validation message or active validation slot.
   *
   * Проверяет, есть ли сообщение об ошибке валидации или активный слот валидации.
   * @returns boolean value / логическое значение
   */
  isValidation(): boolean {
    return Boolean(
      isFilled(this.props.validationMessage, true)
      || this.slots?.validation
    )
  }
}
