import { toGeoItem } from '../functions/toGeoItem'
import { toGeoItemFull } from '../functions/toGeoItemFull'
import { toGeoStandard } from '../functions/toGeoStandard'

import { GeoList } from './GeoList'
import { GeoLocation } from './GeoLocation'
import { GeoTimezone } from './GeoTimezone'

import {
  GEO_DEFAULT_CLIMATE,
  GEO_DEFAULT_HEMISPHERE,
  GEO_DEFAULT_REGION,
  type GeoClimate,
  type GeoHemisphere,
  type GeoItem,
  type GeoItemFull,
  type GeoRegion,
  type GeoSeason,
  type GeoTimeOfDay
} from '../types/geoTypes'

/**
 * Base class for working with geographic data.
 * Includes methods for determining location, language, and time zone.
 *
 * Базовый класс для работы с географическими данными.
 * Включает методы для определения местоположения, языка и часового пояса.
 */
export class GeoInstance {
  /**
   * Location manager instance /
   * Экземпляр менеджера локации
   */
  protected readonly location = new GeoLocation()

  /**
   * Time zone manager instance /
   * Экземпляр менеджера часового пояса
   */
  protected timezone?: GeoTimezone

  /**
   * Detailed data about the current country /
   * Детальные данные о текущей стране
   */
  protected item!: GeoItemFull

  /**
   * Constructor.
   * Initializes the location and related data.
   *
   * Конструктор.
   * Инициализирует местоположение и связанные с ним данные.
   */
  constructor() {
    this.updateItem()
  }

  /**
   * Getting information about the current country.
   *
   * Получение информации о текущей стране.
   * @returns object with geo data / объект с гео-данными
   */
  get(): GeoItemFull {
    return this.item
  }

  /**
   * Updates the current location and related data.
   *
   * Обновляет текущее местоположение и связанные с ним данные.
   * @param code location code (e.g., 'en-GB') / код локации (например, 'en-GB')
   * @param save whether to save the location in storage / нужно ли сохранять местоположение в хранилище
   * @returns current instance / текущий экземпляр
   */
  set(code?: string, save?: boolean): this {
    this.location.set(code, save)
    this.updateItem()

    return this
  }

  /**
   * Checks whether the current country is in the Southern Hemisphere.
   *
   * Проверяет, находится ли текущая страна в Южном полушарии.
   * @returns true if in the Southern Hemisphere / true, если страна в Южном полушарии
   */
  isSouthernHemisphere(): boolean {
    return this.getHemisphere() === 'south'
  }

  /**
   * Returns data about the country by its code.
   *
   * Возвращает данные о стране по ее коду.
   * @param code country code, full form language-country or one of them / код страны, полный вид язык-страна или один из них
   * @returns full geo data / полные гео-данные
   */
  getByCode(code?: string): GeoItemFull {
    return toGeoItemFull(toGeoItem(code) ?? this.getList()[0], code)
  }

  /**
   * Returns geo item data by language and country combination.
   *
   * Возвращает гео-данные по комбинации языка и страны.
   * @param code string in the form of language-country / строка в виде язык-страна
   * @returns geo item or undefined / гео-объект или undefined
   */
  getByCodeFull(code?: string): GeoItem | undefined {
    return GeoList.getByCodeFull(code)
  }

  /**
   * Returns geo item data by country code.
   *
   * Возвращает гео-данные по коду страны.
   * @param country country code / код страны
   * @returns geo item or undefined / гео-объект или undefined
   */
  getByCountry(country?: string): GeoItem | undefined {
    return GeoList.getByCountry(country)
  }

  /**
   * Returns geo item data by language code.
   *
   * Возвращает гео-данные по коду языка.
   * @param language language code / код языка
   * @returns geo item or undefined / гео-объект или undefined
   */
  getByLanguage(language?: string): GeoItem | undefined {
    return GeoList.getByLanguage(language)
  }

