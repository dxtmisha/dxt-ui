import { computed } from 'vue'

import { CalendarBoardLayout } from '../../classes/Calendar/CalendarBoardLayout'
import { CalendarDate } from '../Calendar'
import type {
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardTimelineDay,
  CalendarBoardTimelineHour,
  CalendarDateString
} from './basicTypes'
import type { CalendarBoardTimelineProps } from './props'

/**
 * Computes day columns, hour slots, all-day lane segments, and overlapping timed blocks for CalendarBoardTimeline.
 *
 * Вычисляет колонки дней, часовые слоты, дорожки all-day и пересекающиеся временные блоки для CalendarBoardTimeline.
 */
export class CalendarBoardTimelineData {
  /**
   * Constructor for CalendarBoardTimelineData.
   *
   * Конструктор для CalendarBoardTimelineData.
   * @param props component properties / свойства компонента
   * @param date lazy getter for CalendarDate helper / ленивый геттер CalendarDate
   * @param defaultDays fallback column count when props.days is omitted / число колонок по умолчанию при отсутствии props.days
   */
  constructor(
    protected readonly props: Readonly<CalendarBoardTimelineProps>,
    protected readonly date: () => CalendarDate,
    protected readonly defaultDays: number = 7
  ) { }

  /** Sorted normalized events / Отсортированные нормализованные события */
  readonly normalizedEvents = computed<readonly CalendarBoardEventNormalized[]>(() =>
    CalendarBoardLayout.normalizeEvents(this.props.events))

  /** Ordered visible day descriptors / Упорядоченный список видимых колонок дней */
  readonly dayColumns = computed<readonly CalendarBoardTimelineDay[]>(() => {
    const dateHelper = this.date()
    const count = this.dayCount
    const anchor = dateHelper.anchorDate.value
    const startDate = count >= 7
      ? CalendarDate.getWeekStart(anchor, dateHelper.firstDayOfWeek.value)
      : anchor
    const locale = dateHelper.locale
    const events = this.normalizedEvents.value
    const highlightWeekends = this.props.highlightWeekends !== false
    const weekdayFormatter = this.createFormatter(locale, { weekday: 'short' })
    const ariaFormatter = this.createFormatter(locale, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
    const result: CalendarBoardTimelineDay[] = []

    for (let index = 0; index < count; index++) {
      const isoDate = index === 0 ? startDate : CalendarDate.addDays(startDate, index)
      const [year, month, day] = CalendarDate.parseYearMonthDay(isoDate)
      const sampleDate = new Date(year, month - 1, day)
      const weekday = sampleDate.getDay()

      result.push({
        date: isoDate,
        day,
        weekday,
        weekdayLabel: weekdayFormatter ? weekdayFormatter.format(sampleDate) : String(weekday),
        ariaLabel: ariaFormatter ? ariaFormatter.format(sampleDate) : isoDate,
        today: dateHelper.isToday(isoDate),
        weekend: highlightWeekends && (weekday === 0 || weekday === 6),
        timedSegments: CalendarBoardLayout.buildTimedColumns(events, isoDate)
      })
    }

    return result
  })

  /** O(1) lookup map from ISO date to all active events in the visible range / Карта O(1) событий по дням */
  readonly dayEventMap = computed<ReadonlyMap<CalendarDateString, CalendarBoardEventNormalized[]>>(() => {
    const columns = this.dayColumns.value

    if (columns.length === 0) {
      return new Map()
    }

    return CalendarBoardLayout.buildDayEventMap(
      this.normalizedEvents.value,
      columns[0].date,
      columns[columns.length - 1].date
    )
  })

  /** All-day and multi-day event lane segments rendered in the sticky top strip / Сегменты событий на весь день и многодневных */
  readonly allDaySegments = computed<readonly CalendarBoardLaneSegment[]>(() => {
    const columns = this.dayColumns.value

    if (columns.length === 0) {
      return []
    }

    const bannerEvents = this.normalizedEvents.value.filter(event => event.allDay || event.multiDay)

    return CalendarBoardLayout.buildRangeLanes(
      bannerEvents,
      columns[0].date,
      columns[columns.length - 1].date
    )
  })

  /** Ordered visible hour rows / Упорядоченные строки часов */
  readonly hours = computed<readonly CalendarBoardTimelineHour[]>(() => {
    const start = this.startHour
    const end = this.endHour
    const locale = this.date().locale
    const list: CalendarBoardTimelineHour[] = []

    for (let hour = start; hour < end; hour++) {
      const minutes = hour * 60
      list.push({
        hour,
        minutes,
        time: `${String(hour).padStart(2, '0')}:00`,
        label: CalendarDate.formatTime(minutes, locale)
      })
    }

    return list
  })

  /** Safe visible day column count (1..7) / Безопасное число колонок дней (1..7) */
  get dayCount(): number {
    const raw = this.props.days ?? this.defaultDays
    return Number.isFinite(raw) ? Math.max(1, Math.min(7, Math.trunc(raw))) : this.defaultDays
  }

  /** Safe starting hour (0..23) / Безопасный начальный час (0..23) */
  get startHour(): number {
    const raw = this.props.startHour ?? 0
    return Number.isFinite(raw) ? Math.max(0, Math.min(23, Math.trunc(raw))) : 0
  }

  /** Safe exclusive ending hour (startHour + 1 .. 24) / Безопасный конечный час */
  get endHour(): number {
    const start = this.startHour
    const raw = this.props.endHour ?? 24
    return Number.isFinite(raw) ? Math.max(start + 1, Math.min(24, Math.trunc(raw))) : 24
  }

  /** Total visible minutes spanned by the vertical grid / Общее количество отображаемых минут по вертикали */
  get totalMinutes(): number {
    return (this.endHour - this.startHour) * 60
  }

  /**
   * Returns all events active on a specific date.
   *
   * Возвращает все события на указанную дату.
   * @param date canonical ISO date / каноническая дата ISO
   * @returns list of active events / список активных событий
   */
  getDayEvents(date: CalendarDateString): readonly CalendarBoardEventNormalized[] {
    return this.dayEventMap.value.get(date) ?? []
  }

  /**
   * Formats a compact start-end time range label for a timed event card.
   *
   * Форматирует компактный диапазон времени начала–окончания для карточки события.
   * @param startMinutes start minutes since midnight / минуты начала
   * @param endMinutes end minutes since midnight / минуты окончания
   * @returns localized time range string / локализованная строка диапазона времени
   */
  formatTimeRange(startMinutes: number, endMinutes: number): string {
    const locale = this.date().locale
    return `${CalendarDate.formatTime(startMinutes, locale)} – ${CalendarDate.formatTime(endMinutes, locale)}`
  }

  /**
   * Safely creates an Intl.DateTimeFormat instance when available in the runtime.
   *
   * Безопасно создаёт Intl.DateTimeFormat при поддержке средой выполнения.
   * @param locale BCP 47 locale / локаль BCP 47
   * @param options Intl date formatting options / параметры форматирования Intl
   * @returns formatter or undefined / форматтер или undefined
   */
  protected createFormatter(
    locale: string,
    options: Intl.DateTimeFormatOptions
  ): Intl.DateTimeFormat | undefined {
    if (
      typeof Intl === 'undefined'
      || typeof Intl.DateTimeFormat === 'undefined'
    ) {
      return undefined
    }

    try {
      return new Intl.DateTimeFormat(locale, options)
    } catch {
      return undefined
    }
  }
}
