import type { ConstrBind } from '@dxtmisha/functional'

import type { CalendarDateString, CalendarDayEvent, CalendarValue } from '../Calendar'
import type { CalendarSelectProps } from './props'
import type { CalendarSelectExpose } from './types'

/** Active view mode inside CalendarSelect / Активный режим отображения внутри CalendarSelect */
export type CalendarSelectViewMode = 'days' | 'months' | 'years'

/** Single month or year option inside the period selection grid / Элемент выбора месяца или года в сетке периодов */
export type CalendarSelectPeriodItem = {
  /** Numeric year or 1-based month value / Числовой год или номер месяца (1-12) */
  value: number
  /** Visible localized label / Отображаемая локализованная подпись */
  label: string
  /** Full accessible label for assistive technologies / Полная подпись для вспомогательных технологий */
  ariaLabel: string
  /** Whether the option matches the currently viewed month or year / Совпадает ли элемент с текущим отображаемым месяцем или годом */
  selected: boolean
  /** Whether the option matches the current real-world month or year / Совпадает ли элемент с текущим календарным месяцем или годом */
  current: boolean
  /** Whether the option falls outside min/max bounds / Выходит ли элемент за пределы min/max */
  disabled: boolean
}

/** Payload emitted when view date or mode changes / Полезная нагрузка события изменения даты или режима отображения */
export type CalendarSelectViewEvent = {
  /** Active view date in YYYY-MM-DD format / Активная дата просмотра в формате YYYY-MM-DD */
  viewDate: CalendarDateString
  /** Active view mode / Активный режим отображения */
  viewMode: CalendarSelectViewMode
  /** Active full four-digit year / Активный четырёхзначный год */
  year: number
  /** Active 1-based month (1-12) / Активный номер месяца (1-12) */
  month: number
}

/** Component map for including CalendarSelect / Карта компонентов для подключения CalendarSelect */
export type CalendarSelectComponentInclude = {
  /** CalendarSelect component configuration / Конфигурация компонента CalendarSelect */
  calendarSelect?: object
}

/** Events forwarded by CalendarSelectInclude / События, пробрасываемые через CalendarSelectInclude */
export type CalendarSelectEmitsInclude = {
  /** Emitted when a date is selected / Генерируется при выборе даты */
  select: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value changes / Генерируется при изменении значения */
  input: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value is committed / Генерируется при подтверждении значения */
  change: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the viewed date or mode changes / Генерируется при изменении даты или режима отображения */
  viewChange: [event: CalendarSelectViewEvent]
}

/** Exposed API returned by CalendarSelectInclude / Экспортируемое API, возвращаемое CalendarSelectInclude */
export interface CalendarSelectExposeInclude extends CalendarSelectExpose {
  /** Returns the underlying CalendarSelect component instance / Возвращает экземпляр компонента CalendarSelect */
  getCalendarSelectElement(): ConstrBind<CalendarSelectExpose> | undefined
}

/**
 * Shared parent properties forwarded to an embedded CalendarSelect component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент CalendarSelect.
 * @template CalendarSelect CalendarSelect props contract / контракт свойств CalendarSelect
 */
export type CalendarSelectPropsInclude<CalendarSelect extends CalendarSelectProps = CalendarSelectProps> = {
  /** Additional attributes forwarded to CalendarSelect / Дополнительные атрибуты, передаваемые в CalendarSelect */
  calendarSelectAttrs?: ConstrBind<CalendarSelect>
}
