/** Canonical ISO date string in YYYY-MM-DD format / Каноническая строка даты ISO в формате YYYY-MM-DD */
export type CalendarDateString = string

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
