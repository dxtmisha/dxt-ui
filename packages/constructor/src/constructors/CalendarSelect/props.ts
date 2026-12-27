import type { ConstrBind, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { EnabledProps } from '../../types/enabledTypes'
import type { ModelProps } from '../../types/modelTypes'
import type {
  TextCalendarPropsInclude,
  TextNextMonthPropsInclude,
  TextPreviousMonthPropsInclude,
  TextSelectMonthPropsInclude,
  TextSelectYearPropsInclude,
  TextTodayPropsInclude
} from '../../types/textTypes'
import type { ButtonPropsBasic } from '../Button'
import type {
  CalendarDateString,
  CalendarDisabledDates,
  CalendarPropsInclude,
  CalendarValue
} from '../Calendar'
import type { CalendarItemPropsInclude } from '../CalendarItem'
import type { CalendarWeekdaysPropsInclude } from '../CalendarWeekdays'
import type { IconValue } from '../Icon'
import type { MotionAxisPropsInclude } from '../MotionAxis'
import type { ScrollbarPropsInclude } from '../Scrollbar'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { CalendarSelectViewMode } from './basicTypes'

/** CalendarSelect design token properties / Свойства дизайн-токенов CalendarSelect */
type CalendarSelectPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  range?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarSelect component.
 *
 * Базовые свойства компонента CalendarSelect.
 */
export type CalendarSelectPropsBasic = ModelProps<CalendarValue>
  & EnabledProps
  & CalendarPropsInclude
  & CalendarWeekdaysPropsInclude
  & CalendarItemPropsInclude
  & MotionAxisPropsInclude
  & ScrollbarPropsInclude
  & SkeletonPropsInclude
  & TextCalendarPropsInclude
  & TextNextMonthPropsInclude
  & TextPreviousMonthPropsInclude
  & TextSelectMonthPropsInclude
  & TextSelectYearPropsInclude
  & TextTodayPropsInclude
  & {
    /** Selected date or date range value / Выбранная дата или диапазон дат */
    value?: CalendarValue
    /** Date controlling which month is displayed / Дата, определяющая отображаемый месяц */
    viewDate?: NumberOrStringOrDate
    /** Controlled active view mode (days, months, years) / Управляемый режим отображения (дни, месяцы, годы) */
    viewMode?: CalendarSelectViewMode
    /** Initial uncontrolled view mode / Начальный неуправляемый режим отображения */
    defaultViewMode?: CalendarSelectViewMode
    /** Explicit minimum selectable year in the year grid / Явный минимальный год в сетке выбора года */
    minYear?: number
    /** Explicit maximum selectable year in the year grid / Явный максимальный год в сетке выбора года */
    maxYear?: number
    /** Explicitly disabled dates as a list or predicate / Явно отключённые даты списком или предикатом */
    disabledDates?: CalendarDisabledDates
    /** Explicit current date override for deterministic SSR / Явная текущая дата для детерминированного SSR */
    today?: NumberOrStringOrDate
    /** Whether to highlight today's date / Выделять ли сегодняшнюю дату */
    showToday?: boolean
    /** Whether to render the weekday header row / Отображать ли строку дней недели */
    showWeekdays?: boolean
    /** Whether to display days from adjacent months / Отображать ли дни соседних месяцев */
    showOutsideDays?: boolean
    /** Whether to always render 6 week rows / Всегда ли отображать 6 строк недель */
    fixedWeeks?: boolean
    /** Whether days from adjacent months can be selected / Разрешать ли выбор дней соседних месяцев */
    allowOutsideSelection?: boolean
    /** Controlled hovered date for synchronized range preview / Управляемая дата наведения для синхронного предпросмотра */
    hoveredDate?: CalendarDateString
    /** Icon for the previous month button / Иконка кнопки предыдущего месяца */
    iconPrevious?: IconValue
    /** Icon for the next month button / Иконка кнопки следующего месяца */
    iconNext?: IconValue
    /** Chevron icon for the month/year switcher button / Иконка раскрытия переключателя месяца и года */
    iconChevron?: IconValue
    /** Icon for the jump-to-today button / Иконка кнопки перехода на сегодняшнюю дату */
    iconToday?: IconValue
    /** Shared attributes forwarded to navigation and period buttons / Общие атрибуты для кнопок навигации и выбора периода */
    buttonAttrs?: ConstrBind<ButtonPropsBasic>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarSelectProps = CalendarSelectPropsBasic & CalendarSelectPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarSelect: CalendarSelectProps = {
  defaultViewMode: 'days',
  weekdayFormat: 'narrow',
  showToday: true,
  showWeekdays: true,
  showOutsideDays: true,
  fixedWeeks: false,
  allowOutsideSelection: false,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
