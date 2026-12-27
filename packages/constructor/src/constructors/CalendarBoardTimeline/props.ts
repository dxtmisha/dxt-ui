import type { GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { CalendarBoardEventInput } from '../../types/calendarTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { TextAllDayPropsInclude } from '../../types/textTypes'
import type { CalendarEventPropsBasic, CalendarEventPropsInclude } from '../CalendarEvent'
import type { ScrollbarPropsBasic, ScrollbarPropsInclude } from '../Scrollbar'
import type { SkeletonPropsInclude } from '../Skeleton'

/** CalendarBoardTimeline design token properties / Свойства дизайн-токенов CalendarBoardTimeline */
type CalendarBoardTimelinePropsToken = {
  // :type [!] System label / Системная метка
  bordered?: boolean
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarBoardTimeline component.
 * Supports both Week (days = 7) and Day (days = 1) timeline layouts.
 *
 * Базовые свойства компонента CalendarBoardTimeline.
 * Поддерживает как недельный (days = 7), так и дневной (days = 1) режимы расписания.
 */
export type CalendarBoardTimelinePropsBasic<
  CalendarEvent extends CalendarEventPropsBasic = CalendarEventPropsBasic,
  Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic
> = EnabledProps
  & CalendarEventPropsInclude<CalendarEvent>
  & ScrollbarPropsInclude<Scrollbar>
  & SkeletonPropsInclude
  & TextAllDayPropsInclude
  & {
    /** Anchor date determining the displayed day or week (YYYY-MM-DD) / Опорная дата отображаемого дня или недели */
    viewDate?: NumberOrStringOrDate
    /** Number of day columns displayed (1 for Day view, 7 for Week view) / Число колонок дней (1 для дня, 7 для недели) */
    days?: number
    /** List of events/markers rendered across all-day strip and hourly grid / Список событий и меток */
    events?: readonly CalendarBoardEventInput[]
    /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
    locale?: string
    /** Explicit first day of week override (used when days >= 7) / Явный первый день недели */
    firstDayOfWeek?: GeoFirstDay
    /** Explicit today override for deterministic SSR / Явная сегодняшняя дата для детерминированного SSR */
    today?: NumberOrStringOrDate
    /** First visible hour of the day (0..23) / Первый отображаемый час (0..23) */
    startHour?: number
    /** Exclusive end hour of the day (1..24) / Конечный час (1..24) */
    endHour?: number
    /** Shows today accent highlight / Подсвечивает сегодняшний день */
    showToday?: boolean
    /** Shows live current-time horizontal indicator line on today's column / Показывает линию текущего времени */
    showNowIndicator?: boolean
    /** Highlights Saturday and Sunday columns / Выделяет колонки выходных дней */
    highlightWeekends?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarBoardTimelineProps = CalendarBoardTimelinePropsBasic & CalendarBoardTimelinePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarBoardTimeline = {
  days: 7,
  startHour: 0,
  endHour: 24,
  showToday: true,
  showNowIndicator: true,
  highlightWeekends: true,
  ...{
    // :default [!] System label / Системная метка
    bordered: true
    // :default [!] System label / Системная метка
  }
}
