import type { GeoDate, NumberOrStringOrDate } from '@dxtmisha/functional-basic'

import type { SkeletonPropsInclude } from '../Skeleton'
import type { FormattedDateOptions } from './basicTypes'

/** FormattedDate design token properties / Свойства дизайн-токенов FormattedDate */
type FormattedDatePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties for FormattedDate / Базовые свойства для FormattedDate */
export type FormattedDatePropsBasic = SkeletonPropsInclude & {
  /** Date to format: Date, timestamp or string / Дата: Date, отметка времени или строка */
  value?: NumberOrStringOrDate
  /** Which parts of the date to show / Какие части даты показывать */
  type?: GeoDate
  /** Month style or full Intl options / Стиль месяца или полные настройки Intl */
  format?: FormattedDateOptions
  /** Use the 24-hour clock / Использовать 24-часовой формат */
  hour24?: boolean

  /** Show as relative time, e.g. "2 days ago" / Показывать относительное время, например «2 дня назад» */
  relative?: boolean
  /** Days within which the time is relative; outside them the date is shown / Дней, в пределах которых время относительное; дальше показывается дата */
  relativeLimit?: number

  /** Whether to format the value / Требуется ли форматировать значение */
  formatting?: boolean

  /** Language for formatting / Язык для форматирования */
  language?: string

  /** Text shown instead of a value that is not a date / Текст вместо значения, не являющегося датой */
  valueInvalid?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FormattedDateProps = FormattedDatePropsBasic & FormattedDatePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFormattedDate = {
  type: 'date' as const,
  formatting: true,
  valueInvalid: '--',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
