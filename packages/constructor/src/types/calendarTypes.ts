import type { NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { IconValue } from '../constructors/Icon'

/** Canonical ISO date string in YYYY-MM-DD format / Каноническая строка даты ISO в формате YYYY-MM-DD */
export type CalendarDateString = string

/** Parsed date and optional time-of-day parts / Разобранные части даты и необязательного времени суток */
export type CalendarDateTimeParts = {
  /** Canonical ISO date string (YYYY-MM-DD) / Каноническая строка даты ISO */
  date: CalendarDateString
  /** Minutes elapsed since local midnight (0..1439) / Минуты от полуночи (0..1439) */
  minutes?: number
  /** Whether the input carried an explicit time component / Содержал ли вход явную часть времени */
  hasTime: boolean
}

/** Supported view modes for CalendarBoard / Поддерживаемые режимы отображения CalendarBoard */
export type CalendarBoardView = 'day' | 'week' | 'month' | 'year'

/** Public event item input accepted by CalendarBoard views / Публичный входной объект события для CalendarBoard */
export type CalendarBoardEventInput = {
  /** Unique stable event identifier / Уникальный стабильный идентификатор события */
  id: NumberOrString
  /** Visible event title / Отображаемый заголовок события */
  title: string
  /** Optional secondary event description / Необязательное описание события */
  description?: string
  /** Event start date or datetime (YYYY-MM-DD, YYYY-MM-DDTHH:mm, or Date) / Начало события */
  start: NumberOrStringOrDate
  /** Optional inclusive end date or datetime / Необязательное окончание события */
  end?: NumberOrStringOrDate
  /** Forces all-day banner presentation even when times are present / Принудительный режим события на весь день */
  allDay?: boolean
  /** Optional leading icon value / Необязательная иконка события */
  icon?: IconValue
  /** Optional design-system palette name (e.g., 'red', 'purple', 'emerald') / Необязательная палитра дизайн-системы */
  palette?: string
  /** Disables interaction on this event / Отключает взаимодействие с событием */
  disabled?: boolean
  /** Arbitrary consumer metadata attached to the event / Произвольные пользовательские данные события */
  data?: unknown
}

/** Normalized canonical event descriptor used by all CalendarBoard layouts / Нормализованное описание события для всех раскладок CalendarBoard */
export type CalendarBoardEventNormalized = {
  /** Unique stable event identifier / Уникальный стабильный идентификатор события */
  id: NumberOrString
  /** Visible event title / Отображаемый заголовок события */
  title: string
  /** Optional secondary event description / Необязательное описание события */
  description?: string
  /** Canonical inclusive start date (YYYY-MM-DD) / Каноническая дата начала */
  startDate: CalendarDateString
  /** Canonical inclusive end date (YYYY-MM-DD) / Каноническая дата окончания */
  endDate: CalendarDateString
  /** Start time in minutes since midnight for timed events / Время начала в минутах от полуночи */
  startMinutes: number
  /** End time in minutes since midnight for timed events / Время окончания в минутах от полуночи */
  endMinutes: number
  /** Whether the event spans whole day(s) rather than a time slot / Событие на весь день или многодневное */
  allDay: boolean
  /** Whether the event spans across more than one calendar day / Длится ли событие более одного дня */
  multiDay: boolean
  /** Optional leading icon value / Необязательная иконка события */
  icon?: IconValue
  /** Optional palette name / Необязательное имя палитры */
  palette?: string
  /** Whether interaction is disabled / Отключено ли взаимодействие */
  disabled: boolean
  /** Original consumer event object / Исходный объект события пользователя */
  original: CalendarBoardEventInput
}

/** Positioned horizontal segment of an event inside a multi-day row (month week or timeline all-day strip) / Горизонтальный сегмент события в строке недели или полосе all-day */
export type CalendarBoardLaneSegment = {
  /** Normalized event descriptor / Нормализованное событие */
  event: CalendarBoardEventNormalized
  /** Zero-based starting column index within the row / Начальный индекс колонки (с нуля) */
  startColumn: number
  /** Number of consecutive columns spanned / Число занимаемых колонок */
  columnSpan: number
  /** Zero-based vertical stacking track index / Индекс дорожки по вертикали */
  lane: number
  /** True when the event starts before this row / True, если событие началось раньше этой строки */
  continuedStart: boolean
  /** True when the event continues beyond this row / True, если событие продолжается после этой строки */
  continuedEnd: boolean
}

/** Positioned vertical block of a timed event inside a single day column / Вертикальный блок события по времени внутри колонки дня */
export type CalendarBoardTimedSegment = {
  /** Normalized event descriptor / Нормализованное событие */
  event: CalendarBoardEventNormalized
  /** Clamped start minute within the day (0..1440) / Ограниченная минута начала в пределах дня */
  startMinutes: number
  /** Clamped end minute within the day (0..1440) / Ограниченная минута окончания в пределах дня */
  endMinutes: number
  /** Zero-based horizontal sub-column inside an overlapping cluster / Подколонка внутри группы пересекающихся событий */
  columnIndex: number
  /** Total concurrent sub-columns in the overlapping cluster / Общее число подколонок в группе пересечений */
  columnCount: number
  /** True when the event started on an earlier day / True, если событие началось ранее этого дня */
  continuedStart: boolean
  /** True when the event continues into a later day / True, если событие продолжается на следующий день */
  continuedEnd: boolean
}

/** Event payload emitted when a user activates an event item / Полезная нагрузка клика по событию */
export type CalendarBoardEventClickPayload = {
  /** Original event input object / Исходный объект события */
  event: CalendarBoardEventInput
  /** Normalized event descriptor / Нормализованное описание события */
  normalized: CalendarBoardEventNormalized
  /** Triggering DOM mouse event / Исходное DOM-событие клика */
  nativeEvent: MouseEvent
}

/** Event payload emitted when a user clicks a calendar day cell / Полезная нагрузка клика по дню календаря */
export type CalendarBoardDayClickPayload = {
  /** Canonical ISO date string / Каноническая строка даты ISO */
  date: CalendarDateString
  /** Events occurring on that day / События, приходящиеся на этот день */
  events: readonly CalendarBoardEventNormalized[]
  /** Triggering DOM mouse event / Исходное DOM-событие клика */
  nativeEvent: MouseEvent
}

/** Event payload emitted when a user clicks an hour slot in Day or Week timeline / Полезная нагрузка клика по часовому слоту */
export type CalendarBoardSlotClickPayload = {
  /** Canonical ISO date string / Каноническая строка даты ISO */
  date: CalendarDateString
  /** Hour index (0..23) / Индекс часа (0..23) */
  hour: number
  /** Minutes since midnight / Минуты от полуночи */
  minutes: number
  /** Canonical HH:mm time string / Каноническая строка времени HH:mm */
  time: string
  /** Triggering DOM mouse event / Исходное DOM-событие клика */
  nativeEvent: MouseEvent
}

/** Event payload emitted when a user clicks the "+N more" overflow button / Полезная нагрузка клика по кнопке «+N ещё» */
export type CalendarBoardMoreClickPayload = {
  /** Canonical ISO date string / Каноническая строка даты ISO */
  date: CalendarDateString
  /** All events occurring on that day / Все события этого дня */
  events: readonly CalendarBoardEventNormalized[]
  /** Triggering DOM mouse event / Исходное DOM-событие клика */
  nativeEvent: MouseEvent
}

/** Weekday header cell metadata / Метаданные ячейки заголовка дня недели */
export type CalendarWeekdayItem = {
  /** Short localized weekday label / Короткая локализованная подпись дня недели */
  label: string
  /** Full localized weekday label for accessibility / Полная локализованная подпись дня недели для доступности */
  fullLabel: string
  /** JavaScript weekday index (0 = Sunday, 6 = Saturday) / Индекс дня недели в JavaScript (0 = воскресенье, 6 = суббота) */
  weekday: number
}

/** Static grid metadata for a single calendar day / Статические метаданные сетки для одного дня календаря */
export type CalendarDayItem = {
  /** Canonical ISO date string (YYYY-MM-DD) / Каноническая строка даты ISO (YYYY-MM-DD) */
  value: CalendarDateString
  /** Day of month (1-31) / День месяца (1-31) */
  day: number
  /** One-based month number (1-12) / Номер месяца с единицы (1-12) */
  month: number
  /** Full four-digit year / Полный четырёхзначный год */
  year: number
  /** JavaScript weekday index (0 = Sunday, 6 = Saturday) / Индекс дня недели в JavaScript (0 = воскресенье, 6 = суббота) */
  weekday: number
  /** Visible day label / Отображаемая подпись дня */
  label: string
  /** Full localized date label for assistive technologies / Полная локализованная подпись даты для вспомогательных технологий */
  ariaLabel: string
  /** Whether the day belongs to an adjacent month / Принадлежит ли день соседнему месяцу */
  outside: boolean
  /** Whether the day cannot be selected / Недоступен ли день для выбора */
  disabled: boolean
  /** Whether the day matches the current date / Совпадает ли день с текущей датой */
  today: boolean
  /** Whether the day is the first column in its week row / Является ли день первым столбцом в строке недели */
  weekStart: boolean
  /** Whether the day is the last column in its week row / Является ли день последним столбцом в строке недели */
  weekEnd: boolean
  /** Whether the day is the first day of its month / Является ли день первым днём своего месяца */
  monthStart: boolean
  /** Whether the day is the last day of its month / Является ли день последним днём своего месяца */
  monthEnd: boolean
}

/** Dynamic selection, hover, and focus state for a calendar day / Динамическое состояние выбора, наведения и фокуса для дня календаря */
export type CalendarDayState = {
  /** Whether the day is selected / Выбран ли день */
  selected: boolean
  /** Whether the day is the start of the selected range / Является ли день началом выбранного диапазона */
  rangeStart: boolean
  /** Whether the day is the end of the selected range / Является ли день концом выбранного диапазона */
  rangeEnd: boolean
  /** Whether the day lies inside the selected range / Находится ли день внутри выбранного диапазона */
  inRange: boolean
  /** Whether the day lies inside the active hover preview range / Находится ли день внутри активного диапазона предпросмотра */
  inHoverRange: boolean
  /** Whether the day is the start of the active hover preview range / Является ли день началом диапазона предпросмотра */
  hoverStart: boolean
  /** Whether the day is the end of the active hover preview range / Является ли день концом диапазона предпросмотра */
  hoverEnd: boolean
  /** Whether the day currently holds roving keyboard focus / Имеет ли день текущий клавиатурный фокус */
  focused: boolean
}

/** Combined static metadata and dynamic state for a calendar day / Объединённые статические метаданные и динамическое состояние дня календаря */
export type CalendarDayView = CalendarDayItem & CalendarDayState

/** Single week row inside the calendar grid / Одна строка недели внутри сетки календаря */
export type CalendarWeekRow = {
  /** Stable key equal to the first day's ISO date / Стабильный ключ, равный дате ISO первого дня недели */
  key: CalendarDateString
  /** Seven ordered day items for the week / Семь упорядоченных элементов дней недели */
  days: CalendarDayItem[]
}

/** Slot payload for rendering a weekday header cell / Данные слота для рендеринга ячейки заголовка дня недели */
export type CalendarWeekdaySlot = {
  /** Weekday header metadata / Метаданные заголовка дня недели */
  item: CalendarWeekdayItem
}

/** Slot payload for rendering a calendar day cell / Данные слота для рендеринга ячейки дня календаря */
export type CalendarDaySlot = {
  /** Combined day metadata and interactive state / Объединённые метаданные и интерактивное состояние дня */
  item: CalendarDayView
}
