import { computed, type Ref } from 'vue'
import {
  Datetime,
  type GeoFirstDay,
  GeoRef,
  isArray,
  isFunction,
  isNull,
  isString,
  type NumberOrStringOrDate
} from '@dxtmisha/functional'

import type { CalendarDateString } from './basicTypes'
import type { CalendarProps } from './props'

/** Matches canonical ISO date strings in YYYY-MM-DD format / Соответствует каноническим строкам даты ISO в формате YYYY-MM-DD */
const REGEXP_ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/

/**
 * Date normalization, range constraints, locale resolution, and calendar month helpers.
 *
 * Нормализация дат, ограничения диапазона, определение локали и помощники календарного месяца.
 */
export class CalendarDate {
  /**
   * Formats numeric year, 1-based month, and day into canonical YYYY-MM-DD string.
   *
   * Форматирует числовой год, месяц (1-12) и день в каноническую строку YYYY-MM-DD.
   * @param year full four-digit year / полный четырёхзначный год
   * @param month one-based month number (1-12) / номер месяца с единицы (1-12)
   * @param day day of month (1-31) / день месяца (1-31)
   * @returns canonical ISO date string / каноническая строка даты ISO
   */
  static formatIsoDate(year: number, month: number, day: number): CalendarDateString {
    const yearText = String(year).padStart(4, '0')
    const monthText = String(month).padStart(2, '0')
    const dayText = String(day).padStart(2, '0')

    return `${yearText}-${monthText}-${dayText}`
  }

  /**
   * Normalizes supported date inputs into a canonical YYYY-MM-DD string.
   * Rejects impossible calendar dates (such as 2026-02-31) and blank inputs.
   *
   * Нормализует поддерживаемые форматы даты в каноническую строку YYYY-MM-DD.
   * Отклоняет невозможные календарные даты (например, 2026-02-31) и пустые значения.
   * @param value raw date value / исходное значение даты
   * @returns normalized ISO date string or undefined / нормализованная строка даты ISO или undefined
   */
  static normalize(value?: NumberOrStringOrDate | null): CalendarDateString | undefined {
    if (isNull(value)) {
      return undefined
    }

    if (isString(value)) {
      const trimmed = value.trim()

      if (trimmed === '') {
        return undefined
      }

      const match = REGEXP_ISO_DATE.exec(trimmed)

      if (match) {
        const year = Number(match[1])
        const month = Number(match[2])
        const day = Number(match[3])
        const candidate = new Date(year, month - 1, day)

        if (
          candidate.getFullYear() !== year
          || candidate.getMonth() !== month - 1
          || candidate.getDate() !== day
        ) {
          return undefined
        }

        return this.formatIsoDate(year, month, day)
      }
    }

    const datetime = new Datetime(value, 'date')

    if (Number.isNaN(datetime.getDate().getTime())) {
      return undefined
    }

    return datetime.standard()
  }

  /**
   * Parses a canonical YYYY-MM-DD string into numeric year, 1-based month, and day.
   *
   * Разбирает каноническую строку YYYY-MM-DD на числовые год, месяц (1-12) и день.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns tuple of [year, month, day] / кортеж [год, месяц, день]
   */
  static parseYearMonthDay(date: CalendarDateString): readonly [number, number, number] {
    const match = REGEXP_ISO_DATE.exec(date)

    if (!match) {
      return [2000, 1, 1]
    }

    return [Number(match[1]), Number(match[2]), Number(match[3])]
  }

  /**
   * Constructor for CalendarDate.
   *
   * Конструктор для CalendarDate.
   * @param props calendar component properties / свойства компонента календаря
   * @param isMounted client mount state ref for SSR-safe default today / реактивный флаг монтирования для SSR-безопасной текущей даты
   */
  constructor(
    protected readonly props: Readonly<CalendarProps>,
    protected readonly isMounted?: Readonly<Ref<boolean>>
  ) { }

  /** Active BCP 47 locale identifier / Активный идентификатор локали BCP 47 */
  readonly locale = computed<string>(() => {
    return this.props.locale || GeoRef.getLocation().value
  })

  /** Normalized minimum selectable date / Нормализованная минимальная доступная дата */
  readonly minDate = computed<CalendarDateString | undefined>(() => {
    return CalendarDate.normalize(this.props.min)
  })

  /** Normalized maximum selectable date / Нормализованная максимальная доступная дата */
  readonly maxDate = computed<CalendarDateString | undefined>(() => {
    return CalendarDate.normalize(this.props.max)
  })

  /** Fast lookup set of explicitly disabled dates / Быстрое множество явно отключённых дат */
  readonly disabledSet = computed<ReadonlySet<CalendarDateString> | undefined>(() => {
    const disabledDates = this.props.disabledDates

    if (!Array.isArray(disabledDates)) {
      return undefined
    }

    const dates = new Set<CalendarDateString>()

    for (const entry of disabledDates) {
      const normalized = CalendarDate.normalize(entry)

      if (normalized) {
        dates.add(normalized)
      }
    }

    return dates
  })

