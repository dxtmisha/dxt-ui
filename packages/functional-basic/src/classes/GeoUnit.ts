import { toNumber } from '../functions/toNumber'
import { type NumberOrString } from '../types/basicTypes'
import { type GeoItemFull } from '../types/geoTypes'
import { Geo } from './Geo'
import { GeoIntl } from './GeoIntl'

/** Default maximum number of cached entries / Максимальное количество кэшируемых записей по умолчанию */
const MAX_ITEMS_DEFAULT = 32

/** Maximum number of cached entries before full reset / Максимальное количество кэшируемых записей до полной очистки */
let maxItems: number = MAX_ITEMS_DEFAULT

/** Cache storage for GeoUnit instances / Хранилище кэша для экземпляров GeoUnit */
let instances: Record<string, GeoUnit> = /* #__PURE__ */ Object.create(null)

/** Conversion multipliers between metric and non-metric units / Коэффициенты перевода между метрическими и неметрическими единицами */
const UNIT_MULTIPLIERS = /* #__PURE__ */ new Map<string, number>([
  ['millimeter->inch', 0.03937007874],
  ['centimeter->inch', 0.3937007874],
  ['meter->foot', 3.280839895],
  ['kilometer->mile', 0.621371192],
  ['square-meter->square-foot', 10.763910417],
  ['hectare->acre', 2.4710538147],
  ['gram->ounce', 0.03527396195],
  ['kilogram->pound', 2.2046226218],
  ['tonne->ton', 1.1023113109],
  ['milliliter->fluid-ounce', 0.0338140227],
  ['liter->gallon', 0.2641720524],
  ['kilometer-per-hour->mile-per-hour', 0.621371192]
])

/** Short English labels for units with text fallback / Краткие английские обозначения единиц с текстовым выводом */
const TEXT_FALLBACK_UNIT_LABELS = /* #__PURE__ */ new Map<string, string>([
  ['square-meter', 'm²'],
  ['square-foot', 'sq ft'],
  ['tonne', 't'],
  ['ton', 'tn']
])

/** Supported metric source units / Поддерживаемые исходные метрические единицы измерения */
const SUPPORTED_UNITS = /* #__PURE__ */ new Set<string>([
  'millimeter',
  'centimeter',
  'meter',
  'kilometer',
  'square-meter',
  'hectare',
  'gram',
  'kilogram',
  'tonne',
  'milliliter',
  'liter',
  'celsius',
  'kilometer-per-hour'
])

/**
 * Class for localized unit formatting and automatic conversions.
 * Automatically translates metric units (like gram, meter) to local equivalents
 * (like ounce, foot) for non-metric regions (US, MM, LR) and formats them.
 *
 * Класс для локализованного форматирования единиц измерения и автоматической конвертации.
 * Автоматически преобразует метрические единицы (такие как грамм, метр) в локальные аналоги
 * (такие как унция, фут) для неметрических регионов (США, Мьянма, Либерия) и форматирует их.
 */
export class GeoUnit {
  /** Detailed data about the current country / Детальные данные о текущей стране */
  protected readonly geo: GeoItemFull

  /**
   * Constructor
   *
   * Конструктор
   * @param code country code, full form language-country or one of them / код страны, полный вид язык-страна или один из них
   */
  constructor(code: string = Geo.getLocation()) {
    this.geo = Geo.getByCode(code)
    const location = this.getLocation()

    if (location in instances) {
      return instances[location]
    }

    GeoUnit.setInstance(location, this)
  }

  /**
   * Returns a cached instance of GeoUnit for the specified locale.
   *
   * Возвращает кэшированный экземпляр GeoUnit для указанной локали.
   * @param code country or language code / код страны или языка
   * @returns GeoUnit instance / экземпляр GeoUnit
   */
  static getInstance(code: string = Geo.getLocation()): GeoUnit {
    const location = Geo.getByCode(code).standard

    if (location in instances) {
      return instances[location]
    }

    return new GeoUnit(code)
  }

  /**
   * Returns the standard location code.
   *
   * Возвращает стандартный код местоположения.
   * @returns standard location code / стандартный код местоположения
   */
  getLocation(): string {
    return this.geo.standard
  }

