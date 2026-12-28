import type {
  CalendarBoardTimelineClasses,
  CalendarBoardTimelineComponents,
  CalendarBoardTimelineEmits,
  CalendarBoardTimelineExpose,
  CalendarBoardTimelineSlots
} from '../CalendarBoardTimeline'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarBoardWeekComponents = CalendarBoardTimelineComponents

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarBoardWeekEmits = CalendarBoardTimelineEmits

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export type CalendarBoardWeekExpose = CalendarBoardTimelineExpose

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export type CalendarBoardWeekSlots = CalendarBoardTimelineSlots

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarBoardWeekClasses = CalendarBoardTimelineClasses
