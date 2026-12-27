import type { ConstrBind } from '@dxtmisha/functional'

import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardMoreClickPayload,
  CalendarDateString,
  CalendarDayItem,
  CalendarWeekRow
} from '../../types/calendarTypes'
import type { CalendarBoardMonthProps } from './props'

/** Per-week computed layout containing day cells, visible event lane segments, and overflow counts / Вычисленная раскладка недели */
export type CalendarBoardMonthWeekLayout = {
  /** Week row metadata from CalendarGrid / Данные строки недели из CalendarGrid */
  week: CalendarWeekRow
  /** Visible multi-day and single-day event segments packed into lanes / Видимые сегменты событий по дорожкам */
  visibleSegments: readonly CalendarBoardLaneSegment[]
  /** Number of visible horizontal lanes occupied in this week / Число занятых видимых дорожек в неделе */
  visibleLaneCount: number
  /** Per-column hidden overflow event count (length 7) / Число скрытых событий по каждой колонке (длина 7) */
  hiddenCounts: readonly number[]
}

/** Slot payload for customizing a day cell header / Данные слота кастомизации заголовка ячейки дня */
export type CalendarBoardMonthDayHeaderSlot = {
  /** Static day metadata / Метаданные дня */
  day: CalendarDayItem
  /** Formatted header label (e.g. '1 Dec' or '15') / Отформатированная подпись дня */
  label: string
  /** Events active on this day / События этого дня */
  events: readonly CalendarBoardEventNormalized[]
}

/** Slot payload for customizing an event item rendering / Данные слота кастомизации элемента события */
export type CalendarBoardMonthEventSlot = {
  /** Normalized event descriptor / Нормализованное описание события */
  event: CalendarBoardEventNormalized
  /** Lane segment positioning metadata (undefined inside overflow popover) / Метаданные сегмента дорожки */
  segment?: CalendarBoardLaneSegment
}

/** Slot payload for extra content inside a day cell / Данные слота дополнительного содержимого ячейки дня */
export type CalendarBoardMonthDayExtraSlot = {
  /** Static day metadata / Метаданные дня */
  day: CalendarDayItem
  /** Events active on this day / События этого дня */
  events: readonly CalendarBoardEventNormalized[]
}

/** Slot payload for customizing the overflow popover body / Данные слота кастомизации попапа переполнения */
export type CalendarBoardMonthMorePopoverSlot = {
  /** Target day metadata / Метаданные дня */
  day: CalendarDayItem
  /** All events on that day / Все события этого дня */
  events: readonly CalendarBoardEventNormalized[]
  /** Closes the overflow popover / Закрывает попап переполнения */
  close: () => void
}

/** Component map for including CalendarBoardMonth / Карта компонентов для подключения CalendarBoardMonth */
export type CalendarBoardMonthComponentInclude = {
  /** CalendarBoardMonth component configuration / Конфигурация компонента CalendarBoardMonth */
  calendarBoardMonth?: object
}

/**
 * Shared parent properties forwarded to an embedded CalendarBoardMonth component.
 *
 * Общие свойства родителя, передаваемые во встроенный CalendarBoardMonth.
 * @template CalendarBoardMonth CalendarBoardMonth props contract / контракт свойств CalendarBoardMonth
 */
export type CalendarBoardMonthPropsInclude<
  CalendarBoardMonth extends CalendarBoardMonthProps = CalendarBoardMonthProps
> = {
  /** Additional attributes forwarded to CalendarBoardMonth / Дополнительные атрибуты для CalendarBoardMonth */
  monthAttrs?: ConstrBind<CalendarBoardMonth>
}

export type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardMoreClickPayload,
  CalendarDateString
}
