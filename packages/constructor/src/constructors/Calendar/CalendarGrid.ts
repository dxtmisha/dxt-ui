import { computed } from 'vue'

import { CalendarDate } from './CalendarDate'

import type {
  CalendarDateString,
  CalendarDayItem,
  CalendarWeekRow
} from './basicTypes'
import type { CalendarProps } from './props'

/**
 * Generates calendar month grid rows with fast O(1) date lookup maps.
 *
 * Генерирует строки сетки месяца с быстрыми картами поиска дат O(1).
 */
export class CalendarGrid {
  /**
   * Constructor for CalendarGrid.
   *
   * Конструктор для CalendarGrid.
   * @param props calendar component properties / свойства компонента календаря
   * @param date getter returning the CalendarDate helper / функция, возвращающая помощник CalendarDate
   */
  constructor(
    protected readonly props: Readonly<CalendarProps>,
    protected readonly date: () => CalendarDate
  ) { }

  /** Matrix of week rows for the currently displayed month / Матрица строк недель для отображаемого месяца */
  readonly weeks = computed<CalendarWeekRow[]>(() => {
    const dateHelper = this.date()
    const year = dateHelper.viewYear.value
    const month = dateHelper.viewMonth.value
    const locale = dateHelper.locale.value
    const firstDayOfWeek = dateHelper.firstDayOfWeek.value
    const showOutsideDays = this.props.showOutsideDays !== false
    const allowOutsideSelection = Boolean(this.props.allowOutsideSelection)

    const firstDateOfMonth = new Date(year, month - 1, 1)
    const leadingDays = (firstDateOfMonth.getDay() - firstDayOfWeek + 7) % 7
    const daysInMonth = new Date(year, month, 0).getDate()
    const weekCount = this.props.fixedWeeks
      ? 6
      : Math.ceil((leadingDays + daysInMonth) / 7)

    const labelFormatter = this.createDateLabelFormatter(locale)
    const rows: CalendarWeekRow[] = []
    let offset = 0

    for (let weekIndex = 0; weekIndex < weekCount; weekIndex++) {
      const days: CalendarDayItem[] = []

      for (let columnIndex = 0; columnIndex < 7; columnIndex++) {
        const cellDate = new Date(year, month - 1, 1 - leadingDays + offset)
        const cellYear = cellDate.getFullYear()
        const cellMonth = cellDate.getMonth() + 1
        const cellDay = cellDate.getDate()
        const weekday = cellDate.getDay()
        const isoDate = CalendarDate.formatIsoDate(cellYear, cellMonth, cellDay)
        const outside = cellYear !== year || cellMonth !== month
        const disabled = dateHelper.isDateDisabled(isoDate)
          || (outside && (!showOutsideDays || !allowOutsideSelection))
        const daysInCellMonth = new Date(cellYear, cellMonth, 0).getDate()
        const ariaLabel = labelFormatter
          ? labelFormatter.format(cellDate)
          : isoDate

        days.push({
          value: isoDate,
          day: cellDay,
          month: cellMonth,
          year: cellYear,
          weekday,
          label: String(cellDay),
          ariaLabel,
          outside,
          disabled,
          today: dateHelper.isToday(isoDate),
          weekStart: columnIndex === 0,
          weekEnd: columnIndex === 6,
          monthStart: cellDay === 1,
          monthEnd: cellDay === daysInCellMonth
        })

        offset++
      }

      rows.push({
        key: days[0].value,
        days
      })
    }

    return rows
  })

  /** Flattened array of all day items in the displayed grid / Плоский массив всех элементов дней в отображаемой сетке */
  readonly days = computed<CalendarDayItem[]>(() => {
    const list: CalendarDayItem[] = []

    for (const week of this.weeks.value) {
      for (const day of week.days) {
        list.push(day)
      }
    }

    return list
  })

  /** O(1) lookup map from ISO date string to day item / Карта поиска O(1) от строки даты ISO к элементу дня */
  readonly dayMap = computed<ReadonlyMap<CalendarDateString, CalendarDayItem>>(() => {
    const map = new Map<CalendarDateString, CalendarDayItem>()

    for (const day of this.days.value) {
      map.set(day.value, day)
    }

    return map
  })

  /**
   * Returns the day metadata item for the given ISO date if present in the current grid.
   *
   * Возвращает объект метаданных дня для указанной даты ISO, если он присутствует в текущей сетке.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns day item or undefined / элемент дня или undefined
   */
  getDay(date?: CalendarDateString): CalendarDayItem | undefined {
    if (!date) {
      return undefined
    }

    return this.dayMap.value.get(date)
  }

  /**
   * Returns the first selectable day item, preferring days inside the displayed month.
   *
   * Возвращает первый доступный для выбора день, предпочитая дни внутри отображаемого месяца.
   * @returns selectable day item or undefined / доступный для выбора элемент дня или undefined
   */
  getFirstSelectableDay(): CalendarDayItem | undefined {
    let fallback: CalendarDayItem | undefined

    for (const day of this.days.value) {
      if (!day.disabled) {
        if (!day.outside) {
          return day
        }

        if (!fallback) {
          fallback = day
        }
      }
    }

    return fallback
  }

  /**
   * Creates a single Intl.DateTimeFormat instance for full accessible day labels.
   *
   * Создаёт единый экземпляр Intl.DateTimeFormat для полных доступных подписей дней.
   * @param locale BCP 47 locale identifier / идентификатор локали BCP 47
   * @returns formatter instance or undefined / экземпляр форматтера или undefined
   */
  protected createDateLabelFormatter(locale: string): Intl.DateTimeFormat | undefined {
    if (
      typeof Intl === 'undefined'
      || typeof Intl.DateTimeFormat === 'undefined'
    ) {
      return undefined
    }

    try {
      return new Intl.DateTimeFormat(locale, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return undefined
    }
  }
}
