import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoPhone,
  isNull
} from '@dxtmisha/functional'

import type { FormattedPhoneProps } from './props'
import type { FormattedPhoneComponents, FormattedPhoneEmits, FormattedPhoneSlots } from './types'

/** FormattedPhone dependency constructors type / Тип конструкторов зависимостей FormattedPhone */
export type FormattedPhoneConstructors = {}

/**
 * Class for displaying a phone number by the mask of its country.
 *
 * Класс для отображения номера телефона по маске страны.
 */
export class FormattedPhone extends DesignLogicAbstract<
  HTMLSpanElement,
  FormattedPhoneComponents,
  FormattedPhoneEmits,
  FormattedPhoneSlots,
  FormattedPhoneProps,
  FormattedPhoneConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedPhoneConstructors> = {}

  /**
   * Returns the formatted string. An empty or invalid value is replaced with `valueInvalid`
   * while formatting is enabled. On the server and until mounted on the client, the value is
   * returned as it is, so that the server and client markup match.
   *
   * Возвращает отформатированную строку. Пустое или неверное значение заменяется на `valueInvalid`,
   * пока форматирование включено. На сервере и до монтирования на клиенте значение возвращается
   * как есть, чтобы разметка сервера и клиента совпадала.
   * @returns formatted value / отформатированное значение
   */
  get item(): string {
    const value = this.props.value
    const raw = isNull(value) ? '' : value.toString()

    if (this.props.formatting === false) {
      return raw
    }

    if (!GeoPhone.cleanPhone(raw)) {
      return this.props.valueInvalid ?? ''
    }

    if (!this.isMounted.value) {
      return raw
    }

    return GeoPhone.getByPhoneFull(raw).format
  }
}
