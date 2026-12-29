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
import type { CalendarBoardDayProps } from './props'

/** Component map for including CalendarBoardDay / Карта компонентов для подключения CalendarBoardDay */
export type CalendarBoardDayComponentInclude = {
  /** CalendarBoardDay component configuration / Конфигурация компонента CalendarBoardDay */
  calendarBoardDay?: object
}

/**
 * Shared parent properties forwarded to an embedded CalendarBoardDay component.
 *
 * Общие свойства родителя, передаваемые во встроенный CalendarBoardDay.
 * @template CalendarBoardDay CalendarBoardDay props contract / контракт свойств CalendarBoardDay
 */
export type CalendarBoardDayPropsInclude<
  CalendarBoardDay extends CalendarBoardDayProps = CalendarBoardDayProps
> = {
  /** Additional attributes forwarded to CalendarBoardDay / Дополнительные атрибуты для CalendarBoardDay */
  dayAttrs?: ConstrBind<CalendarBoardDay>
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
