// ai-none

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

  /** Fraction digits count / Количество знаков после запятой */
  get fraction(): number {
    if (this.type().isCurrency()) {
      return 2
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
      return this.toSpecial(this.getCurrency())
    }

    if (this.type().isNumberFormat()) {
      return this.toSpecial(this.getNumberFormat())
    }

    return this.toSpecial(this.getNumber())
  }

  /** Rubber mask instructions (dynamic length per group) / Инструкции резиновой маски (динамическая длина по группам) */
  get rubber(): MaskSpecialList {
    return {
      n: {
        rubber: true,
        transitionChar: this.getDecimal(),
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
    return this.getIntl().number(this.getNumberForString(), { maximumFractionDigits: 9 })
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
   * Returns standardized raw numeric value (integer or integer.fraction).
   *
   * Возвращает стандартизированное «сырое» числовое значение (целое или целое.дробь).
   * @param value masks data object / объект масок
   * @returns standardized numeric string / стандартизированная числовая строка
   */
  getValueStandard(value: FieldMasks): string {
    if (this.type().isNumber()) {
      return value?.n?.value || ''
    }

    const number = `${value?.n?.value || '0'}.${value?.f?.value || '0'}`

    if (number === '0.0') {
      return '0'
    }

    return number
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
   * @returns raw numeric pattern string / сырая строка числового шаблона
   */
  protected getNumberForString(): string {
    const fraction = this.fraction

    const number = strFill('9', this.rubberItem().getByIndex('n') + 1)
    const numberFraction = fraction ? `.${strFill('3', fraction)}` : ''
    const currency = this.type().isCurrency() && this.props.currency ? ` ${this.props.currency}` : ''

    return `${number}${numberFraction}${currency}`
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
}
