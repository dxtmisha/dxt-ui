import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { CalendarEventComponentInclude } from '../CalendarEvent'
import type { ScrollbarComponentInclude } from '../Scrollbar'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardSlotClickPayload,
  CalendarBoardTimelineDayHeaderSlot,
  CalendarBoardTimelineEventSlot,
  CalendarBoardTimelineTimeLabelSlot
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarBoardTimelineComponents = CalendarEventComponentInclude & ScrollbarComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarBoardTimelineEmits = {
  /** Emitted when a user clicks an event item / Генерируется при клике по событию */
  eventClick: [payload: CalendarBoardEventClickPayload]
  /** Emitted when a user clicks a day header / Генерируется при клике по заголовку дня */
  dayClick: [payload: CalendarBoardDayClickPayload]
  /** Emitted when a user clicks an hourly slot cell / Генерируется при клике по часовому слоту */
  slotClick: [payload: CalendarBoardSlotClickPayload]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CalendarBoardTimelineExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarBoardTimelineSlots {
  /** Customizes a day column header / Кастомизирует заголовок колонки дня */
  dayHeader?(props: CalendarBoardTimelineDayHeaderSlot): any
  /** Customizes an event pill or timed block / Кастомизирует отображение события */
  event?(props: CalendarBoardTimelineEventSlot): any
  /** Customizes an hour label in the time gutter / Кастомизирует подпись часа на шкале */
  timeLabel?(props: CalendarBoardTimelineTimeLabelSlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarBoardTimelineClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  viewport: string
  header: string
  headerGutter: string
  headerDays: string
  headerDay: string
  headerDayToday: string
  headerDayWeekend: string
  headerWeekday: string
  headerNumber: string
  headerNumberToday: string
  allDay: string
  allDayGutter: string
  allDayLanes: string
  allDayItem: string
  scroll: string
  body: string
  gutter: string
  gutterHour: string
  columns: string
  column: string
  columnToday: string
  columnWeekend: string
  slot: string
  eventsLayer: string
  eventItem: string
  nowLine: string
  nowDot: string
  // :classes [!] System label / Системная метка
}