  /**
   * Returns the climatic belt for the current country.
   *
   * Возвращает климатический пояс для текущей страны.
   * @returns climatic belt / климатический пояс
   */
  getClimate(): GeoClimate {
    return this.item.climate ?? GEO_DEFAULT_CLIMATE
  }

  /**
   * Getting the current country code.
   *
   * Получение текущего кода страны.
   * @returns country code / код страны
   */
  getCountry(): string {
    return this.item.country
  }

  /**
   * Getting the first day of the week for the current country.
   *
   * Получение первого дня недели для текущей страны.
   * @returns first day of the week / первый день недели
   */
  getFirstDay(): string {
    return this.item.firstDay
  }

  /**
   * Returns the Earth hemisphere ('north' or 'south') for the current country.
   *
   * Возвращает полушарие Земли ('north' или 'south') для текущей страны.
   * @returns Earth hemisphere / полушарие Земли
   */
  getHemisphere(): GeoHemisphere {
    return this.item.hemisphere ?? GEO_DEFAULT_HEMISPHERE
  }

  /**
   * Getting processed data including the current language.
   *
   * Получение обработанных данных, включая текущий язык.
   * @returns full geo item data / полные данные гео-объекта
   * @deprecated Use get() / Используйте get()
   */
  getItem(): GeoItemFull {
    return this.item
  }

  /**
   * Getting the current language code.
   *
   * Получение текущего кода языка.
   * @returns language code / код языка
   */
  getLanguage(): string {
    return this.item.language
  }

  /**
   * Returns the full list of available countries.
   *
   * Возвращает полный список доступных стран.
   * @returns list of geo items / список гео-объектов
   */
  getList(): GeoItem[] {
    return GeoList.get()
  }

  /**
   * Getting the current location string.
   *
   * Получение строки текущего местоположения.
   * @returns location string / строка местоположения
   */
  getLocation(): string {
    return this.item.location
  }

  /**
   * Getting the country code from the location.
   *
   * Получение кода страны из местоположения.
   * @returns country code / код страны
   */
  getLocationCountry(): string {
    return this.item.locationCountry
  }

  /**
   * Getting the language code from the location.
   *
   * Получение кода языка из местоположения.
   * @returns language code / код языка
   */
  getLocationLanguage(): string {
    return this.item.locationLanguage
  }

