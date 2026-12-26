import type { NumberOrStringOrDate } from '@dxtmisha/functional'

import type { EnabledProps } from '../../types/enabledTypes'
import type { ModelProps } from '../../types/modelTypes'
import type { TextCalendarPropsInclude } from '../../types/textTypes'
import type { CalendarItemPropsInclude } from '../CalendarItem'
import type { CalendarWeekdaysPropsInclude } from '../CalendarWeekdays'
import type { SkeletonPropsInclude } from '../Skeleton'
import type {
  CalendarDateString,
  CalendarDisabledDates,
  CalendarValue
} from './basicTypes'

/** Calendar design token properties / Свойства дизайн-токенов Calendar */
type CalendarPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  range?: boolean
  showOutsideDays?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the Calendar component.
 *
 * Базовые свойства компонента Calendar.
 */
export type CalendarPropsBasic = ModelProps<CalendarValue>
  & EnabledProps
  & TextCalendarPropsInclude
  & CalendarItemPropsInclude
  & CalendarWeekdaysPropsInclude
  & SkeletonPropsInclude
  & {
    /** Selected date or date range value / Значение выбранной даты или диапазона дат */
    value?: CalendarValue
    /** Date determining which month is currently displayed / Дата, определяющая отображаемый в данный момент месяц */
    viewDate?: NumberOrStringOrDate
    /** Minimum selectable date / Минимальная доступная для выбора дата */
    min?: NumberOrStringOrDate
    /** Maximum selectable date / Максимальная доступная для выбора дата */
    max?: NumberOrStringOrDate
    /** Explicitly disabled dates as a list or predicate / Явно отключённые даты в виде списка или предиката */
    disabledDates?: CalendarDisabledDates
    /** Explicit current date override for deterministic SSR / Явное переопределение текущей даты для детерминированного SSR */
    today?: NumberOrStringOrDate
    /** Whether to highlight today's date / Выделять ли сегодняшнюю дату */
    showToday?: boolean
    /** Whether to render the weekday header row / Отображать ли строку заголовков дней недели */
    showWeekdays?: boolean
    /** Whether to render the month day grid / Отображать ли сетку дней месяца */
    showDays?: boolean
    /** Whether to always render 6 week rows / Всегда ли отображать 6 строк недель */
    fixedWeeks?: boolean
    /** Whether days from adjacent months can be selected when visible / Можно ли выбирать видимые дни соседних месяцев */
    allowOutsideSelection?: boolean
    /** Controlled hovered date for synchronized multi-calendar range previews / Управляемая дата наведения для синхронизированного предпросмотра диапазона */
    hoveredDate?: CalendarDateString
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarProps = CalendarPropsBasic & CalendarPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendar: CalendarProps = {
  weekdayFormat: 'narrow',
  showToday: true,
  showWeekdays: true,
  showDays: true,
  fixedWeeks: false,
  allowOutsideSelection: false,
  ...{
    // :default [!] System label / Системная метка
    showOutsideDays: true
    // :default [!] System label / Системная метка
  }
}
