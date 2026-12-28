import {
  type CalendarBoardTimelinePropsBasic,
  defaultsCalendarBoardTimeline
} from '../CalendarBoardTimeline'
import type { CalendarEventPropsBasic } from '../CalendarEvent'
import type { ScrollbarPropsBasic } from '../Scrollbar'

/** CalendarBoardDay design token properties / Свойства дизайн-токенов CalendarBoardDay */
type CalendarBoardDayPropsToken = {
  // :type [!] System label / Системная метка
  bordered?: boolean
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarBoardDay single-day schedule constructor.
 *
 * Базовые свойства конструктора дневного расписания CalendarBoardDay.
 */
export type CalendarBoardDayPropsBasic<
  CalendarEvent extends CalendarEventPropsBasic = CalendarEventPropsBasic,
  Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic
> = CalendarBoardTimelinePropsBasic<CalendarEvent, Scrollbar>

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarBoardDayProps = CalendarBoardDayPropsBasic & CalendarBoardDayPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarBoardDay = {
  ...defaultsCalendarBoardTimeline,
  days: 1,
  ...{
    // :default [!] System label / Системная метка
    bordered: true
    // :default [!] System label / Системная метка
  }
}
