import type { GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { CalendarBoardEventInput } from '../../types/calendarTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { TextMoreEventsPropsInclude, TextNoEventsPropsInclude } from '../../types/textTypes'
import type { ButtonPropsBasic } from '../Button'
import type { CalendarEventPropsBasic, CalendarEventPropsInclude } from '../CalendarEvent'
import type { CalendarWeekdaysPropsInclude } from '../CalendarWeekdays'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { WindowPropsBasic, WindowPropsInclude } from '../Window'

/** CalendarBoardMonth design token properties / Свойства дизайн-токенов CalendarBoardMonth */
type CalendarBoardMonthPropsToken = {
  // :type [!] System label / Системная метка
  bordered?: boolean
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarBoardMonth component.
 *
 * Базовые свойства компонента CalendarBoardMonth.
 */
export type CalendarBoardMonthPropsBasic<
  CalendarEvent extends CalendarEventPropsBasic = CalendarEventPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Window extends WindowPropsBasic = WindowPropsBasic
> = EnabledProps
  & CalendarWeekdaysPropsInclude
  & CalendarEventPropsInclude<CalendarEvent>
  & WindowPropsInclude<Window>
  & SkeletonPropsInclude
  & TextMoreEventsPropsInclude
  & TextNoEventsPropsInclude
  & {
    /** Anchor date determining the displayed month (YYYY-MM-DD) / Опорная дата отображаемого месяца */
    viewDate?: NumberOrStringOrDate
    /** List of events/markers rendered across the month grid / Список событий и меток для отображения */
    events?: readonly CalendarBoardEventInput[]
    /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
    locale?: string
    /** Explicit first day of week override (0 = Sun, 1 = Mon, 5 = Fri, 6 = Sat) / Явный первый день недели */
    firstDayOfWeek?: GeoFirstDay
    /** Explicit today override for deterministic SSR / Явная сегодняшняя дата для детерминированного SSR */
    today?: NumberOrStringOrDate
    /** Minimum active date / Минимальная активная дата */
    min?: NumberOrStringOrDate
    /** Maximum active date / Максимальная активная дата */
    max?: NumberOrStringOrDate
    /** Shows today accent highlight / Подсвечивает сегодняшнюю дату */
    showToday?: boolean
    /** Shows days from adjacent months / Отображает дни соседних месяцев */
    showOutsideDays?: boolean
    /** Always renders 6 week rows for constant height / Всегда рендерит 6 строк недель для постоянной высоты */
    fixedWeeks?: boolean
    /** Maximum visible event lanes per week row before collapsing into "+N more" / Максимум видимых дорожек событий на неделю */
    maxVisibleEvents?: number
    /** Highlights Saturday and Sunday columns / Выделяет колонки выходных дней */
    highlightWeekends?: boolean
    /** Additional attributes forwarded to overflow "+N more" buttons / Дополнительные атрибуты кнопок «+N ещё» */
    moreButtonAttrs?: Partial<Button>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarBoardMonthProps = CalendarBoardMonthPropsBasic & CalendarBoardMonthPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarBoardMonth = {
  showToday: true,
  showOutsideDays: true,
  fixedWeeks: false,
  maxVisibleEvents: 3,
  highlightWeekends: true,
  weekdayFormat: 'short' as const,
  ...{
    // :default [!] System label / Системная метка
    bordered: true
    // :default [!] System label / Системная метка
  }
}
