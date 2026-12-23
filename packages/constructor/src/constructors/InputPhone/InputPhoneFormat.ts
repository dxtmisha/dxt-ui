import { computed } from 'vue'

import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import type { InputPhoneCountry } from './InputPhoneCountry'
import type { InputPhoneData } from './InputPhoneData'

import type { InputPhonePropsBasic } from './props'

/**
 * Class for formatting phone values for display in disabled and readonly states.
 * Delegates formatting to InputPhoneData to keep a single source of truth across modes.
 *
 * Класс для форматирования телефонных значений при отображении в состояниях disabled и readonly.
 * Делегирует форматирование в InputPhoneData для единого источника правды во всех режимах.
 */
export class InputPhoneFormat {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param country function returning country manager / функция, возвращающая менеджер страны
   * @param data function returning data manager / функция, возвращающая менеджер данных
   * @param value function returning field value manager / функция, возвращающая менеджер значения поля
   */
  constructor(
    protected readonly props: Readonly<InputPhonePropsBasic>,
    protected readonly country: () => InputPhoneCountry,
    protected readonly data: () => InputPhoneData,
    protected readonly value: () => FieldValueInclude<string>
  ) {
  }

  /** Formatted phone value for display in disabled/readonly input / Отформатированное значение телефона для отображения в полях disabled и readonly */
  readonly item = computed<string>(() => {
    const currentValue = this.value().item.value

    if (!currentValue) {
      return ''
    }

    return this.data().getDetail(currentValue).format
  })
}
