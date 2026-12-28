import { CalendarDate } from '../../constructors/Calendar/CalendarDate'
import type {
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardTimedSegment,
  CalendarDateString
} from '../../types/calendarTypes'

/** Default duration in minutes applied to timed events without an explicit end time / Длительность по умолчанию в минутах для событий без времени окончания */
const DEFAULT_TIMED_DURATION_MINUTES = 60

/** Minimum rendered duration in minutes to keep short timeline blocks legible / Минимальная отображаемая длительность блока в минутах */
const MINIMUM_TIMED_DURATION_MINUTES = 30

/** Total minutes in a 24-hour day / Всего минут в сутках */
const MINUTES_PER_DAY = 1440

/**
 * Pure static layout engine shared across CalendarBoardMonth, CalendarBoardTimeline, and CalendarBoardYear.
 * Normalizes events, packs multi-day spanning bars into horizontal lanes, and resolves overlapping timeline columns.
 *
 * Чистый статический движок раскладки, переиспользуемый в CalendarBoardMonth, CalendarBoardTimeline и CalendarBoardYear.
 * Нормализует события, упаковывает многодневные полосы по дорожкам и раскладывает пересекающиеся события по колонкам.
 */
export class CalendarBoardLayout {
  /**
   * Normalizes and deterministically sorts consumer event inputs into canonical descriptors.
   *
   * Нормализует и детерминированно сортирует входные события пользователя в канонические дескрипторы.
   * @param events raw event list / исходный список событий
   * @returns sorted normalized event descriptors / отсортированные нормализованные события
   */
  static normalizeEvents(
    events?: readonly CalendarBoardEventInput[]
  ): CalendarBoardEventNormalized[] {
    if (!events || events.length === 0) {
      return []
    }

    const normalized: CalendarBoardEventNormalized[] = []

    for (const item of events) {
      const startParts = CalendarDate.parseDateTime(item.start)

      if (!startParts) {
        continue
      }

      const endParts = item.end !== undefined
        ? CalendarDate.parseDateTime(item.end)
        : undefined

      let startDate = startParts.date
      let endDate = endParts?.date ?? startDate
      let startMinutes = startParts.minutes ?? 0
      let endMinutes = endParts?.minutes ?? Math.min(MINUTES_PER_DAY, startMinutes + DEFAULT_TIMED_DURATION_MINUTES)

      if (endDate < startDate) {
        const swapDate = startDate
        startDate = endDate
        endDate = swapDate

        const swapMinutes = startMinutes
        startMinutes = endMinutes
        endMinutes = swapMinutes
      } else if (endDate === startDate && endParts?.hasTime && startParts.hasTime && endMinutes < startMinutes) {
        const swapMinutes = startMinutes
        startMinutes = endMinutes
        endMinutes = swapMinutes
      }

      const multiDay = endDate > startDate
      const hasTime = startParts.hasTime || Boolean(endParts?.hasTime)
      const allDay = item.allDay !== undefined
        ? Boolean(item.allDay)
        : !hasTime

      normalized.push({
        id: item.id,
        title: item.title,
        description: item.description,
        startDate,
        endDate,
        startMinutes: allDay ? 0 : startMinutes,
        endMinutes: allDay ? MINUTES_PER_DAY : endMinutes,
        allDay,
        multiDay,
        icon: item.icon,
        palette: item.palette,
        disabled: Boolean(item.disabled),
        original: item
      })
    }

    normalized.sort((first, second) => {
      if (first.startDate !== second.startDate) {
        return first.startDate < second.startDate ? -1 : 1
      }

      if (first.allDay !== second.allDay) {
        return first.allDay ? -1 : 1
      }

      if (first.endDate !== second.endDate) {
        return first.endDate > second.endDate ? -1 : 1
      }

      if (first.startMinutes !== second.startMinutes) {
        return first.startMinutes - second.startMinutes
      }

      return String(first.id).localeCompare(String(second.id))
    })

    return normalized
  }