  /**
   * Returns the configured target unit identifier for the current locale if conversion is supported.
   *
   * Возвращает идентификатор целевой единицы измерения для текущей локали, если преобразование поддерживается.
   * @param sourceUnit metric unit identifier / метрический идентификатор единицы измерения
   * @returns target unit identifier / целевой идентификатор единицы измерения
   */
  getTargetUnit(sourceUnit: string): string {
    if (!SUPPORTED_UNITS.has(sourceUnit)) {
      return sourceUnit
    }

    const targetUnit = this.geo.unit?.[sourceUnit as keyof NonNullable<GeoItemFull['unit']>]

    if (
      targetUnit
      && (
        this.isCelsiusToFahrenheit(sourceUnit, targetUnit)
        || UNIT_MULTIPLIERS.has(`${sourceUnit}->${targetUnit}`)
      )
    ) {
      return targetUnit
    }

    return sourceUnit
  }

  /**
   * Sets the maximum number of cached GeoUnit instances.
   * If the number of entries exceeds this limit, the cache is completely cleared.
   *
   * Устанавливает максимальное количество кэшируемых экземпляров GeoUnit.
   * Если количество записей превышает этот лимит, кэш полностью очищается.
   * @param max maximum number of cached entries (default: 32) / максимальное количество кэшируемых записей (по умолчанию: 32)
   */
  static setMaxItems(max: number = MAX_ITEMS_DEFAULT): void {
    maxItems = max

    if (Object.keys(instances).length > maxItems) {
      instances = Object.create(null)
    }
  }

  /**
   * Formats celsius value, converting to fahrenheit if overridden by locale unit settings.
   *
   * Форматирует значение в градусах Цельсия, конвертируя в градусы Фаренгейта, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  celsius(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'celsius', options)
  }

  /**
   * Converts celsius value to fahrenheit if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в градусах Цельсия в градусы Фаренгейта, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  celsiusNumber(value: NumberOrString): number {
    return this.toNumber(value, 'celsius')
  }

  /**
   * Formats centimeter value, converting to inches if overridden by locale unit settings.
   *
   * Форматирует значение в сантиметрах, конвертируя в дюймы, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  centimeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'centimeter', options)
  }

  /**
   * Converts centimeter value to inches if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в сантиметрах в дюймы, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  centimeterNumber(value: NumberOrString): number {
    return this.toNumber(value, 'centimeter')
  }

  /**
   * Formats the value for the specified unit, converting and formatting it according to the locale.
   *
   * Форматирует значение для указанной единицы измерения, преобразуя и форматируя его в соответствии с локалью.
   * @param value numeric value to format / числовое значение для форматирования
   * @param unit unit of measurement / единица измерения
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string or original value / отформатированная строка или исходное значение
   */
  format(
    value: NumberOrString,
    unit: string,
    options?: Intl.NumberFormatOptions
  ): string {
    switch (unit) {
      case 'millimeter':
        return this.millimeter(value, options)
      case 'centimeter':
        return this.centimeter(value, options)
      case 'meter':
        return this.meter(value, options)
      case 'kilometer':
        return this.kilometer(value, options)
      case 'square-meter':
        return this.squareMeter(value, options)
      case 'hectare':
        return this.hectare(value, options)
      case 'gram':
        return this.gram(value, options)
      case 'kilogram':
        return this.kilogram(value, options)
      case 'tonne':
        return this.tonne(value, options)
      case 'milliliter':
        return this.milliliter(value, options)
      case 'liter':
        return this.liter(value, options)
      case 'celsius':
        return this.celsius(value, options)
      case 'kilometer-per-hour':
        return this.kilometerPerHour(value, options)
    }

    return value.toString()
  }

