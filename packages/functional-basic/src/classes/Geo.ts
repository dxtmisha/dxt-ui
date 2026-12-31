import { GeoInstance } from './GeoInstance'
import { ServerStorage } from './ServerStorage'

import {
  type GeoClimate,
  type GeoHemisphere,
  type GeoItem,
  type GeoItemFull,
  type GeoRegion,
  type GeoSeason,
  type GeoTimeOfDay
} from '../types/geoTypes'

/** Storage key for GeoInstance / Ключ хранилища для GeoInstance */
const GEO_INSTANCE_KEY = '__ui:geo-instance__'

/**
 * Static class for working with geographical data.
 * Provides a centralized interface for managing locale, country, and time zone.
 *
 * Статический класс для работы с географическими данными.
 * Предоставляет централизованный интерфейс для управления локалью, страной и часовым поясом.
 */
export class Geo {
  /**
   * Protected constructor for static utility class /
   * Защищенный конструктор для статического утилитного класса
   */
  protected constructor() {}

  /**
   * Returns information about the current country and language.
   *
   * Возвращает информацию о текущей стране и языке.
   * @returns current geo item / данные о текущей гео-позиции
   */
  static get(): GeoItemFull {
    return this.getObject().get()
  }

  /**
   * Sets the current geographical location. Updates the instance state.
   *
   * Устанавливает текущее географическое положение. Обновляет состояние инстанса.
   * @param code location code / код локации
   * @param save whether to persist the change in storage / сохранять ли изменения в хранилище
   */
  static set(code?: string, save?: boolean): void {
    this.getObject().set(code, save)
  }

  /**
   * Checks whether the current country is in the Southern Hemisphere.
   *
   * Проверяет, находится ли текущая страна в Южном полушарии.
   * @returns true if in the Southern Hemisphere / true, если страна в Южном полушарии
   */
  static isSouthernHemisphere(): boolean {
    return this.getObject().isSouthernHemisphere()
  }

  /**
   * Returns geo data by country or language code from the global database.
   *
   * Возвращает гео-данные по коду страны или языка из глобальной базы данных.
   * @param code country or language code / код страны или языка
   * @returns full geo data / полные гео-данные
   */
  static getByCode(code?: string): GeoItemFull {
    return this.getObject().getByCode(code)
  }

  /**
   * Returns exact geo data by searching for the full locale match (e.g., 'en-US').
   *
   * Возвращает точные гео-данные по поиску полного совпадения локали (например, 'ru-RU').
   * @param code full locale string / полная строка локали
   * @returns geo item or undefined / гео-объект или undefined
   */
  static getByCodeFull(code?: string): GeoItem | undefined {
    return this.getObject().getByCodeFull(code)
  }

  /**
   * Returns geo data for a specific country by its code.
   *
   * Возвращает гео-данные для конкретной страны по её коду.
   * @param country country code / код страны
   * @returns geo item or undefined / гео-объект или undefined
   */
  static getByCountry(country?: string): GeoItem | undefined {
    return this.getObject().getByCountry(country)
  }

  /**
   * Returns geo data for a specific language by its code.
   *
   * Возвращает гео-данные для конкретного языка по его коду.
   * @param language language code / код языка
   * @returns geo item or undefined / гео-объект или undefined
   */
  static getByLanguage(language?: string): GeoItem | undefined {
    return this.getObject().getByLanguage(language)
  }

  /**
   * Returns the climatic belt for the current country.
   *
   * Возвращает климатический пояс для текущей страны.
   * @returns climatic belt / климатический пояс
   */
  static getClimate(): GeoClimate {
    return this.getObject().getClimate()
  }

  /**
   * Returns the 2-letter code of the current country.
   *
   * Возвращает 2-буквенный код текущей страны.
   * @returns country code / код страны
   */
  static getCountry(): string {
    return this.getObject().getCountry()
  }

  /**
   * Returns the code for the first day of the week for the current locale.
   *
   * Возвращает код первого дня недели для текущей локали.
   * @returns first day of the week / первый день недели
   */
  static getFirstDay(): string {
    return this.getObject().getFirstDay()
  }

  /**
   * Returns the Earth hemisphere ('north' or 'south') for the current country.
   *
   * Возвращает полушарие Земли ('north' или 'south') для текущей страны.
   * @returns Earth hemisphere / полушарие Земли
   */
  static getHemisphere(): GeoHemisphere {
    return this.getObject().getHemisphere()
  }

  /**
   * Returns fully processed geo data updated with the current language.
   *
   * Возвращает полностью обработанные гео-данные с учетом текущего языка.
   * @returns full geo item data / полные данные гео-объекта
   * @deprecated Use get() / Используйте get()
   */
  static getItem(): GeoItemFull {
    return this.getObject().getItem()
  }

  /**
   * Returns the 2-letter code of the current language.
   *
   * Возвращает 2-буквенный код текущего языка.
   * @returns language code / код языка
   */
  static getLanguage(): string {
    return this.getObject().getLanguage()
  }

  /**
   * Returns the complete list of available countries and regions.
   *
   * Возвращает полный список доступных стран и регионов.
   * @returns list of geo items / список гео-объектов
   */
  static getList(): GeoItem[] {
    return this.getObject().getList()
  }

  /**
   * Returns the current location string.
   *
   * Возвращает текущую строку местоположения.
   * @returns location string / строка местоположения
   */
  static getLocation(): string {
    return this.getObject().getLocation()
  }

  /**
   * Returns the country code extracted from the location string.
   *
   * Возвращает код страны, извлеченный из строки местоположения.
   * @returns country code / код страны
   */
  static getLocationCountry(): string {
    return this.getObject().getLocationCountry()
  }

