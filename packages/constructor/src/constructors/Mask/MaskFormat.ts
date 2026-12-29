// ai-none

import { ref } from 'vue'
import { GeoIntl, isNumber, strFill } from '@dxtmisha/functional'

import type { MaskRubberItem } from './MaskRubberItem'
import type { MaskType } from './MaskType'

import type { FieldMasks } from '../../types/fieldTypes'
import type { MaskSpecialList, MaskSpecialProp } from './basicTypes'
import type { MaskProps } from './props'

/**
 * Class for working with formatted number / currency masks.
 *
 * Класс для работы с форматированными масками числа / валюты.
 */
export class MaskFormat {
  /** Special symbols configuration (groups) for numeric input / Конфигурация специальных символов (группы) для числового ввода */
  readonly special: MaskSpecialProp = {
    n: {},
    f: {
      defaultValue: '0'
    }
  }

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param rubberItem rubber groups helper / объект помощник резиновых групп
   * @param type mask type helper / объект помощник типа маски
   */
  constructor(
    protected readonly props: Readonly<MaskProps>,
    protected readonly rubberItem: () => MaskRubberItem,
    protected readonly type: () => MaskType
  ) {
  }

  /** Whether the current numeric/currency value is negative / Является ли текущее числовое или валютное значение отрицательным */
  readonly negative = ref<boolean>(false)

  /** Fraction digits count / Количество знаков после запятой */
  get fraction(): number {
    if (this.type().isCurrency()) {
      return this.props.currency
        ? this.getIntl().currencyFractionDigits(this.props.currency)
        : 2
    }

    const fraction = this.props.fraction

    if (isNumber(fraction)) {
      const value = Math.floor(Number(fraction))
      return value > 0 ? value : 0
    }

    if (fraction === true) {
      return this.rubberItem().is('f')
        ? this.rubberItem().getByIndex('f') + 1
        : 1
    }

    return 0
  }

  /** Returns mask characters for current numeric type / Возвращает символы маски для текущего числового типа */
  get mask(): string[] {
    if (this.type().isCurrency()) {
      return this.getCurrencyMask()
    }

    if (this.type().isNumberFormat()) {
      return this.getNumberFormatMask()
    }

    return this.toSpecial(this.getNumber())
  }

  /** Rubber mask instructions (dynamic length per group) / Инструкции резиновой маски (динамическая длина по группам) */
  get rubber(): MaskSpecialList {
    return {
      n: {
        rubber: true,
        transitionChar: this.fraction > 0 ? this.getDecimal() : undefined,
        maxLength: 10
      },
      f: {
        rubber: this.isFractionRubber(),
        maxLength: 4
      }
    }
  }

  /** Base view symbol per group / Базовый отображаемый символ для группы */
  get view(): string {
    if (this.type().isNumber()) {
      return String.fromCharCode(8288)
    }

    return '0'
  }

  /**
   * Is fraction part rubber (dynamic)?
   *
   * Является ли дробная часть резиновой (динамичной)?
   * @returns true if fraction length is dynamic / true, если длина дробной части динамическая
   */
  isFractionRubber(): boolean {
    return !this.type().isCurrency() && this.props.fraction === true
  }

  /**
   * Checks whether the negative sign flag is active.
   *
   * Проверяет, активен ли флаг отрицательного знака.
   * @returns true if value is negative / true, если значение отрицательное
   */
  isNegative(): boolean {
    return this.negative.value
  }

  /**
   * Returns currency mask string with appended currency symbol.
   *
   * Возвращает строку маски валюты с добавленным символом валюты.
   * @returns formatted currency mask string / форматированная строка маски валюты
   */
  getCurrency(): string {
    return this.getIntl().currency(
      this.getNumberForString(),
      undefined,
      this.props.currencyHide
    )
  }

