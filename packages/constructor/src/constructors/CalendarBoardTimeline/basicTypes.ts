import type { ConstrBind } from '@dxtmisha/functional'

import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardSlotClickPayload,
  CalendarBoardTimedSegment,
  CalendarDateString
} from '../../types/calendarTypes'
import type { CalendarBoardTimelineProps } from './props'

/** Single day column descriptor inside CalendarBoardTimeline / Описание колонки одного дня в CalendarBoardTimeline */
export type CalendarBoardTimelineDay = {
  /** Canonical ISO date string / Каноническая дата ISO */
  date: CalendarDateString
  /** Day of month number (1-31) / Число месяца (1-31) */
  day: number
  /** JavaScript weekday index (0-6) / Индекс дня недели JS (0-6) */
  weekday: number
  /** Short localized weekday label / Короткая локализованная подпись дня недели */
  weekdayLabel: string
  /** Full accessible date label / Полная доступная подпись даты */
  ariaLabel: string
  /** Whether this column is today / Является ли колонка сегодняшним днём */
  today: boolean
  /** Whether this column is a weekend day / Является ли колонка выходным */
  weekend: boolean
  /** Positioned timed event blocks for this day / Позиционированные временные блоки событий этого дня */
  timedSegments: readonly CalendarBoardTimedSegment[]
}

/** Hour row descriptor inside CalendarBoardTimeline / Описание строки часа в CalendarBoardTimeline */
export type CalendarBoardTimelineHour = {
  /** Hour index (0..23) / Индекс часа (0..23) */
  hour: number
  /** Minutes elapsed since midnight / Минуты от полуночи */
  minutes: number
  /** Canonical HH:00 string / Каноническая строка HH:00 */
  time: string
  /** Localized gutter time label / Локализованная подпись времени на шкале */
  label: string
}

/** Slot payload for customizing a timeline day header / Данные слота кастомизации заголовка дня в расписании */
export type CalendarBoardTimelineDayHeaderSlot = {
  /** Day column descriptor / Описание колонки дня */
  day: CalendarBoardTimelineDay
}

/** Slot payload for customizing an event in timeline / Данные слота кастомизации события в расписании */
export type CalendarBoardTimelineEventSlot = {
  /** Normalized event descriptor / Нормализованное событие */
  event: CalendarBoardEventNormalized
  /** True when rendered in the all-day banner strip / True в полосе событий на весь день */
  allDay: boolean
  /** Timed positioning metadata when rendered in the hour grid / Геометрия временного блока */
  timedSegment?: CalendarBoardTimedSegment
  /** Lane metadata when rendered in the all-day strip / Геометрия дорожки all-day */
  laneSegment?: CalendarBoardLaneSegment
}

/** Slot payload for customizing an hour label in the time gutter / Данные слота кастомизации подписи часа */
export type CalendarBoardTimelineTimeLabelSlot = {
  /** Hour descriptor / Описание часа */
  hour: CalendarBoardTimelineHour
}

/** Component map for including CalendarBoardTimeline / Карта компонентов для подключения CalendarBoardTimeline */
export type CalendarBoardTimelineComponentInclude = {
  /** CalendarBoardTimeline component configuration / Конфигурация компонента CalendarBoardTimeline */
  calendarBoardTimeline?: object
}

/**
 * Shared parent properties forwarded to an embedded CalendarBoardTimeline component.
 *
 * Общие свойства родителя, передаваемые во встроенный CalendarBoardTimeline.
 * @template CalendarBoardTimeline CalendarBoardTimeline props contract / контракт свойств CalendarBoardTimeline
 */
export type CalendarBoardTimelinePropsInclude<
  CalendarBoardTimeline extends CalendarBoardTimelineProps = CalendarBoardTimelineProps
> = {
  /** Additional attributes forwarded to CalendarBoardTimeline / Дополнительные атрибуты для CalendarBoardTimeline */
  timelineAttrs?: ConstrBind<CalendarBoardTimeline>
}

export type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardSlotClickPayload,
  CalendarBoardTimedSegment,
  CalendarDateString
}
