import {
  type CalendarBoardTimelinePropsBasic,
  defaultsCalendarBoardTimeline
} from '../CalendarBoardTimeline'
import type { CalendarEventPropsBasic } from '../CalendarEvent'
import type { ScrollbarPropsBasic } from '../Scrollbar'

/** CalendarBoardWeek design token properties / Свойства дизайн-токенов CalendarBoardWeek */
type CalendarBoardWeekPropsToken = {
  // :type [!] System label / Системная метка
  bordered?: boolean
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarBoardWeek weekly schedule constructor.
 *
 * Базовые свойства конструктора недельного расписания CalendarBoardWeek.
 */
export type CalendarBoardWeekPropsBasic<
  CalendarEvent extends CalendarEventPropsBasic = CalendarEventPropsBasic,
  Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic
> = CalendarBoardTimelinePropsBasic<CalendarEvent, Scrollbar>

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarBoardWeekProps = CalendarBoardWeekPropsBasic & CalendarBoardWeekPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarBoardWeek = {
  ...defaultsCalendarBoardTimeline,
  days: 7,
  ...{
    // :default [!] System label / Системная метка
    bordered: true
    // :default [!] System label / Системная метка
  }
}
