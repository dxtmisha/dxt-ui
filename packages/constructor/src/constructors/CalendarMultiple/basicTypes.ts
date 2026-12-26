import type { ConstrBind } from '@dxtmisha/functional'

import type { CalendarDateString, CalendarDayEvent, CalendarValue } from '../Calendar'
import type { CalendarMultipleProps } from './props'
import type { CalendarMultipleExpose } from './types'

/** Configured layout mode for CalendarMultiple / Настроенный режим раскладки для CalendarMultiple */
export type CalendarMultipleLayoutMode = 'auto' | 'desktop' | 'mobile'

/** Resolved runtime layout mode / Вычисленный рабочий режим раскладки */
export type CalendarMultipleResolvedLayout = 'desktop' | 'mobile'

/** Descriptor for a visible month panel inside CalendarMultiple / Описание отображаемого месяца внутри CalendarMultiple */
export type CalendarMultipleMonthItem = {
  /** Stable key in YYYY-MM format / Стабильный ключ в формате YYYY-MM */
  key: string
  /** Canonical view date (YYYY-MM-01) / Каноническая дата просмотра (YYYY-MM-01) */
  viewDate: CalendarDateString
  /** Full four-digit year / Четырёхзначный год */
  year: number
  /** One-based month number (1-12) / Номер месяца с единицы (1-12) */
  month: number
  /** Localized month and year label / Локализованная подпись месяца и года */
  label: string
  /** Relative integer page index for MotionScroll markers / Относительный целочисленный индекс страницы для маркеров MotionScroll */
  pageIndex: number
}

/** Component map for including CalendarMultiple / Карта компонентов для подключения CalendarMultiple */
export type CalendarMultipleComponentInclude = {
  /** CalendarMultiple component configuration / Конфигурация компонента CalendarMultiple */
  calendarMultiple?: object
}

/** Events forwarded by CalendarMultipleInclude / События, пробрасываемые через CalendarMultipleInclude */
export type CalendarMultipleEmitsInclude = {
  /** Emitted when a date is selected / Генерируется при выборе даты */
  select: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value changes / Генерируется при изменении значения */
  input: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value is committed / Генерируется при подтверждении значения */
  change: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the resolved layout changes / Генерируется при смене вычисленной раскладки */
  layoutChange: [layout: CalendarMultipleResolvedLayout]
}

/** Exposed API returned by CalendarMultipleInclude / Экспортируемое API, возвращаемое CalendarMultipleInclude */
export interface CalendarMultipleExposeInclude extends CalendarMultipleExpose {
  /** Returns the underlying CalendarMultiple component instance / Возвращает экземпляр компонента CalendarMultiple */
  getCalendarMultipleElement(): ConstrBind<CalendarMultipleExpose> | undefined
}

/**
 * Shared parent properties forwarded to an embedded CalendarMultiple component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент CalendarMultiple.
 * @template CalendarMultiple CalendarMultiple props contract / контракт свойств CalendarMultiple
 */
export type CalendarMultiplePropsInclude<CalendarMultiple extends CalendarMultipleProps = CalendarMultipleProps> = {
  /** Additional attributes forwarded to CalendarMultiple / Дополнительные атрибуты, передаваемые в CalendarMultiple */
  calendarMultipleAttrs?: ConstrBind<CalendarMultiple>
}
