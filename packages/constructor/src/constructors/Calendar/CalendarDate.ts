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

import type { CalendarDateString, CalendarDateTimeParts } from './basicTypes'
import type { CalendarProps } from './props'

/** Matches canonical ISO date strings in YYYY-MM-DD format / Соответствует каноническим строкам даты ISO в формате YYYY-MM-DD */
const REGEXP_ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/

/** Matches ISO date with explicit time portion (YYYY-MM-DD[T ]HH:mm[:ss]) / Соответствует строке даты ISO со временем */
const REGEXP_ISO_DATETIME = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::\d{2})?/

/** Milliseconds in one UTC calendar day / Миллисекунд в одном календарном дне UTC */
const MILLISECONDS_PER_DAY = 86_400_000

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
   * Parses an ISO date, ISO datetime string, timestamp, or Date instance into canonical date and optional minutes since midnight.
   *
   * Разбирает дату ISO, дату со временем, метку времени или объект Date в каноническую дату и необязательные минуты от полуночи.
   * @param value raw date or datetime input / исходная дата или дата со временем
   * @returns parsed date/time parts or undefined / разобранные части даты и времени или undefined
   */
  static parseDateTime(value?: NumberOrStringOrDate | null): CalendarDateTimeParts | undefined {
    if (isNull(value)) {
      return undefined
    }

    if (isString(value)) {
      const trimmed = value.trim()

      if (trimmed === '') {
        return undefined
      }

      const datetimeMatch = REGEXP_ISO_DATETIME.exec(trimmed)

      if (datetimeMatch) {
        const date = this.normalize(`${datetimeMatch[1]}-${datetimeMatch[2]}-${datetimeMatch[3]}`)

        if (!date) {
          return undefined
        }

        const hours = Number(datetimeMatch[4])
        const minutes = Number(datetimeMatch[5])

        if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
          return undefined
        }

        return {
          date,
          minutes: hours * 60 + minutes,
          hasTime: true
        }
      }

      const dateOnly = this.normalize(trimmed)

      if (dateOnly) {
        return {
          date: dateOnly,
          hasTime: false
        }
      }
    }

    if (value instanceof Date) {
      if (Number.isNaN(value.getTime())) {
        return undefined
      }

      return {
        date: this.formatIsoDate(value.getFullYear(), value.getMonth() + 1, value.getDate()),
        minutes: value.getHours() * 60 + value.getMinutes(),
        hasTime: true
      }
    }

    const normalized = this.normalize(value)

    if (!normalized) {
      return undefined
    }

    return {
      date: normalized,
      hasTime: false
    }
  }

  /**
   * Shifts a canonical ISO date by a signed number of days.
   *
   * Смещает каноническую дату ISO на знаковое количество дней.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @param offset signed day delta / знаковое смещение в днях
   * @returns shifted canonical ISO date string / смещённая каноническая дата ISO
   */
  static addDays(date: CalendarDateString, offset: number): CalendarDateString {
    const [year, month, day] = this.parseYearMonthDay(date)
    const shifted = new Date(year, month - 1, day + offset)

    return this.formatIsoDate(
      shifted.getFullYear(),
      shifted.getMonth() + 1,
      shifted.getDate()
    )
  }

  /**
   * Shifts a canonical ISO date by a signed number of months.
   * Aligns to the first day of the month unless preserveDay is true (clamping overflow days to the month's last day).
   *
   * Смещает каноническую дату ISO на знаковое число месяцев.
   * Выравнивает на первое число месяца, если preserveDay не задан (при preserveDay ограничивает день последним числом месяца).
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @param offset signed month delta / знаковое смещение в месяцах
   * @param preserveDay whether to keep the original day clamped to month length / сохранять ли день месяца с ограничением по длине месяца
   * @returns shifted canonical ISO date string / смещённая каноническая дата ISO
   */
  static addMonths(
    date: CalendarDateString,
    offset: number,
    preserveDay: boolean = false
  ): CalendarDateString {
    const [year, month, day] = this.parseYearMonthDay(date)
    const zeroBased = year * 12 + (month - 1) + offset
    const targetYear = Math.floor(zeroBased / 12)
    const targetMonth = zeroBased - targetYear * 12 + 1

    if (!preserveDay) {
      return this.formatIsoDate(targetYear, targetMonth, 1)
    }

    const maxDay = new Date(targetYear, targetMonth, 0).getDate()
    return this.formatIsoDate(targetYear, targetMonth, Math.min(day, maxDay))
  }

  /**
   * Shifts a canonical ISO date by a signed number of years, clamping February 29 to February 28 on non-leap years.
   *
   * Смещает каноническую дату ISO на знаковое число лет, ограничивая 29 февраля до 28 февраля в невисокосном году.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @param offset signed year delta / знаковое смещение в годах
   * @returns shifted canonical ISO date string / смещённая каноническая дата ISO
   */
  static addYears(date: CalendarDateString, offset: number): CalendarDateString {
    const [year, month, day] = this.parseYearMonthDay(date)
    const targetYear = year + offset
    const maxDay = new Date(targetYear, month, 0).getDate()

    return this.formatIsoDate(targetYear, month, Math.min(day, maxDay))
  }

  /**
   * Computes exact signed calendar day difference (target - origin) safely across DST transitions.
   *
   * Вычисляет точную знаковую разницу в календарных днях (target - origin) безопасно к переходу на летнее время.
   * @param origin starting ISO date / начальная дата ISO
   * @param target ending ISO date / конечная дата ISO
   * @returns signed day count / знаковое число дней
   */
  static diffDays(origin: CalendarDateString, target: CalendarDateString): number {
    const [originYear, originMonth, originDay] = this.parseYearMonthDay(origin)
    const [targetYear, targetMonth, targetDay] = this.parseYearMonthDay(target)
    const originUtc = Date.UTC(originYear, originMonth - 1, originDay)
    const targetUtc = Date.UTC(targetYear, targetMonth - 1, targetDay)

    return Math.round((targetUtc - originUtc) / MILLISECONDS_PER_DAY)
  }

  /**
   * Returns the canonical ISO date aligned to the first day of its month (YYYY-MM-01).
   *
   * Возвращает каноническую дату ISO, выровненную на первое число месяца (YYYY-MM-01).
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns first day of month ISO string / строка первого дня месяца
   */
  static getMonthStart(date: CalendarDateString): CalendarDateString {
    const [year, month] = this.parseYearMonthDay(date)

    return this.formatIsoDate(year, month, 1)
  }

  /**
   * Returns the canonical ISO date of the first day of the week containing the given date.
   *
   * Возвращает каноническую дату ISO первого дня недели, содержащей указанную дату.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @param firstDayOfWeek week start day code (0 = Sunday, 1 = Monday, 5 = Friday, 6 = Saturday) / код первого дня недели
   * @returns canonical ISO date of week start / каноническая дата начала недели
   */
  static getWeekStart(date: CalendarDateString, firstDayOfWeek: GeoFirstDay): CalendarDateString {
    const [year, month, day] = this.parseYearMonthDay(date)
    const weekday = new Date(year, month - 1, day).getDay()
    const delta = (weekday - firstDayOfWeek + 7) % 7

    return this.addDays(date, -delta)
  }

  /**
   * Formats minutes since midnight (0..1439) into a compact localized time label.
   *
   * Форматирует минуты от полуночи (0..1439) в компактную локализованную метку времени.
   * @param minutes minutes since midnight / минуты от полуночи
   * @param locale optional BCP 47 locale identifier / необязательный идентификатор локали BCP 47
   * @returns formatted time string / отформатированная строка времени
   */
  static formatTime(minutes: number, locale?: string): string {
    const clamped = Math.max(0, Math.min(1439, Math.trunc(minutes)))
    const hours = Math.floor(clamped / 60)
    const mins = clamped % 60
    const fallback = `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`

    if (
      !locale
      || typeof Intl === 'undefined'
      || typeof Intl.DateTimeFormat === 'undefined'
    ) {
      return fallback
    }

    try {
      const sample = new Date(2000, 0, 1, hours, mins, 0, 0)
      return new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit'
      }).format(sample)
    } catch {
      return fallback
    }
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

    return new Datetime(undefined, 'date', this.locale).standard()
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

    return new Datetime(undefined, 'date', this.locale).standard()
  })

  /** Localized label for the currently displayed month and year / Локализованная подпись отображаемого месяца и года */
  readonly monthLabel = computed<string>(() => {
    const firstOfMonth = CalendarDate.formatIsoDate(this.viewYear, this.viewMonth, 1)

    return new Datetime(firstOfMonth, 'year-month', this.locale)
      .locale('year-month', 'long')
  })

  /** Resolved first day of the week code (0 = Sunday, 1 = Monday, 5 = Friday, 6 = Saturday) / Определённый код первого дня недели */
  readonly firstDayOfWeek = computed<GeoFirstDay>(() => {
    if (this.props.firstDayOfWeek !== undefined) {
      return this.props.firstDayOfWeek
    }

    const firstOfMonth = CalendarDate.formatIsoDate(this.viewYear, this.viewMonth, 1)

    return new Datetime(firstOfMonth, 'date', this.locale).getFirstDayCode()
  })

  /** Active BCP 47 locale identifier / Активный идентификатор локали BCP 47 */
  get locale(): string {
    return this.props.locale || GeoRef.getLocation().value
  }

  /** Normalized minimum selectable date / Нормализованная минимальная доступная дата */
  get minDate(): CalendarDateString | undefined {
    return CalendarDate.normalize(this.props.min)
  }

  /** Normalized maximum selectable date / Нормализованная максимальная доступная дата */
  get maxDate(): CalendarDateString | undefined {
    return CalendarDate.normalize(this.props.max)
  }

  /** Currently displayed full year / Отображаемый полный год */
  get viewYear(): number {
    return CalendarDate.parseYearMonthDay(this.anchorDate.value)[0]
  }

  /** Currently displayed 1-based month (1-12) / Отображаемый месяц с единицы (1-12) */
  get viewMonth(): number {
    return CalendarDate.parseYearMonthDay(this.anchorDate.value)[1]
  }

  /**
   * Checks whether a canonical ISO date is disabled by min/max bounds or disabledDates.
   *
   * Проверяет, отключена ли каноническая дата ISO ограничениями min/max или disabledDates.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if date is disabled / true, если дата отключена
   */
  isDateDisabled(date: CalendarDateString): boolean {
    const minDate = this.minDate

    if (minDate && date < minDate) {
      return true
    }

    const maxDate = this.maxDate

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
    return new Datetime(date, 'date', this.locale)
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
