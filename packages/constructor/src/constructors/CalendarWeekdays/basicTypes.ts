import type { ConstrBind, GeoFirstDay } from '@dxtmisha/functional'

import type {
  CalendarWeekdayItem,
  CalendarWeekdaySlot
} from '../../types/calendarTypes'
import type { CalendarWeekdaysProps } from './props'

/** Component inclusion map for CalendarWeekdays / Карта подключения компонента CalendarWeekdays */
export type CalendarWeekdaysComponentInclude = {
  /** CalendarWeekdays component configuration / Конфигурация компонента CalendarWeekdays */
  calendarWeekdays?: object
}

/**
 * Shared parent properties forwarded to CalendarWeekdays.
 *
 * Общие свойства родителя, передаваемые в CalendarWeekdays.
 * @template Weekdays CalendarWeekdays props contract / контракт свойств CalendarWeekdays
 */
export type CalendarWeekdaysPropsInclude<Weekdays extends CalendarWeekdaysProps = CalendarWeekdaysProps> = {
  /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
  locale?: string
  /** Explicit first day of week override / Явное переопределение первого дня недели */
  firstDayOfWeek?: GeoFirstDay
  /** Intl weekday display style / Стиль отображения дня недели Intl */
  weekdayFormat?: Intl.DateTimeFormatOptions['weekday']
  /** Enables skeleton loading placeholders / Включает состояние загрузки скелетона */
  isSkeleton?: boolean
  /** Additional attributes forwarded directly to CalendarWeekdays / Дополнительные атрибуты, передаваемые в CalendarWeekdays */
  weekdaysAttrs?: ConstrBind<Weekdays>
}

export type {
  CalendarWeekdayItem,
  CalendarWeekdaySlot
}
