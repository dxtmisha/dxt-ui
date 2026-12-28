import type { GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { CalendarBoardEventInput, CalendarBoardView } from '../../types/calendarTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type {
  TextAllDayPropsInclude,
  TextCalendarPropsInclude,
  TextDayPropsInclude,
  TextMonthPropsInclude,
  TextMoreEventsPropsInclude,
  TextNextPropsInclude,
  TextNoEventsPropsInclude,
  TextPreviousPropsInclude,
  TextTodayPropsInclude,
  TextWeekPropsInclude,
  TextYearPropsInclude
} from '../../types/textTypes'
import type { ButtonPropsBasic } from '../Button'
import type { CalendarBoardDayPropsBasic, CalendarBoardDayPropsInclude } from '../CalendarBoardDay'
import type { CalendarBoardMonthPropsBasic, CalendarBoardMonthPropsInclude } from '../CalendarBoardMonth'
import type { CalendarBoardViewsPropsBasic, CalendarBoardViewsPropsInclude } from '../CalendarBoardViews'
import type { CalendarBoardWeekPropsBasic, CalendarBoardWeekPropsInclude } from '../CalendarBoardWeek'
import type { CalendarBoardYearPropsBasic, CalendarBoardYearPropsInclude } from '../CalendarBoardYear'
import type { IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'

/** CalendarBoard design token properties / Свойства дизайн-токенов CalendarBoard */
type CalendarBoardPropsToken = {
  // :type [!] System label / Системная метка
  bordered?: boolean
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarBoard full-page event calendar component.
 *
 * Базовые свойства полноразмерного календаря событий CalendarBoard.
 */
export type CalendarBoardPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Views extends CalendarBoardViewsPropsBasic = CalendarBoardViewsPropsBasic,
  Day extends CalendarBoardDayPropsBasic = CalendarBoardDayPropsBasic,
  Week extends CalendarBoardWeekPropsBasic = CalendarBoardWeekPropsBasic,
  Month extends CalendarBoardMonthPropsBasic = CalendarBoardMonthPropsBasic,
  Year extends CalendarBoardYearPropsBasic = CalendarBoardYearPropsBasic
> = EnabledProps
  & CalendarBoardDayPropsInclude<Day>
  & CalendarBoardMonthPropsInclude<Month>
  & CalendarBoardViewsPropsInclude<Views>
  & CalendarBoardWeekPropsInclude<Week>
  & CalendarBoardYearPropsInclude<Year>
  & SkeletonPropsInclude
  & TextAllDayPropsInclude
  & TextCalendarPropsInclude
  & TextDayPropsInclude
  & TextMonthPropsInclude
  & TextMoreEventsPropsInclude
  & TextNextPropsInclude
  & TextNoEventsPropsInclude
  & TextPreviousPropsInclude
  & TextTodayPropsInclude
  & TextWeekPropsInclude
  & TextYearPropsInclude
  & {
    /** Active view mode (supports v-model:view) / Активный режим отображения (поддерживает v-model:view) */
    view?: CalendarBoardView
    /** Available views shown in the toolbar switcher / Доступные режимы в переключателе */
    views?: readonly CalendarBoardView[]
    /** Whether to display the Day view option / Показывать ли режим «День» */
    showDay?: boolean
    /** Whether to display the Week view option / Показывать ли режим «Неделя» */
    showWeek?: boolean
    /** Whether to display the Month view option / Показывать ли режим «Месяц» */
    showMonth?: boolean
    /** Whether to display the Year view option / Показывать ли режим «Год» */
    showYear?: boolean
    /** Active anchor date (supports v-model:viewDate, YYYY-MM-DD) / Активная опорная дата */
    viewDate?: NumberOrStringOrDate
    /** List of events/markers displayed in the calendar / Список событий и меток для отображения */
    events?: readonly CalendarBoardEventInput[]
    /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
    locale?: string
    /** Explicit first day of week override / Явный первый день недели */
    firstDayOfWeek?: GeoFirstDay
    /** Explicit today override for deterministic SSR / Явная сегодняшняя дата для детерминированного SSR */
    today?: NumberOrStringOrDate
    /** Shows today highlight and toolbar Today button / Показывает подсветку сегодняшнего дня и кнопку «Сегодня» */
    showToday?: boolean
    /** Shows days from adjacent months in Month view / Показывает дни соседних месяцев в виде месяца */
    showOutsideDays?: boolean
    /** Always renders 6 rows in Month view / Всегда рендерит 6 недель в виде месяца */
    fixedWeeks?: boolean
    /** Maximum visible event lanes per week in Month view before "+N more" / Максимум видимых дорожек в виде месяца */
    maxVisibleEvents?: number
    /** First visible hour in Day/Week timeline (0..23) / Первый отображаемый час в расписании */
    startHour?: number
    /** Exclusive end hour in Day/Week timeline (1..24) / Конечный час в расписании */
    endHour?: number
    /** Shows live current-time line in Day/Week timeline / Показывает линию текущего времени */
    showNowIndicator?: boolean
    /** Highlights Saturday and Sunday columns / Выделяет колонки выходных */
    highlightWeekends?: boolean
    /** Icon for previous period navigation button / Иконка кнопки перехода назад */
    iconPrevious?: IconValue
    /** Icon for jump-to-today navigation button / Иконка кнопки перехода к сегодняшней дате */
    iconToday?: IconValue
    /** Icon for next period navigation button / Иконка кнопки перехода вперёд */
    iconNext?: IconValue
    /** Additional attributes for navigation buttons / Дополнительные атрибуты кнопок навигации */
    navigationButtonAttrs?: Partial<Button>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarBoardProps = CalendarBoardPropsBasic & CalendarBoardPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarBoard = {
  view: 'month' as CalendarBoardView,
  views: ['day', 'week', 'month', 'year'] as readonly CalendarBoardView[],
  showDay: true,
  showWeek: true,
  showMonth: true,
  showYear: true,
  showToday: true,
  showOutsideDays: true,
  fixedWeeks: false,
  maxVisibleEvents: 3,
  startHour: 0,
  endHour: 24,
  showNowIndicator: true,
  highlightWeekends: true,
  ...{
    // :default [!] System label / Системная метка
    bordered: true
    // :default [!] System label / Системная метка
  }
}
