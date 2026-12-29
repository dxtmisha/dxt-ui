import {
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  Geo,
  GeoIntl,
  GeoRef,
  isFilled,
  isNull,
  isString
} from '@dxtmisha/functional'
import { toDate } from '@dxtmisha/functional-basic'

import { SkeletonInclude } from '../Skeleton'
import { FormattedDateClock } from './FormattedDateClock'

import type { FormattedDateProps } from './props'
import type { FormattedDateComponents, FormattedDateEmits, FormattedDateSlots } from './types'

/** FormattedDate dependency constructors type / Тип конструкторов зависимостей FormattedDate */
export type FormattedDateConstructors = {
  /** Clock of the relative time / Часы относительного времени */
  clock: typeof FormattedDateClock
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Class for managing date and time formatting logic.
 * Formats values according to locale settings via `GeoIntl` and reactive `GeoRef`.
 *
 * Класс для управления логикой форматирования даты и времени.
 * Форматирует значения согласно настройкам локали через `GeoIntl` и реактивный `GeoRef`.
 */
export class FormattedDate extends DesignLogicAbstract<
  HTMLTimeElement,
  FormattedDateComponents,
  FormattedDateEmits,
  FormattedDateSlots,
  FormattedDateProps,
  FormattedDateConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FormattedDateConstructors> = {
    clock: {
      item: FormattedDateClock,
      parameters: () => [this.props, () => this.getDate()]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classText']
      ]
    }
  }

  /** State classes of the root element / Классы состояний корневого элемента */
  get classes(): ConstrClassObject {
    return {
      ...this.callInstance('skeleton', item => item.classes, {})
    }
  }

  /**
   * Machine-readable value for the `datetime` attribute, in the local time of the date.
   *
   * Машиночитаемое значение атрибута `datetime` в местном времени даты.
   * @returns value or undefined when the date is invalid / значение или undefined, если дата некорректна
   */
  get datetime(): string | undefined {
    const date = this.getDate()

    if (!date) {
      return undefined
    }

    // Until mounted the markup has to be the same on the server and on the client,
    // whose time zones may differ: a moment is written in UTC, a time without a zone as it is
    const isUtc = !this.isMounted.value && this.isMoment()
    const pad = (value: number) => String(value).padStart(2, '0')
    const year = String(isUtc ? date.getUTCFullYear() : date.getFullYear()).padStart(4, '0')
    const month = pad((isUtc ? date.getUTCMonth() : date.getMonth()) + 1)
    const day = pad(isUtc ? date.getUTCDate() : date.getDate())
    const time = `${pad(isUtc ? date.getUTCHours() : date.getHours())}:${pad(isUtc ? date.getUTCMinutes() : date.getMinutes())}`
    const seconds = pad(isUtc ? date.getUTCSeconds() : date.getSeconds())

    switch (this.props.type) {
      case 'full':
      case 'datetime':
        return this.isMounted.value || isUtc
          ? date.toISOString()
          : `${year}-${month}-${day}T${time}:${seconds}`
      case 'year':
        return year
      case 'month':
      case 'year-month':
        return `${year}-${month}`
      case 'day-month':
        return `${month}-${day}`
      case 'time':
        return `${time}:${seconds}`
      case 'hour-minute':
        return time
      default:
        return `${year}-${month}-${day}`
    }
  }

  /**
   * Returns the formatted string. A value that is not a date is replaced with `valueInvalid`
   * while formatting is enabled. On the server and until mounted on the client, the `datetime`
   * value is returned instead, so that the server and client markup match.
   *
   * Возвращает отформатированную строку. Значение, не являющееся датой, заменяется на `valueInvalid`,
   * пока форматирование включено. На сервере и до монтирования на клиенте вместо неё возвращается
   * значение `datetime`, чтобы разметка сервера и клиента совпадала.
   * @returns formatted value / отформатированное значение
   */
  get item(): string {
    const value = this.props.value

    if (this.props.formatting === false) {
      return isNull(value) ? '' : value.toString()
    }

    const date = this.getDate()

    if (!date) {
      return this.props.valueInvalid ?? ''
    }

    if (!this.isMounted.value) {
      return this.datetime ?? ''
    }

    const { type = 'date', format, hour24, relativeLimit } = this.props
    const intl = this.getIntl()

    if (!this.props.relative) {
      return intl.date(date, type, format, hour24)
    }

    // Reading the tick redraws the text when the clock moves
    void this.i('clock').tick.value

    if (relativeLimit === undefined) {
      return intl.relative(date)
    }

    return intl.relativeLimit(date, relativeLimit, undefined, undefined, format, type, hour24)
  }

  /**
   * Whether the value is a moment in time: a Date, a timestamp or a string with a time zone,
   * and any string when the time zone is set in Geo.
   *
   * Является ли значение моментом времени: Date, отметка времени или строка с часовым поясом,
   * а при заданном в Geo поясе любая строка.
   * @returns true for a moment / true для момента времени
   */
  protected isMoment(): boolean {
    const value = this.props.value

    // A time zone set in Geo also fixes the moment of a string without a zone
    return !isString(value)
      || /(?:Z|[-+]\d{2}:?\d{2})$/i.test(value.trim())
      || isFilled(Geo.getTimezoneFormat(true))
  }

  /**
   * Parsed date. An empty value is not a date, although `toDate` treats it as the current one.
   *
   * Разобранная дата. Пустое значение не является датой, хотя `toDate` считает его текущей.
   * @returns date or undefined / дата или undefined
   */
  protected getDate(): Date | undefined {
    const value = this.props.value

    if (isNull(value)) {
      return undefined
    }

    const date = toDate(value)

    return Number.isNaN(date.getTime()) ? undefined : date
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