  /**
   * Returns the language code extracted from the location string.
   *
   * Возвращает код языка, извлеченный из строки местоположения.
   * @returns language code / код языка
   */
  static getLocationLanguage(): string {
    return this.getObject().getLocationLanguage()
  }

  /**
   * Returns a request-isolated instance of GeoInstance.
   *
   * Возвращает изолированный в рамках запроса экземпляр GeoInstance.
   * @returns GeoInstance instance / экземпляр GeoInstance
   */
  static getObject(): GeoInstance {
    return ServerStorage.get(GEO_INSTANCE_KEY, () => new GeoInstance())
  }

  /**
   * Returns the geographic world region for the current country.
   *
   * Возвращает географический регион мира для текущей страны.
   * @returns geographic region / географический регион
   */
  static getRegion(): GeoRegion {
    return this.getObject().getRegion()
  }

  /**
   * Returns the meteorological season for the current country and given date.
   * Takes the country's hemisphere into account (seasons are inverted in the Southern Hemisphere).
   *
   * Возвращает метеорологический сезон для текущей страны и указанной даты.
   * Учитывает полушарие страны (в Южном полушарии сезоны инвертированы).
   * @param date reference date (defaults to current date) / дата для расчёта (по умолчанию текущая)
   * @returns meteorological season / метеорологический сезон
   */
  static getSeason(date?: Date): GeoSeason {
    return this.getObject().getSeason(date)
  }

  /**
   * Returns the combined locale string in the standard format (e.g., 'en-US').
   *
   * Возвращает комбинированную строку локали в стандартном формате (например, 'ru-RU').
   * @returns standard locale string / стандартная строка локали
   */
  static getStandard(): string {
    return this.getObject().getStandard()
  }

  /**
   * Returns the time zone offset in minutes for the current context.
   *
   * Возвращает смещение часового пояса в минутах для текущего контекста.
   * @returns timezone offset / смещение часового пояса
   */
  static getTimezone(): number {
    return this.getObject().getTimezone()
  }

  /**
   * Returns the time of day period ('morning', 'day', 'evening', or 'night') for a given date.
   *
   * Возвращает время суток ('morning', 'day', 'evening' или 'night') для указанной даты.
   * @param date reference date (defaults to current date) / дата для расчёта (по умолчанию текущая)
   * @returns time of day / время суток
   */
  static getTimeOfDay(date?: Date): GeoTimeOfDay {
    return this.getObject().getTimeOfDay(date)
  }

  /**
   * Returns the formatted time zone string (e.g., '+00:00') for the current context.
   *
   * Возвращает отформатированную строку часового пояса (например, '+03:00') для текущего контекста.
   * @param configuredOnly return an empty string when the offset was not explicitly set / вернуть пустую строку, если смещение не задано явно
   * @returns formatted timezone / отформатированная временная зона
   */
  static getTimezoneFormat(configuredOnly = false): string {
    return this.getObject().getTimezoneFormat(configuredOnly)
  }

  /**
   * Sets a custom time zone offset for the current context.
   *
   * Устанавливает кастомное смещение часового пояса для текущего контекста.
   * @param timezone timezone offset in minutes / смещение часового пояса в минутах
   */
  static setTimezone(timezone: number): void {
    this.getObject().setTimezone(timezone)
  }

  /**
   * Sets the default value for the country code.
   *
   * Устанавливает значение по умолчанию для кода страны.
   * @param code default code value / значение кода по умолчанию
   */
  static setValueDefault(code?: string | (() => string | undefined)): void {
    this.getObject().setValueDefault(code)
  }

  /**
   * Adds or updates country geo data.
   * Merges with existing country data if found, or creates a new entry.
   *
   * Добавляет или обновляет гео-данные страны.
   * Объединяет с существующими данными страны, если она найдена, или создает новую запись.
   * @param country country code (e.g., 'US', 'VN') / код страны (например, 'US', 'VN')
   * @param item partial or full geo item data / частичные или полные гео-данные
   * @returns GeoInstance instance / экземпляр GeoInstance
   */
  static add(
    country: string,
    item?: Partial<GeoItem>
  ): GeoInstance {
    return this.getObject().add(country, item)
  }

  /**
   * Adds or updates multiple countries in the geo list.
   *
   * Добавляет или обновляет несколько стран в гео-списке.
   * @param list map of country codes to geo items / карта кодов стран к гео-объектам
   * @returns GeoInstance instance / экземпляр GeoInstance
   */
  static addList(
    list?: Record<string, Partial<GeoItem>>
  ): GeoInstance {
    return this.getObject().addList(list)
  }

  /**
   * Finds or determines the geo data for a given code. Alias for getByCode.
   *
   * Находит или определяет гео-данные для заданного кода. Алиас для getByCode.
   * @param code country or language code / код страны или языка
   * @returns full geo data / полные гео-данные
   * @deprecated Use getByCode() / Используйте getByCode()
   */
  static find(code?: string): GeoItemFull {
    return this.getObject().find(code)
  }

  /**
   * Returns a standard concatenated string for a geo item (e.g., 'en-US').
   *
   * Возвращает стандартную объединенную строку для гео-объекта (например, 'ru-RU').
   * @param item geo item data / данные гео-объекта
   * @param language optional language override / опциональное переопределение языка
   * @param raw whether to skip language processing / не обрабатывать ли язык
   * @returns standard string / стандартная строка
   */
  static toStandard(
    item?: GeoItem,
    language?: string,
    raw?: boolean
  ): string {
    return this.getObject().toStandard(item, language, raw)
  }
}
