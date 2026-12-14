import { hasKey, isObject, isObjectNotArray, isString } from '@dxtmisha/functional'

import type { FieldAllProps } from '../../types/fieldTypes'

/**
 * Class for resolving custom validation error messages from `props.validationCode`.
 * Supports both a single global error string and a `ValidityState` key map, traversing
 * native Web IDL `ValidityState` prototype getters to match the first configured active error flag.
 *
 * Класс для разрешения пользовательских текстов ошибок валидации из `props.validationCode`.
 * Поддерживает как единую глобальную строку ошибки, так и карту ключей `ValidityState`,
 * обходя геттеры прототипа нативного Web IDL `ValidityState` для поиска первого настроенного флага ошибки.
 */
export class FieldCodeInclude {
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
   * Returns error text.
   *
   * Возвращает текст ошибки.
   * @param state object with validity state / объект с данными валидности
   * @returns error text or undefined / текст ошибки или undefined
   */
  get(state?: Readonly<Partial<ValidityState>>): string | undefined {
    const validationCode = this.props.validationCode

    if (
      isObject(state)
      && validationCode
      && !state.valid
    ) {
      if (isString(validationCode)) {
        return validationCode
      }

      if (isObjectNotArray(validationCode)) {
        const index = this.getIndex(state)

        if (
          index
          && hasKey(validationCode, index)
        ) {
          const message = validationCode[index]

          if (isString(message)) {
            return message
          }
        }
      }
    }

    return undefined
  }

  /**
   * Returns error key (first matched).
   *
   * Возвращает ключ ошибки (первый найденный).
   * @param state object with validity state / объект с данными валидности
   * @returns validation key or undefined / ключ валидации или undefined
   */
  protected getIndex(state: Readonly<Partial<ValidityState>>): keyof ValidityState | undefined {
    if (!isObject(state)) {
      return undefined
    }

    const validationCode = this.props.validationCode
    const isMap = isObjectNotArray(validationCode)

    for (const code in state) {
      const index = code as keyof ValidityState

      if (
        index !== 'valid'
        && state[index] === true
        && (
          !isMap
          || (
            hasKey(validationCode, index)
            && isString(validationCode[index])
          )
        )
      ) {
        return index
      }
    }

    return undefined
  }
}
