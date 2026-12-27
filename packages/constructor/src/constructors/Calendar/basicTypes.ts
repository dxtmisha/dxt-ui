import type { ConstrBind, GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional'

import type {
  CalendarDateString,
  CalendarDateTimeParts,
  CalendarDayItem,
  CalendarDaySlot,
  CalendarDayState,
  CalendarDayView,
  CalendarWeekdayItem,
  CalendarWeekdaySlot,
  CalendarWeekRow
} from '../../types/calendarTypes'
import type { CalendarProps } from './props'

/** Date range tuple containing a start date and an optional end date / Кортеж диапазона дат с начальной и необязательной конечной датой */
export type CalendarDateRange = [CalendarDateString] | [CalendarDateString, CalendarDateString]

/** Calendar selection value supporting single date or range selection / Значение выбора календаря для одиночной даты или диапазона */
export type CalendarValue = CalendarDateString | CalendarDateString[] | undefined

/** Disabled dates specified as an explicit list or predicate function / Отключённые даты в виде списка или функции-предиката */
export type CalendarDisabledDates = readonly CalendarDateString[] | ((date: CalendarDateString) => boolean)

/** Sorted inclusive date range pair / Отсортированная включительная пара диапазона дат */
export type CalendarNormalizedRange = readonly [CalendarDateString, CalendarDateString]

/** Payload emitted on day selection and hover events / Полезная нагрузка событий выбора и наведения на день */
export type CalendarDayEvent = {
  /** Day view data if available / Данные отображения дня, если доступны */
  item?: CalendarDayView
  /** Canonical ISO date string related to the event / Каноническая строка даты ISO, связанная с событием */
  date?: CalendarDateString
  /** Updated selection value for selection events / Обновлённое значение выбора для событий выбора */
  value?: CalendarValue
}

/** Payload emitted when keyboard navigation requests another month / Полезная нагрузка события запроса перехода на другой месяц */
export type CalendarNavigateEvent = {
  /** Target canonical ISO date string (YYYY-MM-DD) / Целевая каноническая строка даты ISO (YYYY-MM-DD) */
  date: CalendarDateString
  /** Target month string (YYYY-MM) / Целевая строка месяца (YYYY-MM) */
  month: string
}

/** Calendar component inclusion contract / Контракт подключения компонента Calendar */
export type CalendarComponentInclude = {
  /** Calendar component configuration / Конфигурация компонента Calendar */
  calendar?: object
}

/**
 * Shared parent properties forwarded to an embedded Calendar component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент Calendar.
 * @template Calendar Calendar props contract / контракт свойств Calendar
 */
export type CalendarPropsInclude<Calendar extends CalendarProps = CalendarProps> = {
  /** Minimum selectable date / Минимальная доступная для выбора дата */
  min?: NumberOrStringOrDate
  /** Maximum selectable date / Максимальная доступная для выбора дата */
  max?: NumberOrStringOrDate
  /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
  locale?: string
  /** Enables range selection mode / Включает режим выбора диапазона */
  range?: boolean
  /** Disables calendar interaction / Отключает взаимодействие с календарём */
  disabled?: boolean
  /** Prevents changing selection while keeping focus navigation / Запрещает изменение выбора с сохранением навигации фокусом */
  readonly?: boolean
  /** Additional attributes forwarded directly to the Calendar component / Дополнительные атрибуты, передаваемые напрямую в компонент Calendar */
  calendarAttrs?: ConstrBind<Calendar>
}

export type {
  CalendarDateString,
  CalendarDateTimeParts,
  CalendarDayItem,
  CalendarDaySlot,
  CalendarDayState,
  CalendarDayView,
  CalendarWeekdayItem,
  CalendarWeekdaySlot,
  CalendarWeekRow,
  GeoFirstDay
}
