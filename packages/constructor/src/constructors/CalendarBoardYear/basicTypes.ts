import type { ConstrBind } from '@dxtmisha/functional'

import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarDateString
} from '../../types/calendarTypes'
import type { CalendarBoardYearProps } from './props'

/** Month descriptor rendered inside CalendarBoardYear / Описание месяца внутри CalendarBoardYear */
export type CalendarBoardYearMonthItem = {
  /** Stable key in YYYY-MM format / Стабильный ключ формата YYYY-MM */
  key: string
  /** Canonical first-day-of-month ISO date / Каноническая дата первого числа месяца */
  viewDate: CalendarDateString
  /** Full four-digit year / Полный четырёхзначный год */
  year: number
  /** One-based month index (1-12) / Номер месяца (1-12) */
  month: number
  /** Localized month name / Локализованное название месяца */
  label: string
}

/** Payload emitted when a user clicks a month title in Year view / Полезная нагрузка клика по заголовку месяца в годовом виде */
export type CalendarBoardYearMonthClickPayload = {
  /** Target full year / Целевой год */
  year: number
  /** Target one-based month (1-12) / Целевой месяц (1-12) */
  month: number
  /** Canonical first day of month (YYYY-MM-01) / Первое число месяца */
  viewDate: CalendarDateString
  /** Triggering mouse event / Исходное событие мыши */
  nativeEvent: MouseEvent
}

/** Component map for including CalendarBoardYear / Карта компонентов для подключения CalendarBoardYear */
export type CalendarBoardYearComponentInclude = {
  /** CalendarBoardYear component configuration / Конфигурация компонента CalendarBoardYear */
  calendarBoardYear?: object
}

/**
 * Shared parent properties forwarded to an embedded CalendarBoardYear component.
 *
 * Общие свойства родителя, передаваемые во встроенный CalendarBoardYear.
 * @template CalendarBoardYear CalendarBoardYear props contract / контракт свойств CalendarBoardYear
 */
export type CalendarBoardYearPropsInclude<
  CalendarBoardYear extends CalendarBoardYearProps = CalendarBoardYearProps
> = {
  /** Additional attributes forwarded to CalendarBoardYear / Дополнительные атрибуты для CalendarBoardYear */
  yearAttrs?: ConstrBind<CalendarBoardYear>
}

export type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarDateString
}
