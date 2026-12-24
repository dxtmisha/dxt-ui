import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled,
  isNull
} from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import type { FormattedNumberProps } from './props'
import type { FormattedNumberComponents, FormattedNumberEmits, FormattedNumberSlots } from './types'

/** FormattedNumber dependency constructors type / Тип конструкторов зависимостей FormattedNumber */
export type FormattedNumberConstructors = {}

/**
 * Class for managing number, currency, and unit formatting logic.
 * Formats numeric values according to locale, currency, and unit settings via `GeoIntl` and reactive `GeoRef`.
 *
 * Класс для управления логикой форматирования чисел, валют и единиц измерения.
 * Форматирует числовые значения согласно настройкам локали, валюты и единицы измерения через `GeoIntl` и реактивный `GeoRef`.
 */
export class FormattedNumber extends DesignLogicAbstract<
  HTMLSpanElement,
  FormattedNumberComponents,
  FormattedNumberEmits,
  FormattedNumberSlots,
  FormattedNumberProps,
  FormattedNumberConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedNumberConstructors> = {}

  /**
   * Returns the formatted string value according to locale, currency, and unit settings.
   * A value that is not a number is replaced with `valueInvalid` while formatting is enabled.
   *
   * Возвращает отформатированное строковое значение с учётом настроек локали, валюты и единицы измерения.
   * Значение, не являющееся числом, заменяется на `valueInvalid`, пока форматирование включено.
   * @returns formatted value / отформатированное значение
   */
  get item(): string {
    const value = this.props.value

    if (this.props.formatting === false) {
      return isNull(value) ? '' : value.toString()
    }

    if (isNull(value) || toNumberOrUndefined(value) === undefined) {
      return this.props.valueInvalid ?? ''
    }

    const intl = this.getIntl()

    if (isFilled(this.props.currency)) {
      return intl.currency(value, this.props.currency)
    }

    if (isFilled(this.props.unit)) {
      return intl.unit(value, this.props.unit)
    }

    return intl.number(value)
  }

  /**
   * Returns the GeoIntl instance for the configured language or reactive global locale.
   *
   * Возвращает экземпляр GeoIntl для указанного языка или реактивной глобальной локали.
   * @returns GeoIntl formatter instance / экземпляр форматировщика GeoIntl
   */
  protected getIntl(): GeoIntl {
    return GeoIntl.getInstance(
      isFilled(this.props.language)
        ? this.props.language
        : GeoRef.getLocation().value
    )
  }
}
