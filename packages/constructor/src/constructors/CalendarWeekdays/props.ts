import type { GeoFirstDay } from '@dxtmisha/functional'

import type { SkeletonPropsInclude } from '../Skeleton'
import type { CalendarWeekdayItem } from './basicTypes'

/** CalendarWeekdays design token properties / Свойства дизайн-токенов CalendarWeekdays */
type CalendarWeekdaysPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the CalendarWeekdays component / Базовые свойства компонента CalendarWeekdays */
export type CalendarWeekdaysPropsBasic = SkeletonPropsInclude & {
  /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
  locale?: string
  /** Explicit first day of week override (0 = Sunday, 1 = Monday, 5 = Friday, 6 = Saturday) / Явное переопределение первого дня недели */
  firstDayOfWeek?: GeoFirstDay
  /** Intl weekday display style / Стиль отображения дня недели Intl */
  weekdayFormat?: Intl.DateTimeFormatOptions['weekday']
  /** Explicit weekday list override / Явное переопределение списка дней недели */
  weekdays?: readonly CalendarWeekdayItem[]
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarWeekdaysProps = CalendarWeekdaysPropsBasic & CalendarWeekdaysPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarWeekdays: CalendarWeekdaysProps = {
  weekdayFormat: 'narrow',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
