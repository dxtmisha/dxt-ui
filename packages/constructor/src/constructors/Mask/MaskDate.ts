// ai-none

import { Datetime, isObjectNotArray } from '@dxtmisha/functional'

import type { MaskType } from './MaskType'

import type { FieldMasks, FieldPatternElement, FieldPatternList } from '../../types/fieldTypes'
import type { MaskProps } from './props'

/** Validation pattern rules for date and time groups / Правила шаблонов валидации для групп даты и времени */
const PATTERN_FOR_DATE: FieldPatternList = {
  Y: '[0-9]{4}',
  M: {
    type: 'number',
    min: '1',
    max: '12'
  },
  D: (item?: FieldMasks): FieldPatternElement => {
    const rawYear = item?.Y?.value
    const yearValue = rawYear && /^\d{4}$/.test(rawYear) ? rawYear : '2000'
    const monthNumber = Number(item?.M?.value)
    const monthValue = Number.isInteger(monthNumber) && monthNumber >= 1 && monthNumber <= 12
      ? String(monthNumber).padStart(2, '0')
      : '01'
    const date = new Date(0)
    date.setUTCFullYear(Number(yearValue), Number(monthValue), 0)

    return {
      type: 'number',
      min: '1',
      max: date.getUTCDate().toString()
    }
  },
  h: {
    type: 'number',
    min: '0',
    max: '23'
  },
  m: {
    type: 'number',
    min: '0',
    max: '59'
  },
  s: {
    type: 'number',
    min: '0',
    max: '59'
  }
}
/** Maps Intl date/time part types to mask group tokens / Сопоставляет типы частей даты/времени Intl токенам групп маски */
const PART_MASK_MAP: ReadonlyMap<Intl.DateTimeFormatPartTypes, string> = /* #__PURE__ */ new Map<Intl.DateTimeFormatPartTypes, string>([
  ['year', 'YYYY'],
  ['month', 'MM'],
  ['day', 'DD'],
  ['hour', 'hh'],
  ['minute', 'mm'],
  ['second', 'ss']
])
/** Matches canonical two-digit short GeoDate values / Соответствует каноническим двузначным коротким значениям GeoDate */
const REGEXP_SHORT_TWO_DIGITS = /^\d{2}$/
/** Matches canonical day-month standard values (`MM-DD`) / Соответствует каноническим стандартным значениям дня и месяца (`MM-DD`) */
const REGEXP_SHORT_DAY_MONTH = /^\d{2}-\d{2}$/
/** Display placeholder characters for date and time groups / Символы-плейсхолдеры отображения для групп даты и времени */
const VIEW_LIST: ReadonlyMap<string, string> = /* #__PURE__ */ new Map<string, string>([
  ['Y', 'y'],
  ['M', 'm'],
  ['D', 'd'],
  ['h', 'h'],
  ['m', 'm'],
  ['s', 's']
])

/**
 * Class for working with date/time masks (date, datetime, time etc.).
 *
 * Класс для работы с масками даты/времени (date, datetime, time и т.п.).
 */
export class MaskDate {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param type mask type helper / объект помощник типа маски
   */
  constructor(
    protected readonly props: Readonly<MaskProps>,
    protected readonly type: () => MaskType
  ) {
  }

  /** Mask template for current date type / Шаблон маски для текущего типа даты */
  get mask(): string[] {
    const datetime = this.getDatetime()
    const parts = datetime.localeToParts(undefined, '2-digit')

    if (parts.length > 0) {
      return parts.flatMap(part => Array.from(PART_MASK_MAP.get(part.type) ?? part.value))
    }

    return Array.from(
      datetime
        .locale(undefined, '2-digit')
        .replace('1987', 'YYYY')
        .replace('12', 'MM')
        .replace('18', 'DD')
        .replace('10', 'hh')
        .replace('20', 'mm')
        .replace('30', 'ss')
    )
  }

  /**
   * Returns base Datetime helper for given value (or default stub).
   *
   * Возвращает базовый помощник Datetime для значения (или дефолтный шаблон).
   * @param date filled date string / заполненная строка даты
   * @returns Datetime instance / экземпляр Datetime
   */
  getDatetime(date?: string): Datetime {
    return new Datetime(
      this.normalizeDateInput(date) ?? '1987-12-18T10:20:30',
      this.type().getByDate(),
      this.props.language
    )
      .setHour24(true)
  }

  /**
   * Returns validation patterns object for date/time parts.
   *
   * Возвращает объект паттернов валидации для частей даты/времени.
   * @returns date and time validation patterns / паттерны валидации даты и времени
   */
  getPattern(): FieldPatternList {
    const patterns: FieldPatternList = {}

    for (const [key, value] of Object.entries(PATTERN_FOR_DATE)) {
      patterns[key] = isObjectNotArray(value) ? { ...value } : value
    }

    return patterns
  }

  /**
   * Returns list of date-only group symbols.
   *
   * Возвращает список символов для даты.
   * @returns list of date symbols / список символов даты
   */
  getSpecialDate(): string[] {
    return ['Y', 'M', 'D']
  }

  /**
   * Returns list of full date-time group symbols.
   *
   * Возвращает список символов для даты и времени.
   * @returns list of date and time symbols / список символов даты и времени
   */
  getSpecialFull(): string[] {
    return [...this.getSpecialDate(), 'h', 'm', 's']
  }

