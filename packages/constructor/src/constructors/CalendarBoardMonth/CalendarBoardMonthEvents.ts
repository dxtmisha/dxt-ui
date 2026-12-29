import { computed } from 'vue'

import { CalendarBoardLayout } from '../../classes/Calendar/CalendarBoardLayout'
import type { TextInclude } from '../../classes/TextInclude'
import { CalendarDate, type CalendarGrid } from '../Calendar'
import type {
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardMonthWeekLayout,
  CalendarDateString
} from './basicTypes'
import type { CalendarBoardMonthProps } from './props'

/** Default maximum visible event lanes per week row / Максимум видимых дорожек событий на неделю по умолчанию */
const DEFAULT_MAX_VISIBLE_EVENTS = 3

/**
 * Computes normalized events, per-day O(1) event buckets, and per-week multi-day spanning lanes for CalendarBoardMonth.
 *
 * Вычисляет нормализованные события, карту событий по дням O(1) и дорожки многодневных событий по неделям для CalendarBoardMonth.
 */
export class CalendarBoardMonthEvents {
  /**
   * Constructor for CalendarBoardMonthEvents.
   *
   * Конструктор для CalendarBoardMonthEvents.
   * @param props component properties / свойства компонента
   * @param date lazy getter for CalendarDate helper / ленивый геттер CalendarDate
   * @param grid lazy getter for CalendarGrid helper / ленивый геттер CalendarGrid
   * @param text lazy getter for TextInclude helper / ленивый геттер TextInclude
   */
  constructor(
    protected readonly props: Readonly<CalendarBoardMonthProps>,
    protected readonly date: () => CalendarDate,
    protected readonly grid: () => CalendarGrid,
    protected readonly text: () => TextInclude
  ) { }

  /** Sorted normalized events / Отсортированные нормализованные события */
  readonly normalizedEvents = computed<readonly CalendarBoardEventNormalized[]>(() =>
    CalendarBoardLayout.normalizeEvents(this.props.events))

  /** O(1) lookup map from canonical ISO date to active events within the visible month grid / Карта O(1) событий по дням видимой сетки */
  readonly dayEventMap = computed<ReadonlyMap<CalendarDateString, CalendarBoardEventNormalized[]>>(() => {
    const days = this.grid().days.value

    if (days.length === 0) {
      return new Map()
    }

    return CalendarBoardLayout.buildDayEventMap(
      this.normalizedEvents.value,
      days[0].value,
      days[days.length - 1].value
    )
  })

  /** Per-week layout rows with packed horizontal lane segments and hidden overflow counts / Раскладка недель с дорожками событий */
  readonly weekLayouts = computed<readonly CalendarBoardMonthWeekLayout[]>(() => {
    const weeks = this.grid().weeks.value
    const events = this.normalizedEvents.value
    const maxVisible = this.maxVisibleEvents
    const layouts: CalendarBoardMonthWeekLayout[] = []

    for (const week of weeks) {
      const rangeStart = week.days[0].value
      const rangeEnd = week.days[week.days.length - 1].value
      const allSegments = CalendarBoardLayout.buildRangeLanes(events, rangeStart, rangeEnd)
      const visibleSegments: CalendarBoardLaneSegment[] = []
      const hiddenCounts = [0, 0, 0, 0, 0, 0, 0]
      let maxLane = -1

      for (const segment of allSegments) {
        if (segment.lane < maxVisible) {
          visibleSegments.push(segment)
          if (segment.lane > maxLane) {
            maxLane = segment.lane
          }
        } else {
          for (let columnIndex = segment.startColumn; columnIndex < segment.startColumn + segment.columnSpan; columnIndex++) {
            hiddenCounts[columnIndex]++
          }
        }
      }

      layouts.push({
        week,
        visibleSegments,
        visibleLaneCount: maxLane + 1,
        hiddenCounts
      })
    }

    return layouts
  })

  /** Cached month-start label formatter (e.g. '1 Dec' / '1 дек.') / Форматтер подписи первого дня месяца */
  readonly monthStartFormatter = computed<Intl.DateTimeFormat | undefined>(() => {
    if (
      typeof Intl === 'undefined'
      || typeof Intl.DateTimeFormat === 'undefined'
    ) {
      return undefined
    }

    try {
      return new Intl.DateTimeFormat(this.date().locale, {
        day: 'numeric',
        month: 'short'
      })
    } catch {
      return undefined
    }
  })

  /** Safe maximum visible lanes count (>= 1) / Безопасное максимальное число видимых дорожек (>= 1) */
  get maxVisibleEvents(): number {
    const raw = this.props.maxVisibleEvents ?? DEFAULT_MAX_VISIBLE_EVENTS
    return Number.isFinite(raw) && raw >= 1 ? Math.trunc(raw) : DEFAULT_MAX_VISIBLE_EVENTS
  }

  /**
   * Returns all events active on the given canonical ISO date.
   *
   * Возвращает все события, активные в указанную дату ISO.
   * @param date canonical ISO date / каноническая дата ISO
   * @returns list of active normalized events / список активных событий
   */
  getDayEvents(date: CalendarDateString): readonly CalendarBoardEventNormalized[] {
    return this.dayEventMap.value.get(date) ?? []
  }

  /**
   * Formats the day cell header label, prefixing short month name on the 1st of any month.
   *
   * Форматирует подпись ячейки дня, добавляя короткое название месяца для 1-го числа.
   * @param year full year / полный год
   * @param month 1-based month / месяц (1-12)
   * @param day day of month / день месяца
   * @param isMonthStart whether this is the first day of its month / является ли первым днём месяца
   * @returns formatted day header label / отформатированная подпись дня
   */
  formatDayLabel(year: number, month: number, day: number, isMonthStart: boolean): string {
    if (!isMonthStart) {
      return String(day)
    }

    const formatter = this.monthStartFormatter.value

    if (formatter) {
      return formatter.format(new Date(year, month - 1, day))
    }

    return String(day)
  }

  /**
   * Formats the "+N more" overflow label via TextInclude.
   *
   * Форматирует подпись переполнения «+N ещё» через TextInclude.
   * @param count number of hidden events / количество скрытых событий
   * @returns localized overflow label / локализованная подпись
   */
  formatMoreLabel(count: number): string {
    const template = this.text().moreEvents ?? '+[count] more'
    return template.replace('[count]', String(count))
  }

  /**
   * Formats start time label for timed (non-all-day) events.
   *
   * Форматирует метку времени начала для событий с указанным временем.
   * @param event normalized event / нормализованное событие
   * @returns localized time label or undefined / локализованная подпись времени или undefined
   */
  formatEventTime(event: CalendarBoardEventNormalized): string | undefined {
    if (event.allDay) {
      return undefined
    }

    return CalendarDate.formatTime(event.startMinutes, this.date().locale)
  }
}
