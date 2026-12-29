import type { ConstrBind } from '@dxtmisha/functional'

import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardSlotClickPayload,
  CalendarBoardTimedSegment,
  CalendarBoardTimelineDay,
  CalendarBoardTimelineDayHeaderSlot,
  CalendarBoardTimelineEventSlot,
  CalendarBoardTimelineHour,
  CalendarBoardTimelineTimeLabelSlot,
  CalendarDateString
} from '../CalendarBoardTimeline'
import type { CalendarBoardWeekProps } from './props'

/** Component map for including CalendarBoardWeek / Карта компонентов для подключения CalendarBoardWeek */
export type CalendarBoardWeekComponentInclude = {
  /** CalendarBoardWeek component configuration / Конфигурация компонента CalendarBoardWeek */
  calendarBoardWeek?: object
}

/**
 * Shared parent properties forwarded to an embedded CalendarBoardWeek component.
 *
 * Общие свойства родителя, передаваемые во встроенный CalendarBoardWeek.
 * @template CalendarBoardWeek CalendarBoardWeek props contract / контракт свойств CalendarBoardWeek
 */
export type CalendarBoardWeekPropsInclude<
  CalendarBoardWeek extends CalendarBoardWeekProps = CalendarBoardWeekProps
> = {
  /** Additional attributes forwarded to CalendarBoardWeek / Дополнительные атрибуты для CalendarBoardWeek */
  weekAttrs?: ConstrBind<CalendarBoardWeek>
}

export type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardSlotClickPayload,
  CalendarBoardTimedSegment,
  CalendarBoardTimelineDay,
  CalendarBoardTimelineDayHeaderSlot,
  CalendarBoardTimelineEventSlot,
  CalendarBoardTimelineHour,
  CalendarBoardTimelineTimeLabelSlot,
  CalendarDateString
}