  /**
   * Returns localized formatted date/time value in ASCII Gregorian tokens matching the mask layout.
   *
   * Возвращает локализованное значение даты/времени в ASCII-григорианских числах, соответствующих порядку полей маски.
   * @param date filled date string / заполненная строка даты
   * @returns localized date/time string / локализованная строка даты/времени
   */
  getValue(date?: string): string {
    const datetime = this.getDatetime(date)
    const parsed = datetime.getDate()
    const parts = datetime.localeToParts(undefined, '2-digit')

    if (parts.length > 0 && !Number.isNaN(parsed.getTime())) {
      const valueMap: ReadonlyMap<Intl.DateTimeFormatPartTypes, string> = new Map<Intl.DateTimeFormatPartTypes, string>([
        ['year', String(parsed.getFullYear()).padStart(4, '0')],
        ['month', String(parsed.getMonth() + 1).padStart(2, '0')],
        ['day', String(parsed.getDate()).padStart(2, '0')],
        ['hour', String(parsed.getHours()).padStart(2, '0')],
        ['minute', String(parsed.getMinutes()).padStart(2, '0')],
        ['second', String(parsed.getSeconds()).padStart(2, '0')]
      ])

      return parts.map(part => valueMap.get(part.type) ?? part.value).join('')
    }

    return datetime.locale(undefined, '2-digit')
  }

  /**
   * Returns standardized (ISO-like) date/time value or empty if invalid.
   *
   * Возвращает стандартизированное (похоже на ISO) значение или пустую строку при невалидности.
   * @param date masks data grouped by parts / данные масок, сгруппированные по частям
   * @returns standardized date/time string / стандартизированная строка даты/времени
   */
  getValueStandard(date: FieldMasks): string {
    const value = this.getValueStandardFull(date)

    if (value === '') {
      return ''
    }

    const [datePart = '', timePart = ''] = value.split('T')
    const [year = '', month = '', day = ''] = datePart.split('-')
    const [hour = '', minute = '', second = ''] = timePart.split(':')

    switch (this.type().getByDate()) {
      case 'full':
        return `${year}-${month}-${day}T${hour}:${minute}:${second}`
      case 'datetime':
        return `${year}-${month}-${day}T${hour}:${minute}:00`
      case 'date':
        return `${year}-${month}-${day}`
      case 'year-month':
        return `${year}-${month}`
      case 'year':
        return year
      case 'month':
        return month
      case 'day':
        return day
      case 'day-month':
        return `${month}-${day}`
      case 'time':
        return `${hour}:${minute}:${second}`
      case 'hour-minute':
        return `${hour}:${minute}`
      case 'hour':
        return hour
      case 'minute':
        return minute
      case 'second':
        return second
      default:
        return value
    }
  }

  /**
   * Returns full raw date/time string assembled from groups (or empty if invalid).
   *
   * Возвращает полную «сырую» строку даты/времени, собранную из групп (или пустую строку, если невалидно).
   * @param date masks data grouped by parts / данные масок, сгруппированные по частям
   * @returns ISO-formatted raw date/time string or empty string / сырая ISO-строка даты/времени или пустая строка
   */
  getValueStandardFull(date: FieldMasks): string {
    const year = date?.Y?.value || '2000'
    const month = date?.M?.value || '01'
    const day = date?.D?.value || '01'
    const hour = date?.h?.value || '00'
    const minute = date?.m?.value || '00'
    const second = date?.s?.value || '00'
    const value = `${year}-${month}-${day}T${hour}:${minute}:${second}`
    const parsed = new Date(`${value}Z`)

    if (
      Number.isNaN(parsed.getTime())
      || parsed.getUTCFullYear() !== Number(year)
      || parsed.getUTCMonth() + 1 !== Number(month)
      || parsed.getUTCDate() !== Number(day)
      || parsed.getUTCHours() !== Number(hour)
      || parsed.getUTCMinutes() !== Number(minute)
      || parsed.getUTCSeconds() !== Number(second)
    ) {
      return ''
    }

    return value
  }

  /**
   * Returns display symbol for group.
   *
   * Возвращает отображаемый символ для группы.
   * @param groupName group name / название группы
   * @returns display placeholder symbol or undefined / отображаемый символ-плейсхолдер или undefined
   */
  getView(groupName: string): string | undefined {
    return VIEW_LIST.get(groupName)
  }

  /**
   * Normalizes canonical short GeoDate values (`MM`, `DD`, `MM-DD`, `hh`, `mm`, `ss`) into full ISO-like strings.
   *
   * Нормализует канонические короткие значения GeoDate (`MM`, `DD`, `MM-DD`, `hh`, `mm`, `ss`) в полные ISO-подобные строки.
   * @param date input date string / входная строка даты
   * @returns normalized date string / нормализованная строка даты
   */
  protected normalizeDateInput(date?: string): string | undefined {
    if (!date) {
      return date
    }

    const trimmed = date.trim()
    const type = this.type().getByDate()

    if (REGEXP_SHORT_TWO_DIGITS.test(trimmed)) {
      switch (type) {
        case 'month':
          return `2000-${trimmed}-01`
        case 'day':
          return `2000-01-${trimmed}`
        case 'hour':
          return `2000-01-01T${trimmed}:00:00`
        case 'minute':
          return `2000-01-01T00:${trimmed}:00`
        case 'second':
          return `2000-01-01T00:00:${trimmed}`
      }
    }

    if (
      type === 'day-month'
      && REGEXP_SHORT_DAY_MONTH.test(trimmed)
    ) {
      return `2000-${trimmed}`
    }

    return date
  }
}