  /** Normalized today date string (undefined during SSR when not explicitly provided) / Нормализованная строка сегодняшней даты (undefined в SSR без явного задания) */
  readonly todayDate = computed<CalendarDateString | undefined>(() => {
    if (this.props.showToday === false) {
      return undefined
    }

    if (this.props.today !== undefined) {
      return CalendarDate.normalize(this.props.today)
    }

    if (this.isMounted && !this.isMounted.value) {
      return undefined
    }

    return new Datetime(undefined, 'date', this.locale.value).standard()
  })

  /** Canonical anchor date determining the visible month / Каноническая опорная дата, определяющая отображаемый месяц */
  readonly anchorDate = computed<CalendarDateString>(() => {
    const viewDate = CalendarDate.normalize(this.props.viewDate)

    if (viewDate) {
      return viewDate
    }

    const selectedDate = this.getFirstSelectedDate()

    if (selectedDate) {
      return selectedDate
    }

    const todayOverride = CalendarDate.normalize(this.props.today)

    if (todayOverride) {
      return todayOverride
    }

    return new Datetime(undefined, 'date', this.locale.value).standard()
  })

  /** Currently displayed full year / Отображаемый полный год */
  readonly viewYear = computed<number>(() => {
    return CalendarDate.parseYearMonthDay(this.anchorDate.value)[0]
  })

  /** Currently displayed 1-based month (1-12) / Отображаемый месяц с единицы (1-12) */
  readonly viewMonth = computed<number>(() => {
    return CalendarDate.parseYearMonthDay(this.anchorDate.value)[1]
  })

  /** Localized label for the currently displayed month and year / Локализованная подпись отображаемого месяца и года */
  readonly monthLabel = computed<string>(() => {
    const firstOfMonth = CalendarDate.formatIsoDate(this.viewYear.value, this.viewMonth.value, 1)

    return new Datetime(firstOfMonth, 'year-month', this.locale.value)
      .locale('year-month', 'long')
  })

  /** Resolved first day of the week code (0 = Sunday, 1 = Monday, 5 = Friday, 6 = Saturday) / Определённый код первого дня недели */
  readonly firstDayOfWeek = computed<GeoFirstDay>(() => {
    if (this.props.firstDayOfWeek !== undefined) {
      return this.props.firstDayOfWeek
    }

    const firstOfMonth = CalendarDate.formatIsoDate(this.viewYear.value, this.viewMonth.value, 1)

    return new Datetime(firstOfMonth, 'date', this.locale.value).getFirstDayCode()
  })

  /**
   * Checks whether a canonical ISO date is disabled by min/max bounds or disabledDates.
   *
   * Проверяет, отключена ли каноническая дата ISO ограничениями min/max или disabledDates.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if date is disabled / true, если дата отключена
   */
  isDateDisabled(date: CalendarDateString): boolean {
    const minDate = this.minDate.value

    if (minDate && date < minDate) {
      return true
    }

    const maxDate = this.maxDate.value

    if (maxDate && date > maxDate) {
      return true
    }

    const disabledSet = this.disabledSet.value

    if (disabledSet && disabledSet.has(date)) {
      return true
    }

    if (isFunction(this.props.disabledDates)) {
      return Boolean(this.props.disabledDates(date))
    }

    return false
  }

  /**
   * Checks whether a canonical ISO date matches the active today date.
   *
   * Проверяет, совпадает ли каноническая дата ISO с активной сегодняшней датой.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if date is today / true, если дата является сегодняшней
   */
  isToday(date: CalendarDateString): boolean {
    const todayDate = this.todayDate.value

    return Boolean(todayDate && todayDate === date)
  }

  /**
   * Creates a Datetime instance bound to the active locale for the specified ISO date.
   *
   * Создаёт экземпляр Datetime с активной локалью для указанной даты ISO.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns Datetime instance / экземпляр Datetime
   */
  getDatetime(date: CalendarDateString): Datetime {
    return new Datetime(date, 'date', this.locale.value)
  }

  /**
   * Extracts the first valid normalized date from the active model/value prop.
   *
   * Извлекает первую допустимую нормализованную дату из активного свойства modelValue/value.
   * @returns normalized ISO date string or undefined / нормализованная строка даты ISO или undefined
   */
  protected getFirstSelectedDate(): CalendarDateString | undefined {
    const rawValue = this.props.modelValue ?? this.props.value

    if (isArray(rawValue)) {
      for (const entry of rawValue) {
        const normalized = CalendarDate.normalize(entry)

        if (normalized) {
          return normalized
        }
      }

      return undefined
    }

    return CalendarDate.normalize(rawValue)
  }
}
