import {
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled,
  isNull
} from '@dxtmisha/functional'
import { toDate } from '@dxtmisha/functional-basic'

import { SkeletonInclude } from '../Skeleton'

import type { FormattedDateProps } from './props'
import type { FormattedDateComponents, FormattedDateEmits, FormattedDateSlots } from './types'

/** FormattedDate dependency constructors type / Тип конструкторов зависимостей FormattedDate */
export type FormattedDateConstructors = {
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

    const pad = (value: number) => String(value).padStart(2, '0')
    const year = String(date.getFullYear()).padStart(4, '0')
    const month = pad(date.getMonth() + 1)
    const day = pad(date.getDate())
    const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`

    switch (this.props.type) {
      case 'full':
      case 'datetime':
        return date.toISOString()
      case 'year':
        return year
      case 'month':
      case 'year-month':
        return `${year}-${month}`
      case 'day-month':
        return `${month}-${day}`
      case 'time':
        return `${time}:${pad(date.getSeconds())}`
      case 'hour-minute':
        return time
      default:
        return `${year}-${month}-${day}`
    }
  }

  /** State classes of the root element / Классы состояний корневого элемента */
  get classes(): ConstrClassObject {
    return {
      ...this.callInstance('skeleton', item => item.classes, {})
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

    if (relativeLimit === undefined) {
      return intl.relative(date)
    }

    return intl.relativeLimit(date, relativeLimit, undefined, undefined, format, type, hour24)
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
