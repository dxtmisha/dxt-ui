import { ref } from 'vue'
import { isFilledOrNumber } from '@dxtmisha/functional'

import type { FieldAllProps } from '../../types/fieldTypes'

/**
 * Class for tracking whether a field value has been changed or initialized with data.
 * Used by `FieldValidationInclude` and `FieldEventInclude` to control when validation messages
 * become visible (typically after user interaction or when a pre-filled value is provided).
 *
 * Класс для отслеживания состояния изменения значения поля или наличия начального значения.
 * Используется в `FieldValidationInclude` и `FieldEventInclude` для управления моментом показа
 * сообщений валидации (после взаимодействия пользователя или при передаче предзаполненного значения).
 */
export class FieldChangeInclude {
  /** Change state flag / Флаг состояния изменения */
  readonly item = ref<boolean>(false)

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   */
  constructor(props?: Readonly<FieldAllProps>) {
    if (
      isFilledOrNumber(props?.value)
      || isFilledOrNumber(props?.modelValue)
    ) {
      this.item.value = true
    }
  }

  /**
   * Returns whether value was changed.
   *
   * Возвращает, было ли значение изменено.
   * @returns true if changed / true, если изменено
   */
  is(): boolean {
    return this.item.value
  }

  /**
   * Sets change state.
   *
   * Устанавливает состояние изменения.
   * @param change new state value / новое значение состояния
   */
  set(change: boolean): void {
    this.item.value = change
  }

  /**
   * Force mark as changed.
   *
   * Принудительно помечает как изменённое.
   */
  to(): void {
    if (!this.item.value) {
      this.set(true)
    }
  }
}
