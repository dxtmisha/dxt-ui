import type { ConstrBind, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { EnabledProps } from '../../types/enabledTypes'
import type { ModelProps } from '../../types/modelTypes'
import type {
  TextCalendarPropsInclude,
  TextNextMonthPropsInclude,
  TextPreviousMonthPropsInclude
} from '../../types/textTypes'
import type { ButtonPropsBasic } from '../Button'
import type {
  CalendarDisabledDates,
  CalendarPropsInclude,
  CalendarValue
} from '../Calendar'
import type { CalendarItemPropsInclude } from '../CalendarItem'
import type { CalendarWeekdaysPropsInclude } from '../CalendarWeekdays'
import type { IconValue } from '../Icon'
import type { MotionAxisPropsInclude } from '../MotionAxis'
import type { MotionScrollPropsInclude } from '../MotionScroll'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { CalendarMultipleResolvedLayout } from './basicTypes'

/** CalendarMultiple design token properties / Свойства дизайн-токенов CalendarMultiple */
type CalendarMultiplePropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  range?: boolean
  layout?: 'auto' | 'desktop' | 'mobile'
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarMultiple component.
 *
 * Базовые свойства компонента CalendarMultiple.
 */
export type CalendarMultiplePropsBasic = ModelProps<CalendarValue>
  & EnabledProps
  & CalendarPropsInclude
  & CalendarWeekdaysPropsInclude
  & CalendarItemPropsInclude
  & MotionAxisPropsInclude
  & MotionScrollPropsInclude
  & SkeletonPropsInclude
  & TextCalendarPropsInclude
  & TextNextMonthPropsInclude
  & TextPreviousMonthPropsInclude
  & {
    /** Selected date or date range value / Выбранная дата или диапазон дат */
    value?: CalendarValue
    /** Date determining the first visible month / Дата, определяющая первый отображаемый месяц */
    viewDate?: NumberOrStringOrDate
    /** Number of side-by-side months shown in desktop layout / Количество месяцев рядом в десктопной раскладке */
    columns?: number
    /** Number of months rendered simultaneously in mobile vertical scroll window / Количество месяцев в окне мобильной прокрутки */
    mobileWindowSize?: number
    /** Container width threshold in pixels separating desktop and mobile layouts / Порог ширины контейнера в пикселях между desktop и mobile */
    desktopBreakpoint?: number
    /** Deterministic layout used during SSR when layout is auto / Детерминированная раскладка для SSR при layout = auto */
    ssrLayout?: CalendarMultipleResolvedLayout
    /** Explicitly disabled dates as a list or predicate / Явно отключённые даты списком или предикатом */
    disabledDates?: CalendarDisabledDates
    /** Explicit current date override for deterministic SSR / Явная текущая дата для детерминированного SSR */
    today?: NumberOrStringOrDate
    /** Whether to highlight today's date / Выделять ли сегодняшнюю дату */
    showToday?: boolean
    /** Whether to render weekday headers / Отображать ли заголовки дней недели */
    showWeekdays?: boolean
    /** Whether to show days from adjacent months / Отображать ли дни соседних месяцев */
    showOutsideDays?: boolean
    /** Whether to always render 6 week rows per month / Всегда ли отображать 6 строк недель */
    fixedWeeks?: boolean
    /** Whether outside-month days can be selected / Разрешать ли выбор дней соседних месяцев */
    allowOutsideSelection?: boolean
    /** Icon for the previous month button / Иконка кнопки предыдущего месяца */
    iconPrevious?: IconValue
    /** Icon for the next month button / Иконка кнопки следующего месяца */
    iconNext?: IconValue
    /** Shared attributes forwarded to navigation buttons / Общие атрибуты для кнопок навигации */
    buttonAttrs?: ConstrBind<ButtonPropsBasic>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarMultipleProps = CalendarMultiplePropsBasic & CalendarMultiplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarMultiple: CalendarMultipleProps = {
  columns: 2,
  mobileWindowSize: 7,
  desktopBreakpoint: 640,
  ssrLayout: 'desktop',
  weekdayFormat: 'narrow',
  showToday: true,
  showWeekdays: true,
  showOutsideDays: false,
  fixedWeeks: false,
  allowOutsideSelection: false,
  ...{
    // :default [!] System label / Системная метка
    range: true,
    layout: 'auto'
    // :default [!] System label / Системная метка
  }
}