  /**
   * Formats gram value, converting to ounces if overridden by locale unit settings.
   *
   * Форматирует значение в граммах, конвертируя в унции, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  gram(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'gram', options)
  }

  /**
   * Converts gram value to ounces if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в граммах в унции, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  gramNumber(value: NumberOrString): number {
    return this.toNumber(value, 'gram')
  }

  /**
   * Formats hectare value, converting to acres if overridden by locale unit settings.
   *
   * Форматирует значение в гектарах, конвертируя в акры, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  hectare(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'hectare', options)
  }

  /**
   * Converts hectare value to acres if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в гектарах в акры, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  hectareNumber(value: NumberOrString): number {
    return this.toNumber(value, 'hectare')
  }

  /**
   * Formats kilogram value, converting to pounds if overridden by locale unit settings.
   *
   * Форматирует значение в килограммах, конвертируя в фунты, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  kilogram(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'kilogram', options)
  }

  /**
   * Converts kilogram value to pounds if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в килограммах в фунты, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  kilogramNumber(value: NumberOrString): number {
    return this.toNumber(value, 'kilogram')
  }

  /**
   * Formats kilometer value, converting to miles if overridden by locale unit settings.
   *
   * Форматирует значение в километрах, конвертируя в мили, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  kilometer(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'kilometer', options)
  }

  /**
   * Converts kilometer value to miles if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в километрах в мили, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  kilometerNumber(value: NumberOrString): number {
    return this.toNumber(value, 'kilometer')
  }

  /**
   * Formats kilometer per hour value, converting to miles per hour if overridden by locale unit settings.
   *
   * Форматирует значение в километрах в час, конвертируя в мили в час, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  kilometerPerHour(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'kilometer-per-hour', options)
  }

  /**
   * Converts kilometer per hour value to miles per hour if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в километрах в час в мили в час, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  kilometerPerHourNumber(value: NumberOrString): number {
    return this.toNumber(value, 'kilometer-per-hour')
  }

  /**
   * Formats liter value, converting to gallons if overridden by locale unit settings.
   *
   * Форматирует значение в литрах, конвертируя в галлоны, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  liter(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'liter', options)
  }

  /**
   * Converts liter value to gallons if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в литрах в галлоны, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  literNumber(value: NumberOrString): number {
    return this.toNumber(value, 'liter')
  }

  /**
   * Formats meter value, converting to feet if overridden by locale unit settings.
   *
   * Форматирует значение в метрах, конвертируя в футы, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  meter(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'meter', options)
  }

  /**
   * Converts meter value to feet if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в метрах в футы, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  meterNumber(value: NumberOrString): number {
    return this.toNumber(value, 'meter')
  }

  /**
   * Formats milliliter value, converting to fluid ounces if overridden by locale unit settings.
   *
   * Форматирует значение в миллилитрах, конвертируя в жидкие унции, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  milliliter(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'milliliter', options)
  }

  /**
   * Converts milliliter value to fluid ounces if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в миллилитрах в жидкие унции, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  milliliterNumber(value: NumberOrString): number {
    return this.toNumber(value, 'milliliter')
  }

  /**
   * Formats millimeter value, converting to inches if overridden by locale unit settings.
   *
   * Форматирует значение в миллиметрах, конвертируя в дюймы, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  millimeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'millimeter', options)
  }

  /**
   * Converts millimeter value to inches if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в миллиметрах в дюймы, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  millimeterNumber(value: NumberOrString): number {
    return this.toNumber(value, 'millimeter')
  }

  /**
   * Formats square meter value, converting to square feet if overridden by locale unit settings.
   *
   * Форматирует значение в квадратных метрах, конвертируя в квадратные футы, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  squareMeter(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'square-meter', options)
  }

  /**
   * Converts square meter value to square feet if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в квадратных метрах в квадратные футы, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  squareMeterNumber(value: NumberOrString): number {
    return this.toNumber(value, 'square-meter')
  }

  /**
   * Formats tonne value, converting to short tons if overridden by locale unit settings.
   *
   * Форматирует значение в тоннах, конвертируя в короткие тонны, если это переопределено настройками локали.
   * @param value numeric value to format / числовое значение для форматирования
   * @param options formatting options / параметры форматирования
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  tonne(value: NumberOrString, options?: Intl.NumberFormatOptions): string {
    return this.formatUnit(value, 'tonne', options)
  }

  /**
   * Converts tonne value to short tons if overridden by locale unit settings and returns a raw number.
   *
   * Конвертирует значение в тоннах в короткие тонны, если это переопределено настройками локали, и возвращает число.
   * @param value numeric value to convert / числовое значение для конвертации
   * @returns converted numeric value / сконвертированное числовое значение
   */
  tonneNumber(value: NumberOrString): number {
    return this.toNumber(value, 'tonne')
  }

  /**
   * Converts the value for the specified unit according to the locale and returns the raw number without formatting.
   *
   * Конвертирует значение для указанной единицы измерения в соответствии с локалью и возвращает число без форматирования.
   * @param value numeric value to convert / числовое значение для конвертации
   * @param unit unit of measurement / единица измерения
   * @returns converted numeric value / сконвертированное числовое значение
   */
  toNumber(
    value: NumberOrString,
    unit: string
  ): number {
    const numericValue = toNumber(value)

    if (!SUPPORTED_UNITS.has(unit)) {
      return numericValue
    }

    const targetUnit = this.getTargetUnit(unit)
    return this.convert(numericValue, unit, targetUnit)
  }

