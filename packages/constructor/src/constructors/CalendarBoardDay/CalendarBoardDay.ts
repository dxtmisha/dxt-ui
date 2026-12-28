import { CalendarBoardTimeline } from '../CalendarBoardTimeline'

/**
 * Orchestrator class for the single-day schedule view (CalendarBoardDay).
 * Directly inherits CalendarBoardTimeline with a 1-day default column span.
 *
 * Класс-оркестратор дневного расписания CalendarBoardDay.
 * Напрямую наследует CalendarBoardTimeline с 1 колонкой дня по умолчанию.
 */
export class CalendarBoardDay extends CalendarBoardTimeline {
  /** Default number of day columns for Day view / Число колонок по умолчанию для дневного вида */
  protected override readonly defaultDays: number = 1
}
