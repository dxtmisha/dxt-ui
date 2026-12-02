import { hasKey } from '@dxtmisha/functional'

import type { FieldAllProps, FieldType } from '../../types/fieldTypes'

/** Default virtual keyboard (`inputMode`) hints by field type / Подсказки виртуальной клавиатуры (`inputMode`) по умолчанию по типам полей */
const INPUT_MODES: Readonly<Partial<Record<FieldType, string>>> = {
  'search': 'search',
  'number': 'numeric',
  'datetime': 'numeric',
  'date': 'numeric',
  'year-month': 'numeric',
  'time': 'numeric',
  'hour-minute': 'numeric',
  'number-format': 'decimal',
  'currency': 'decimal',
  'tel': 'tel',
  'url': 'url',
  'email': 'email'
}

/** Default `autocomplete` hints by field type / Подсказки `autocomplete` по умолчанию по типам полей */
const AUTOCOMPLETE_MODES: Readonly<Partial<Record<FieldType, string>>> = {
  'search': 'off',
  'number-format': 'off',
  'currency': 'off',
  'datetime': 'off',
  'date': 'off',
  'year-month': 'off',
  'time': 'off',
  'hour-minute': 'off',
  'email': 'email',
  'password': 'new-password',
  'tel': 'tel',
  'url': 'url'
}

/**
 * Class for resolving the virtual keyboard (`inputMode`) and browser `autocomplete` hints based on field type and props.
 *
 * Класс для определения типа отображаемой виртуальной клавиатуры (`inputMode`) и режима автозаполнения (`autocomplete`) на основе типа и свойств поля.
 */
export class FieldInputModeInclude {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   */
  constructor(
    protected readonly props: Readonly<FieldAllProps>
  ) {
  }

  /**
   * Returns the keyboard name.
   *
   * Возвращает название клавиатуры.
   * @returns keyboard name or undefined / название клавиатуры или undefined
   */
  get item(): string | undefined {
    if (this.props.inputMode) {
      return this.props.inputMode
    }

    if (
      this.props.type
      && hasKey(INPUT_MODES, this.props.type)
    ) {
      return INPUT_MODES[this.props.type]
    }

    return undefined
  }

  /**
   * Returns the autocomplete mode.
   *
   * Возвращает режим автозаполнения.
   * @returns autocomplete mode or undefined / режим автозаполнения или undefined
   */
  get autocomplete(): string | undefined {
    if (this.props.autocomplete) {
      return this.props.autocomplete
    }

    if (
      this.props.type
      && hasKey(AUTOCOMPLETE_MODES, this.props.type)
    ) {
      return AUTOCOMPLETE_MODES[this.props.type]
    }

    return undefined
  }
}
