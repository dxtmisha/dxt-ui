import { CalendarBoardTimeline } from '../CalendarBoardTimeline'

/**
 * Orchestrator class for the 7-day weekly schedule view (CalendarBoardWeek).
 * Directly inherits CalendarBoardTimeline with a 7-day default column span.
 *
 * Класс-оркестратор недельного расписания CalendarBoardWeek.
 * Напрямую наследует CalendarBoardTimeline с 7 колонками дней по умолчанию.
 */
export class CalendarBoardWeek extends CalendarBoardTimeline {
  /** Default number of day columns for Week view / Число колонок по умолчанию для недельного вида */
  protected override readonly defaultDays: number = 7
}