  /**
   * Returns list of delimiter characters for switching to fraction part.
   *
   * Возвращает список символов-разделителей для перехода к дробной части.
   * @returns list of decimal delimiter characters / список символов десятичного разделителя
   */
  getDecimal(): string[] {
    const decimal = this.getIntl().decimal()
    return decimal === '.' ? ['.'] : [decimal, '.']
  }

  /**
   * Returns base number mask string.
   *
   * Возвращает строку маски числа.
   * @returns base number mask string / базовая строка маски числа
   */
  getNumber(): string {
    return this.getNumberForString()
  }

  /**
   * Returns formatted number mask string.
   *
   * Возвращает форматированную строку числа.
   * @returns localized number mask string / локализованная строка маски числа
   */
  getNumberFormat(): string {
    const intl = this.getIntl()
    const integerFormatted = intl.number(this.getIntegerDigits(), { maximumFractionDigits: 0 })
    const fraction = this.fraction
    const fractionFormatted = fraction > 0
      ? `${intl.decimal()}${strFill('3', fraction)}`
      : ''

    return `${integerFormatted}${fractionFormatted}`
  }

  /**
   * Returns list of special group keys.
   *
   * Возвращает список ключей групп специальных символов.
   * @returns list of special group keys / список ключей групп спецсимволов
   */
  getSpecial(): string[] {
    return Object.keys(this.special)
  }

  /**
   * Returns standardized raw numeric value (optional sign, integer, and optional fraction).
   *
   * Возвращает стандартизированное «сырое» числовое значение (необязательный знак, целая и необязательная дробная части).
   * @param value masks data object / объект масок
   * @returns standardized numeric string / стандартизированная числовая строка
   */
  getValueStandard(value: FieldMasks): string {
    const sign = this.negative.value ? '-' : ''

    if (this.type().isNumber()) {
      const integer = value?.n?.value || ''
      const fraction = this.fraction > 0 ? (value?.f?.value || '') : ''

      if (integer === '' && fraction === '') {
        return ''
      }

      if (fraction !== '') {
        return `${sign}${integer || '0'}.${fraction}`
      }

      return `${sign}${integer}`
    }

    if (this.fraction === 0) {
      return `${sign}${value?.n?.value || '0'}`
    }

    const number = `${value?.n?.value || '0'}.${value?.f?.value || '0'}`

    if (number === '0.0') {
      return this.negative.value ? '-0' : '0'
    }

    return `${sign}${number}`
  }

  /**
   * Sets whether the numeric value is negative.
   *
   * Устанавливает признак отрицательности числового значения.
   * @param value negative flag / флаг отрицательного значения
   * @returns current instance / текущий экземпляр
   */
  setNegative(value: boolean): this {
    this.negative.value = value
    return this
  }

  /**
   * Resets the negative sign flag to false.
   *
   * Сбрасывает флаг отрицательного знака в false.
   * @returns current instance / текущий экземпляр
   */
  resetNegative(): this {
    this.negative.value = false
    return this
  }

  /**
   * Toggles the negative sign flag.
   *
   * Переключает флаг отрицательного знака.
   * @returns current instance / текущий экземпляр
   */
  toggleNegative(): this {
    this.negative.value = !this.negative.value
    return this
  }

  /**
   * Builds currency mask characters from Intl number parts so non-Latin digits map to n/f slots.
   *
   * Формирует символы маски валюты из частей Intl, чтобы не-латинские цифры преобразовывались в слоты n/f.
   * @returns array of mask symbols / массив символов маски
   */
  protected getCurrencyMask(): string[] {
    const parts = this.getCurrencyParts()

    if (parts.length === 0) {
      return this.toSpecial(this.getCurrency())
    }

    return this.toSpecialFromParts(parts)
  }

