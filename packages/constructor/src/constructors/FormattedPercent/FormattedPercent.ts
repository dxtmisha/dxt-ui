import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled,
  isNull
} from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import type { FormattedPercentProps } from './props'
import type { FormattedPercentComponents, FormattedPercentEmits, FormattedPercentSlots } from './types'

/** Largest number of digits after the point that every `Intl` implementation accepts / Наибольшее число знаков после запятой, которое принимает любая реализация `Intl` */
const FRACTION_DIGITS_MAX = 20

/** FormattedPercent dependency constructors type / Тип конструкторов зависимостей FormattedPercent */
export type FormattedPercentConstructors = {}

/**
 * Class for displaying a percentage.
 *
 * Класс для отображения процентов.
 */
export class FormattedPercent extends DesignLogicAbstract<
  HTMLSpanElement,
  FormattedPercentComponents,
  FormattedPercentEmits,
  FormattedPercentSlots,
  FormattedPercentProps,
  FormattedPercentConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedPercentConstructors> = {}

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

    if (isNull(value) || toNumberOrUndefined(value) === undefined) {
      return this.props.valueInvalid ?? ''
    }

    if (!this.isMounted.value) {
      return raw
    }

    return this.props.ratio
      ? this.getIntl().percent(value, this.getOptions())
      : this.getIntl().percentBy100(value, this.getOptions())
  }

  /**
   * Options of the percent format.
   *
   * Настройки формата процентов.
   * @returns number format options / настройки формата числа
   */
  protected getOptions(): Intl.NumberFormatOptions {
    const digits = toNumberOrUndefined(this.props.fractionDigits)

    // Outside the range `Intl` throws and the number is left unformatted
    return {
      maximumFractionDigits: digits === undefined
        ? undefined
        : Math.min(Math.max(Math.trunc(digits), 0), FRACTION_DIGITS_MAX)
    }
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