  /**
   * Returns the geographic world region for the current country.
   *
   * Возвращает географический регион мира для текущей страны.
   * @returns geographic region / географический регион
   */
  getRegion(): GeoRegion {
    return this.item.region ?? GEO_DEFAULT_REGION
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
  getSeason(date: Date = new Date()): GeoSeason {
    const month = date.getMonth()
    const isSouth = this.isSouthernHemisphere()

    if (month === 11 || month <= 1) {
      return isSouth ? 'summer' : 'winter'
    }

    if (month >= 2 && month <= 4) {
      return isSouth ? 'autumn' : 'spring'
    }

    if (month >= 5 && month <= 7) {
      return isSouth ? 'winter' : 'summer'
    }

    return isSouth ? 'spring' : 'autumn'
  }

  /**
   * Getting the full format according to the standard (language-country).
   *
   * Получение полного формата согласно стандарту (язык-страна).
   * @returns standard string / строка стандарта
   */
  getStandard(): string {
    return this.item.standard
  }

  /**
   * Returns the current time zone offset in minutes.
   *
   * Возвращает текущее смещение часового пояса в минутах.
   * @returns timezone offset / смещение часового пояса
   */
  getTimezone(): number {
    return this.getTimezoneObject().get()
  }

  /**
   * Returns the time of day period ('morning', 'day', 'evening', or 'night') for a given date.
   *
   * Возвращает время суток ('morning', 'day', 'evening' или 'night') для указанной даты.
   * @param date reference date (defaults to current date) / дата для расчёта (по умолчанию текущая)
   * @returns time of day / время суток
   */
  getTimeOfDay(date: Date = new Date()): GeoTimeOfDay {
    const hour = date.getHours()

    if (hour >= 5 && hour < 11) {
      return 'morning'
    }

    if (hour >= 11 && hour < 17) {
      return 'day'
    }

    if (hour >= 17 && hour < 21) {
      return 'evening'
    }

    return 'night'
  }

  /**
   * Returns the current time zone offset in a formatted string (e.g., '+03:00').
   *
   * Возвращает текущее смещение часового пояса в виде отформатированной строки (например, '+03:00').
   * @param configuredOnly return an empty string when the offset was not explicitly set / вернуть пустую строку, если смещение не задано явно
   * @returns formatted timezone string / отформатированная строка часового пояса
   */
  getTimezoneFormat(configuredOnly = false): string {
    return this.getTimezoneObject().getFormat(configuredOnly)
  }

  /**
   * Updates the default time zone offset.
   *
   * Обновляет смещение часового пояса по умолчанию.
   * @param timezone new time zone offset / новое смещение часового пояса
   * @returns current instance / текущий экземпляр
   */
  setTimezone(timezone: number): this {
    this.getTimezoneObject().set(timezone)
    return this
  }

  /**
   * Sets the default value or resolver for the location code.
   *
   * Устанавливает значение по умолчанию или функцию его вычисления для кода локации.
   * @param code default code value or provider / значение кода по умолчанию или провайдер
   * @returns current instance / текущий экземпляр
   */
  setValueDefault(code?: string | (() => string | undefined)): this {
    this.location.setValueDefault(code)
    this.updateItem()

    return this
  }

  /**
   * Adds or updates country geo data.
   * Merges with existing country data if found, or creates a new entry.
   *
   * Добавляет или обновляет гео-данные страны.
   * Объединяет с существующими данными страны, если она найдена, или создает новую запись.
   * @param country country code (e.g., 'US', 'VN') / код страны (например, 'US', 'VN')
   * @param item partial or full geo item data / частичные или полные гео-данные
   * @returns current instance / текущий экземпляр
   */
  add(
    country: string,
    item?: Partial<GeoItem>
  ): this {
    GeoList.add(country, item)
    this.updateItem()

    return this
  }

  /**
   * Adds or updates multiple countries in the geo list.
   *
   * Добавляет или обновляет несколько стран в гео-списке.
   * @param list map of country codes to geo items / карта кодов стран к гео-объектам
   * @returns current instance / текущий экземпляр
   */
  addList(
    list?: Record<string, Partial<GeoItem>>
  ): this {
    if (list) {
      GeoList.addList(list)
      this.updateItem()
    }

    return this
  }

  /**
   * Finds the country data by its code.
   *
   * Ищет данные о стране по ее коду.
   * @param code country code / код страны
   * @returns full geo data / полные гео-данные
   * @deprecated Use getByCode() / Используйте getByCode()
   */
  find(code?: string): GeoItemFull {
    return this.getByCode(code)
  }

  /**
   * Converts a geo item to its standard string representation (language-country).
   *
   * Преобразует гео-объект в его стандартное строковое представление (язык-страна).
   * @param item geo item data / данные гео-объекта
   * @param language optional language override / опциональное переопределение языка
   * @param raw whether to skip language processing / не обрабатывать ли язык
   * @returns standard code string / строка стандартного кода
   */
  toStandard(
    item?: GeoItem,
    language?: string,
    raw?: boolean
  ): string {
    return toGeoStandard(item, language, raw)
  }

  /**
   * Internal method to get or initialize the time zone manager instance.
   *
   * Внутренний метод для получения или инициализации экземпляра менеджера часового пояса.
   * @returns time zone manager instance / экземпляр менеджера часового пояса
   */
  protected getTimezoneObject(): GeoTimezone {
    return (this.timezone ??= new GeoTimezone())
  }

  /**
   * Internal method to update current geo item.
   *
   * Внутренний метод для обновления текущего гео-объекта.
   * @returns void / ничего не возвращает
   */
  protected updateItem(): void {
    this.item = this.getByCode(this.location.get())
  }
}
