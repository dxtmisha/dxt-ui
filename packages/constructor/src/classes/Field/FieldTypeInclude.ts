import type { FieldVisibilityInclude } from './FieldVisibilityInclude'

import type { FieldAllProps, FieldType } from '../../types/fieldTypes'

/**
 * Class for resolving the effective input type of a field component.
 * It reads `props.type`, reveals `password` fields as `text` when password visibility is active,
 * and falls back to `text` for `checkbox`, `radio`, or empty/unset types.
 *
 * Класс для вычисления фактического типа ввода компонента поля.
 * Считывает `props.type`, переключает тип `password` на `text` при активной видимости пароля
 * и возвращает `text` по умолчанию для `checkbox`, `radio`, а также пустых или не заданных типов.
 */
export class FieldTypeInclude {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param visibility function returning object for working with password visibility / функция, возвращающая объект для работы с видимостью пароля
   */
  constructor(
    protected readonly props: Readonly<FieldAllProps>,
    protected readonly visibility?: () => FieldVisibilityInclude | undefined
  ) {
  }

  /**
   * Returns the resolved input type.
   *
   * Возвращает вычисленный тип ввода.
   * @returns type value / значение типа
   */
  get item(): FieldType {
    const type = this.props.type

    if (
      (
        type === 'password'
        && this.visibility?.()?.item.value
      )
      || type === 'checkbox'
      || type === 'radio'
    ) {
      return 'text'
    }

    return type || 'text'
  }
}