  /**
   * Builds an O(1) lookup map from canonical ISO date to all events active on that day within [rangeStart, rangeEnd].
   *
   * Строит карту O(1) от канонической даты ISO ко всем событиям, активным в этот день в диапазоне [rangeStart, rangeEnd].
   * @param events normalized event list / список нормализованных событий
   * @param rangeStart inclusive range start date / начальная дата диапазона
   * @param rangeEnd inclusive range end date / конечная дата диапазона
   * @returns map from ISO date to active events / карта от даты ISO к событиям дня
   */
  static buildDayEventMap(
    events: readonly CalendarBoardEventNormalized[],
    rangeStart: CalendarDateString,
    rangeEnd: CalendarDateString
  ): Map<CalendarDateString, CalendarBoardEventNormalized[]> {
    const map = new Map<CalendarDateString, CalendarBoardEventNormalized[]>()

    if (events.length === 0 || rangeEnd < rangeStart) {
      return map
    }

    for (const event of events) {
      if (event.endDate < rangeStart || event.startDate > rangeEnd) {
        continue
      }

      const clippedStart = event.startDate < rangeStart ? rangeStart : event.startDate
      const clippedEnd = event.endDate > rangeEnd ? rangeEnd : event.endDate
      const span = CalendarDate.diffDays(clippedStart, clippedEnd)

      for (let offset = 0; offset <= span; offset++) {
        const currentDate = offset === 0 ? clippedStart : CalendarDate.addDays(clippedStart, offset)
        const bucket = map.get(currentDate)

        if (bucket) {
          bucket.push(event)
        } else {
          map.set(currentDate, [event])
        }
      }
    }

    return map
  }

  /**
   * Packs events overlapping a contiguous date row (such as a 7-day month week or a timeline all-day strip)
   * into non-overlapping horizontal lanes with multi-day span metadata.
   *
   * Упаковывает события, пересекающие строку дат (неделю месяца или полосу all-day),
   * в непересекающиеся горизонтальные дорожки с метаданными растяжения по дням.
   * @param events normalized event list / список нормализованных событий
   * @param rangeStart inclusive first date of the row / первая дата строки
   * @param rangeEnd inclusive last date of the row / последняя дата строки
   * @returns positioned lane segments / позиционированные сегменты по дорожкам
   */
  static buildRangeLanes(
    events: readonly CalendarBoardEventNormalized[],
    rangeStart: CalendarDateString,
    rangeEnd: CalendarDateString
  ): CalendarBoardLaneSegment[] {
    const columnCount = CalendarDate.diffDays(rangeStart, rangeEnd) + 1

    if (columnCount <= 0 || events.length === 0) {
      return []
    }

    const candidates: Array<{
      event: CalendarBoardEventNormalized
      startColumn: number
      endColumn: number
      continuedStart: boolean
      continuedEnd: boolean
    }> = []

    for (const event of events) {
      if (event.endDate < rangeStart || event.startDate > rangeEnd) {
        continue
      }

      const clippedStart = event.startDate < rangeStart ? rangeStart : event.startDate
      const clippedEnd = event.endDate > rangeEnd ? rangeEnd : event.endDate
      const startColumn = CalendarDate.diffDays(rangeStart, clippedStart)
      const endColumn = CalendarDate.diffDays(rangeStart, clippedEnd)

      candidates.push({
        event,
        startColumn,
        endColumn,
        continuedStart: event.startDate < rangeStart,
        continuedEnd: event.endDate > rangeEnd
      })
    }

    candidates.sort((first, second) => {
      if (first.startColumn !== second.startColumn) {
        return first.startColumn - second.startColumn
      }

      const firstSpan = first.endColumn - first.startColumn
      const secondSpan = second.endColumn - second.startColumn

      if (firstSpan !== secondSpan) {
        return secondSpan - firstSpan
      }

      if (first.event.allDay !== second.event.allDay) {
        return first.event.allDay ? -1 : 1
      }

      return first.event.startMinutes - second.event.startMinutes
    })

    const laneEndColumns: number[] = []
    const segments: CalendarBoardLaneSegment[] = []

    for (const candidate of candidates) {
      let assignedLane = -1

      for (let laneIndex = 0; laneIndex < laneEndColumns.length; laneIndex++) {
        if (laneEndColumns[laneIndex] < candidate.startColumn) {
          assignedLane = laneIndex
          laneEndColumns[laneIndex] = candidate.endColumn
          break
        }
      }

      if (assignedLane === -1) {
        assignedLane = laneEndColumns.length
        laneEndColumns.push(candidate.endColumn)
      }

      segments.push({
        event: candidate.event,
        startColumn: candidate.startColumn,
        columnSpan: candidate.endColumn - candidate.startColumn + 1,
        lane: assignedLane,
        continuedStart: candidate.continuedStart,
        continuedEnd: candidate.continuedEnd
      })
    }

    return segments
  }

