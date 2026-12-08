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
    const date = new Datetime(`${yearValue}-${monthValue}-01`)

    return {
      type: 'number',
      min: '1',
      max: date.getMaxDay().toString()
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
    return Array.from(
      this.getDatetime()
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
    return new Datetime(date ?? '1987-12-18T10:20:30', this.type().getByDate(), this.props.language)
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
   * Returns localized formatted date/time value.
   *
   * Возвращает локализованное форматированное значение даты/времени.
   * @param date filled date string / заполненная строка даты
   * @returns localized date/time string / локализованная строка даты/времени
   */
  getValue(date?: string): string {
    return this.getDatetime(date).locale(undefined, '2-digit')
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
    return value === '' ? '' : this.getDatetime(value).standard(false)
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
      isNaN(parsed.getTime())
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
}
