// ai-none

import { computed } from 'vue'

import type { MaskPattern } from './MaskPattern'
import type { MaskValue } from './MaskValue'

import { FIELD_GROUP_DEFAULT, type FieldValidationItem } from '../../types/fieldTypes'

/**
 * Class for working with the validity of entered data.
 *
 * Класс для работы с валидностью введённых данных.
 */
export class MaskValidation {
  /**
   * Constructor
   *
   * Конструктор
   * @param pattern object for working with input data validation / объект для работы с проверкой введённых данных
   * @param value object for working with entered data / объект для работы с введёнными данными
   */
  constructor(
    protected readonly pattern: () => MaskPattern,
    protected readonly value: () => MaskValue
  ) {
  }

  /** Validation result info / Информация о результате валидации */
  readonly item = computed<FieldValidationItem>(() => {
    for (const input of Object.values(this.pattern().item.value)) {
      const item = this.value().getInfoItem(input.group)

      if (item && item.full) {
        const check = input.check(item.value)

        if (check && !check.status) {
          return {
            ...check,
            value: this.value().item.value,
            isFull: false
          }
        }
      }
    }

    return this.getValidationCheck()
  })

  /**
   * Checks if the current group has an error.
   *
   * Проверяет, есть ли ошибка у текущей группы.
   * @param groupName group name / название группы
   * @returns true if group or global validation failed / true, если у группы или глобальной проверки есть ошибка
   */
  isError(groupName: string): boolean {
    const groupError = this.item.value.group

    return Boolean(
      groupError && (
        groupError === groupName
        || groupError === FIELD_GROUP_DEFAULT
      )
    )
  }

  /**
   * Checks the correctness of filling in the values.
   *
   * Проверяет корректность заполнения значений.
   * @returns true if current validation status is valid / true, если текущий статус валидации валиден
   */
  checkValidity(): boolean {
    return Boolean(this.item.value.status)
  }

  /**
   * Getting global check data.
   *
   * Получение данных глобальной проверки.
   * @returns global validation result / результат глобальной проверки
   */
  protected getValidationCheck(): FieldValidationItem {
    if (this.value().isFull.value) {
      const item = this.value().getForCheck()

      if (this.pattern().isCheck()) {
        const check = this.pattern().getInput(item.group)?.check(item.value)

        if (check && !check.status) {
          return {
            ...check,
            isFull: false
          }
        }
      }

      return {
        status: true,
        value: item.value,
        isFull: true
      }
    }

    return {
      status: true,
      value: this.value().item.value,
      isFull: false
    }
  }
}