  /**
   * Resolves currency formatting parts via GeoIntl with currencyHide filtering.
   *
   * Получает части форматирования валюты через GeoIntl с фильтрацией при currencyHide.
   * @returns formatted number parts / части отформатированного числа
   */
  protected getCurrencyParts(): Intl.NumberFormatPart[] {
    const options: Intl.NumberFormatOptions = this.props.currency
      ? {
          style: 'currency',
          currencyDisplay: 'symbol',
          currency: this.props.currency
        }
      : {
          style: 'decimal',
          minimumFractionDigits: this.fraction,
          maximumFractionDigits: this.fraction
        }

    const numericValue = this.getNumberForString(false)
    const parts = this.getIntl().numberToParts(numericValue, options)

    if (this.props.currencyHide) {
      return parts.filter(part => part.type !== 'currency' && part.type !== 'literal')
    }

    return parts
  }

  /**
   * Builds placeholder integer digit string with optional minus sign.
   *
   * Формирует строку-шаблон целых цифр с необязательным знаком минуса.
   * @returns integer pattern digits / строка цифр целой части
   */
  protected getIntegerDigits(): string {
    const sign = this.negative.value ? '-' : ''
    return `${sign}${strFill('9', this.rubberItem().getByIndex('n') + 1)}`
  }

  /**
   * Returns GeoIntl helper instance.
   *
   * Возвращает экземпляр помощника GeoIntl.
   * @returns cached GeoIntl instance / кэшированный экземпляр GeoIntl
   */
  protected getIntl(): GeoIntl {
    return GeoIntl.getInstance(this.props.language)
  }

  /**
   * Builds base numeric pattern string (with optional fraction & currency).
   *
   * Формирует базовую строку числового паттерна (с необязательной дробью и валютой).
   * @param includeCurrency include ISO currency suffix when applicable / добавлять суффикс кода валюты
   * @returns raw numeric pattern string / сырая строка числового шаблона
   */
  protected getNumberForString(includeCurrency: boolean = true): string {
    const fraction = this.fraction

    const number = this.getIntegerDigits()
    const numberFraction = fraction ? `.${strFill('3', fraction)}` : ''
    const currency = includeCurrency && this.type().isCurrency() && this.props.currency
      ? ` ${this.props.currency}`
      : ''

    return `${number}${numberFraction}${currency}`
  }

  /**
   * Builds formatted number mask characters from Intl integer parts and string fraction slots.
   *
   * Формирует символы маски форматированного числа из частей целой части Intl и строковых слотов дроби.
   * @returns array of mask symbols / массив символов маски
   */
  protected getNumberFormatMask(): string[] {
    const intl = this.getIntl()
    const integerParts = intl.numberToParts(this.getIntegerDigits(), { maximumFractionDigits: 0 })

    if (integerParts.length === 0) {
      return this.toSpecial(this.getNumberFormat())
    }

    const mask = this.toSpecialFromParts(integerParts)
    const fraction = this.fraction

    if (fraction > 0) {
      mask.push(...Array.from(intl.decimal()), ...Array.from({ length: fraction }, () => 'f'))
    }

    return mask
  }

  /**
   * Converts digit markers (9/3) to group symbols (n/f).
   *
   * Преобразует цифровые маркеры (9/3) в групповые символы (n/f).
   * @param mask formatted numeric string / форматированная числовая строка
   * @returns array of mask symbols / массив символов маски
   */
  protected toSpecial(mask: string): string[] {
    return Array.from(
      mask.replace(/9/g, 'n')
        .replace(/3/g, 'f')
    )
  }

  /**
   * Converts Intl number format parts into mask symbols regardless of locale numbering system.
   *
   * Преобразует части Intl.NumberFormat в символы маски независимо от системы счисления локали.
   * @param parts formatted number parts / части отформатированного числа
   * @returns array of mask symbols / массив символов маски
   */
  protected toSpecialFromParts(parts: readonly Intl.NumberFormatPart[]): string[] {
    const result: string[] = []

    for (const part of parts) {
      if (part.type === 'integer') {
        result.push(...Array.from(part.value, () => 'n'))
      } else if (part.type === 'fraction') {
        result.push(...Array.from(part.value, () => 'f'))
      } else {
        result.push(...Array.from(part.value))
      }
    }

    return result
  }
}