  /**
   * Returns only the localized unit symbol or label for the specified metric unit according to the locale.
   *
   * Возвращает только локализованное обозначение единицы измерения для указанной метрической единицы в соответствии с локалью.
   * @param unit metric unit of measurement / метрическая единица измерения
   * @param options formatting options (such as unitDisplay) / параметры форматирования (например, unitDisplay)
   * @param value optional metric value used for plural-aware unit forms / опциональное метрическое значение для подбора формы числа единицы
   * @returns localized unit label / локализованное обозначение единицы измерения
   */
  unit(
    unit: string,
    options?: Intl.NumberFormatOptions,
    value?: NumberOrString
  ): string {
    if (!SUPPORTED_UNITS.has(unit)) {
      return unit
    }

    const targetUnit = this.getTargetUnit(unit)
    const fallbackLabel = TEXT_FALLBACK_UNIT_LABELS.get(targetUnit)

    if (fallbackLabel) {
      return fallbackLabel
    }

    const intl = GeoIntl.getInstance(this.getLocation())
    const targetValue = value === undefined
      ? 1
      : this.convert(toNumber(value), unit, targetUnit)

    const unitLabel = intl.numberToParts(targetValue, {
      ...options,
      style: 'unit',
      unit: targetUnit
    })
      .filter(part => part.type === 'unit')
      .map(part => part.value)
      .join('')
      .trim()

    return unitLabel || targetUnit
  }

  /**
   * Checks if the conversion is from Celsius to Fahrenheit.
   *
   * Проверяет, является ли конвертация переходом из градусов Цельсия в градусы Фаренгейта.
   * @param from source unit identifier / исходный идентификатор единицы измерения
   * @param to target unit identifier / целевой идентификатор единицы измерения
   * @protected
   * @returns true if conversion is Celsius to Fahrenheit / true, если конвертация из Цельсия в Фаренгейт
   */
  protected isCelsiusToFahrenheit(from: string, to: string): boolean {
    return from === 'celsius' && to === 'fahrenheit'
  }

  /**
   * Converts temperature value from Celsius to Fahrenheit.
   *
   * Конвертирует значение температуры из градусов Цельсия в градусы Фаренгейта.
   * @param value temperature value in Celsius / значение температуры в градусах Цельсия
   * @protected
   * @returns temperature value in Fahrenheit / значение температуры в градусах Фаренгейта
   */
  protected celsiusToFahrenheit(value: number): number {
    return value * 1.8 + 32
  }

  /**
   * Performs conversion between units.
   *
   * Выполняет конвертацию между единицами измерения.
   * @param value value to convert / значение для конвертации
   * @param from source unit identifier / исходный идентификатор единицы измерения
   * @param to target unit identifier / целевой идентификатор единицы измерения
   * @protected
   * @returns converted value / сконвертированное значение
   */
  protected convert(
    value: number,
    from: string,
    to: string
  ): number {
    if (from !== to) {
      if (this.isCelsiusToFahrenheit(from, to)) {
        return this.celsiusToFahrenheit(value)
      }

      const multiplier = UNIT_MULTIPLIERS.get(`${from}->${to}`)

      if (multiplier !== undefined) {
        return value * multiplier
      }
    }

    return value
  }

  /**
   * Internal helper method to perform unit conversion and formatting.
   *
   * Внутренний вспомогательный метод для выполнения конвертации и форматирования единиц измерения.
   * @param value value to format / значение для форматирования
   * @param sourceUnit metric unit identifier / метрический идентификатор единицы измерения
   * @param options formatting options / параметры форматирования
   * @protected
   * @returns formatted unit string / отформатированная строка единицы измерения
   */
  protected formatUnit(
    value: NumberOrString,
    sourceUnit: string,
    options?: Intl.NumberFormatOptions
  ): string {
    const numericValue = toNumber(value)
    const targetUnit = this.getTargetUnit(sourceUnit)
    const convertedValue = this.convert(numericValue, sourceUnit, targetUnit)
    const intl = GeoIntl.getInstance(this.getLocation())
    const fallbackLabel = TEXT_FALLBACK_UNIT_LABELS.get(targetUnit)

    if (!fallbackLabel) {
      const result = intl.unit(convertedValue, {
        ...options,
        style: 'unit',
        unit: targetUnit
      })

      if (result !== convertedValue.toString()) {
        return result
      }
    }

    return `${intl.number(convertedValue, { ...options, style: 'decimal' })} ${fallbackLabel ?? targetUnit}`
  }

  /**
   * Saves a GeoUnit instance to the cache, clearing the cache if the limit is exceeded.
   *
   * Сохраняет экземпляр GeoUnit в кэш, полностью очищая кэш при превышении лимита.
   * @param location standard location code / стандартный код локации
   * @param item GeoUnit instance / экземпляр GeoUnit
   */
  private static setInstance(
    location: string,
    item: GeoUnit
  ): void {
    if (!(location in instances)) {
      if (Object.keys(instances).length >= maxItems) {
        instances = Object.create(null)
      }

      if (maxItems > 0) {
        instances[location] = item
      }
    }
  }
}
