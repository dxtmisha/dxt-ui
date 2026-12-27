import { Geo, GeoIntl } from '@dxtmisha/functional-basic'

import type { MapsCoordinates, PlaceRuleOverride } from '../types/mapsTypes'

/**
 * Provider independent access to the data of a place.
 * Changed values are kept separately, the response of the provider is never modified.
 *
 * Независимый от провайдера доступ к данным о месте.
 * Изменённые значения хранятся отдельно, ответ провайдера не меняется.
 */
export abstract class PlaceAbstract<T> {
  /** Values that replace the data of the provider / Значения, заменяющие данные провайдера */
  private readonly override: PlaceRuleOverride = {}

  /**
   * Constructor
   * @param item response of the provider / ответ провайдера
   * @param language language of the response / язык ответа
   */
  constructor(
    protected readonly item?: T,
    protected readonly language: string = Geo.getLanguage()
  ) {
  }

  /**
   * Checks whether the place has data.
   *
   * Проверяет, есть ли данные.
   * @returns true if there is data / true, если данные есть
   */
  is(): boolean {
    return this.item !== undefined
  }

  /**
   * Returns the response of the provider.
   *
   * Возвращает ответ провайдера.
   * @returns provider data / данные провайдера
   */
  get(): T | undefined {
    return this.item
  }

  /**
   * City name.
   *
   * Название города.
   * @returns city name / название города
   */
  getCity(): string {
    return this.override.city ?? this.readCity()
  }

  /**
   * Coordinates, if known.
   *
   * Координаты, если известны.
   * @returns coordinates, if known / координаты, если известны
   */
  getCoordinates(): MapsCoordinates | undefined {
    return this.readCoordinates()
  }

  /**
   * Country name.
   *
   * Название страны.
   * @returns country name / название страны
   */
  getCountry(): string {
    return this.override.country ?? this.readCountry()
  }

  /**
   * Country code (ISO 3166-1 alpha-2).
   *
   * Код страны.
   * @returns country code (ISO 3166-1 alpha-2) / код страны
   */
  getCountryCode(): string {
    return this.override.countryCode ?? this.readCountryCode()
  }

  /**
   * Full address.
   *
   * Полный адрес.
   * @returns full address / полный адрес
   */
  getFormattedAddress(): string {
    return this.readFormattedAddress()
  }

  /**
   * Identifier at the provider.
   *
   * Идентификатор у провайдера.
   * @returns identifier at the provider / идентификатор у провайдера
   */
  getId(): string {
    return this.readId()
  }

  /**
   * Name of the place.
   *
   * Название места.
   * @returns name of the place / название места
   */
  getName(): string {
    return this.readName()
  }

  /**
   * First level administrative area.
   *
   * Административная область первого уровня.
   * @returns first level administrative area / административная область первого уровня
   */
  getRegion(): string {
    return this.override.region ?? this.readRegion()
  }

  /**
   * Replaces the city name.
   *
   * Заменяет название города.
   * @param name new name / новое название
   */
  setCity(name: string): this {
    this.override.city = name
    return this
  }

  /**
   * Replaces the country name.
   *
   * Заменяет название страны.
   * @param name new name / новое название
   */
  setCountry(name: string): this {
    this.override.country = name
    return this
  }

  /**
   * Replaces the country code together with the country name. Unknown codes are ignored.
   *
   * Заменяет код страны вместе с названием. Неизвестные коды игнорируются.
   * @param code new country code / новый код страны
   */
  setCountryCode(code: string): this {
    const name = new GeoIntl(this.language).countryName(code)

    if (name) {
      this.override.countryCode = code
      this.override.country = name
    }

    return this
  }

  /**
   * Replaces the region name.
   *
   * Заменяет название области.
   * @param name new name / новое название
   */
  setRegion(name: string): this {
    this.override.region = name
    return this
  }

  /**
   * Reads the city from the response.
   *
   * Читает город из ответа.
   * @returns city of the response / город из ответа
   */
  protected abstract readCity(): string

  /**
   * Reads the coordinates from the response.
   *
   * Читает координаты из ответа.
   * @returns coordinates of the response / координаты из ответа
   */
  protected abstract readCoordinates(): MapsCoordinates | undefined

  /**
   * Reads the country from the response.
   *
   * Читает страну из ответа.
   * @returns country of the response / страна из ответа
   */
  protected abstract readCountry(): string

  /**
   * Reads the country code from the response.
   *
   * Читает код страны из ответа.
   * @returns country code of the response / код страны из ответа
   */
  protected abstract readCountryCode(): string

  /**
   * Reads the address from the response.
   *
   * Читает адрес из ответа.
   * @returns address of the response / адрес из ответа
   */
  protected abstract readFormattedAddress(): string

  /**
   * Reads the identifier from the response.
   *
   * Читает идентификатор из ответа.
   * @returns identifier of the response / идентификатор из ответа
   */
  protected abstract readId(): string

  /**
   * Reads the name from the response.
   *
   * Читает название из ответа.
   * @returns name of the response / название из ответа
   */
  protected abstract readName(): string

  /**
   * Reads the region from the response.
   *
   * Читает область из ответа.
   * @returns region of the response / область из ответа
   */
  protected abstract readRegion(): string
}
