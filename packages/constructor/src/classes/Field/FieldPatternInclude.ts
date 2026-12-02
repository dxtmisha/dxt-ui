import { hasKey } from '@dxtmisha/functional'

import type { FieldAllProps, FieldType } from '../../types/fieldTypes'

/** Default validation regex patterns by field type / Регулярные выражения валидации по умолчанию для типов полей */
const PATTERNS: Readonly<Partial<Record<FieldType, string>>> = {
  email: '[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}',
  password: '[^\\x00-\\x1F\\x7F]+'
}

/**
 * Class for working with checks by regular expressions.
 *
 * Класс для работы с проверкой по регулярным выражениям.
 */
export class FieldPatternInclude {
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
   * Returns regular expressions.
   *
   * Возвращает регулярные выражения.
   * @returns pattern string or undefined / строка паттерна или undefined
   */
  get item(): string | undefined {
    if (this.props.pattern) {
      return this.props.pattern
    }

    if (
      this.props.type
      && hasKey(PATTERNS, this.props.type)
    ) {
      return PATTERNS[this.props.type]
    }

    return undefined
  }
}