  /**
   * Computes non-overlapping side-by-side column geometry for timed events on a single day.
   * Connected overlapping clusters receive equal column widths without clipping.
   *
   * Вычисляет геометрию колонок для пересекающихся событий по времени внутри одного дня.
   * Связные группы пересекающихся событий равномерно делят ширину колонки дня.
   * @param events normalized event list / список нормализованных событий
   * @param date canonical target day ISO string / каноническая дата целевого дня
   * @returns positioned timed segments / позиционированные временные сегменты
   */
  static buildTimedColumns(
    events: readonly CalendarBoardEventNormalized[],
    date: CalendarDateString
  ): CalendarBoardTimedSegment[] {
    const raw: Array<{
      event: CalendarBoardEventNormalized
      startMinutes: number
      endMinutes: number
      continuedStart: boolean
      continuedEnd: boolean
    }> = []

    for (const event of events) {
      if (event.allDay || event.multiDay) {
        continue
      }

      if (event.startDate !== date) {
        continue
      }

      const startMinutes = Math.max(0, Math.min(MINUTES_PER_DAY - MINIMUM_TIMED_DURATION_MINUTES, event.startMinutes))
      const rawEnd = Math.max(startMinutes + MINIMUM_TIMED_DURATION_MINUTES, event.endMinutes)
      const endMinutes = Math.min(MINUTES_PER_DAY, rawEnd)

      raw.push({
        event,
        startMinutes,
        endMinutes,
        continuedStart: false,
        continuedEnd: false
      })
    }

    if (raw.length === 0) {
      return []
    }

    raw.sort((first, second) => {
      if (first.startMinutes !== second.startMinutes) {
        return first.startMinutes - second.startMinutes
      }

      return second.endMinutes - first.endMinutes
    })

    const result: CalendarBoardTimedSegment[] = []
    let cluster: typeof raw = []
    let clusterEnd = -1

    const flushCluster = (): void => {
      if (cluster.length === 0) {
        return
      }

      const columnEndTimes: number[] = []
      const placed: Array<{ item: (typeof raw)[number], columnIndex: number }> = []

      for (const item of cluster) {
        let assignedColumn = -1

        for (let columnIndex = 0; columnIndex < columnEndTimes.length; columnIndex++) {
          if (columnEndTimes[columnIndex] <= item.startMinutes) {
            assignedColumn = columnIndex
            columnEndTimes[columnIndex] = item.endMinutes
            break
          }
        }

        if (assignedColumn === -1) {
          assignedColumn = columnEndTimes.length
          columnEndTimes.push(item.endMinutes)
        }

        placed.push({ item, columnIndex: assignedColumn })
      }

      const columnCount = Math.max(1, columnEndTimes.length)

      for (const entry of placed) {
        result.push({
          event: entry.item.event,
          startMinutes: entry.item.startMinutes,
          endMinutes: entry.item.endMinutes,
          columnIndex: entry.columnIndex,
          columnCount,
          continuedStart: entry.item.continuedStart,
          continuedEnd: entry.item.continuedEnd
        })
      }

      cluster = []
      clusterEnd = -1
    }

    for (const item of raw) {
      if (cluster.length > 0 && item.startMinutes >= clusterEnd) {
        flushCluster()
      }

      cluster.push(item)
      if (item.endMinutes > clusterEnd) {
        clusterEnd = item.endMinutes
      }
    }

    flushCluster()

    return result
  }
}
