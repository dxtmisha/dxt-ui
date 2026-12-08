// ai-none

import type { GeoDate } from '@dxtmisha/functional'

import type { MaskTypeItem } from './basicTypes'
import type { MaskProps } from './props'

/** Time-based mask types / Типы масок с компонентом времени */
const MASK_TIME_TYPES: ReadonlySet<MaskTypeItem> = /* #__PURE__ */ new Set<GeoDate>([
  'full',
  'datetime',
  'time',
  'hour-minute',
  'hour',
  'minute',
  'second'
])

/** Date-only mask types / Типы масок только с компонентом даты */
const MASK_DATE_ONLY_TYPES: ReadonlySet<MaskTypeItem> = /* #__PURE__ */ new Set<GeoDate>([
  'date',
  'year',
  'year-month',
  'month',
  'day',
  'day-month'
])

/**
 * Class for defining the mask type.
 *
 * Класс для определения типа маски.
 */
export class MaskType {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   */
  constructor(
    protected readonly props: Readonly<MaskProps>
  ) {
  }

  /**
   * Returns current mask type (default: text).
   *
   * Возвращает текущий тип маски (по умолчанию: text).
   * @returns active mask type / активный тип маски
   */
  get item(): MaskTypeItem {
    return this.props.type ?? 'text'
  }

  /**
   * Is the mask currency type.
   *
   * Является ли маска валютным типом (currency).
   * @returns true if mask type is currency / true, если тип маски — currency
   */
  isCurrency(): boolean {
    return this.item === 'currency'
  }

  /**
   * Is the mask one of numeric related types (number | number-format | currency).
   *
   * Является ли маска одним из числовых типов (number | number-format | currency).
   * @returns true if mask type is numeric or currency / true, если тип маски числовой или валютный
   */
  isCurrencyOrNumber(): boolean {
    return this.isNumber() || this.isNumberFormat() || this.isCurrency()
  }

  /**
   * Is the mask one of the date (or time) input types.
   *
   * Является ли маска одним из типов для ввода даты (или времени).
   * @returns true if mask type represents date or time / true, если тип маски относится к дате или времени
   */
  isDate(): boolean {
    return this.isTime() || MASK_DATE_ONLY_TYPES.has(this.item)
  }

  /**
   * Is the mask simple number type.
   *
   * Является ли маска простым числовым типом (number).
   * @returns true if mask type is number / true, если тип маски — number
   */
  isNumber(): boolean {
    return this.item === 'number'
  }

  /**
   * Is the mask formatted number type (number-format).
   *
   * Является ли маска типом форматированного числа (number-format).
   * @returns true if mask type is number-format / true, если тип маски — number-format
   */
  isNumberFormat(): boolean {
    return this.item === 'number-format'
  }

  /**
   * Is the mask one of the time input types.
   *
   * Является ли маска одним из типов для ввода времени.
   * @returns true if mask type includes time / true, если тип маски включает время
   */
  isTime(): boolean {
    return MASK_TIME_TYPES.has(this.item)
  }

  /**
   * Returns GeoDate-compatible mask type (fallback: date).
   *
   * Возвращает тип маски, совместимый с GeoDate (если нет — date).
   * @returns GeoDate-compatible type / тип, совместимый с GeoDate
   */
  getByDate(): GeoDate {
    return this.isDate() ? (this.item as GeoDate) : 'date'
  }
}
