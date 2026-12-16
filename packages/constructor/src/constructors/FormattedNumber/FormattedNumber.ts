import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled,
  isNull
} from '@dxtmisha/functional'
import { canFormatNumber } from '@dxtmisha/functional-basic'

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
   *
   * Возвращает отформатированное строковое значение с учётом настроек локали, валюты и единицы измерения.
   * @returns formatted value / отформатированное значение
   */
  get item(): string {
    const value = this.props.value

    if (isNull(value)) {
      return ''
    }

    if (canFormatNumber(value, this.props.formatting)) {
      const intl = this.getIntl()

      if (isFilled(this.props.currency)) {
        return intl.currency(value, this.props.currency)
      }

      if (isFilled(this.props.unit)) {
        return intl.unit(value, this.props.unit)
      }

      return intl.number(value)
    }

    return value.toString()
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
