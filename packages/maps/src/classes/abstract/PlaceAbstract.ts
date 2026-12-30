import { Geo, GeoIntl } from '@dxtmisha/functional-basic'

import type {
  MapBounds,
  MapCoordinates,
  MapPlaceData,
  PlaceRuleOverride
} from '../../types/mapsTypes'

/**
 * Provider-independent access to place data.
 * Overridden values are stored separately so the raw provider response is never mutated.
 *
 * Независимый от провайдера доступ к данным о месте.
 * Переопределённые значения хранятся отдельно, исходный ответ провайдера не изменяется.
 */
export abstract class PlaceAbstract<RawPlace> {
  /** Values replacing the original provider fields / Значения, заменяющие исходные поля провайдера */
  private readonly override: PlaceRuleOverride = {}

  /**
   * Constructor
   * @param item raw provider response / сырой ответ провайдера
   * @param language language of the response / язык ответа
   */
  constructor(
    protected readonly item?: RawPlace,
    protected readonly language: string = Geo.getLanguage()
  ) {
  }

  /**
   * Checks whether this place contains provider data.
   *
   * Проверяет, содержит ли место данные провайдера.
   * @returns true if raw data is present / true, если данные присутствуют
   */
  hasData(): boolean {
    return this.item !== undefined
  }

  /**
   * Bounding box or viewport of the place, if provided.
   *
   * Прямоугольная область границ места, если известна.
   * @returns bounding box / прямоугольная область
   */
  getBounds(): MapBounds | undefined {
    return this.readBounds()
  }

  /**
   * City or locality name.
   *
   * Название города или населённого пункта.
   * @returns city name / название города
   */
  getCity(): string {
    return this.override.city ?? this.readCity()
  }

  /**
   * Geographic coordinates, if known.
   *
   * Географические координаты, если известны.
   * @returns coordinates / координаты
   */
  getCoordinates(): MapCoordinates | undefined {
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
   * Country code (ISO 3166-1 alpha-2, uppercase).
   *
   * Код страны (ISO 3166-1 alpha-2, верхний регистр).
   * @returns country code / код страны
   */
  getCountryCode(): string {
    return (this.override.countryCode ?? this.readCountryCode()).toUpperCase()
  }

  /**
   * City district, suburb or ward name.
   *
   * Район города, пригород или округ.
   * @returns district name / название района
   */
  getDistrict(): string {
    return this.override.district ?? this.readDistrict()
  }

  /**
   * Full formatted address.
   *
   * Полный отформатированный адрес.
   * @returns formatted address / полный адрес
   */
  getFormattedAddress(): string {
    return this.override.formattedAddress ?? this.readFormattedAddress()
  }

  /**
   * Building or house number.
   *
   * Номер дома или здания.
   * @returns house number / номер дома
   */
  getHouseNumber(): string {
    return this.override.houseNumber ?? this.readHouseNumber()
  }

  /**
   * Identifier assigned by the provider.
   *
   * Идентификатор у провайдера.
   * @returns place identifier / идентификатор места
   */
  getId(): string {
    return this.readId()
  }

  /**
   * Display name of the place.
   *
   * Отображаемое название места.
   * @returns place name / название места
   */
  getName(): string {
    return this.readName()
  }

  /**
   * Postal or ZIP code.
   *
   * Почтовый индекс.
   * @returns postal code / почтовый индекс
   */
  getPostalCode(): string {
    return this.override.postalCode ?? this.readPostalCode()
  }

  /**
   * Returns the raw provider payload without modifications.
   *
   * Возвращает исходный ответ провайдера без изменений.
   * @returns raw provider data / исходные данные провайдера
   */
  getRaw(): RawPlace | undefined {
    return this.item
  }

  /**
   * First-level administrative area (state, province, region, oblast).
   *
   * Административная область первого уровня (штат, провинция, область, край).
   * @returns region name / название области
   */
  getRegion(): string {
    return this.override.region ?? this.readRegion()
  }

  /**
   * Street or road name.
   *
   * Название улицы или дороги.
   * @returns street name / название улицы
   */
  getStreet(): string {
    return this.override.street ?? this.readStreet()
  }

  /**
   * Provider-reported place categories or types.
   *
   * Типы или категории места от провайдера.
   * @returns list of types / список типов
   */
  getTypes(): readonly string[] {
    return this.readTypes()
  }

  /**
   * Overrides the city name.
   *
   * Переопределяет название города.
   * @param name new city name / новое название города
   */
  setCity(name: string): this {
    this.override.city = name
    return this
  }

  /**
   * Overrides the country name.
   *
   * Переопределяет название страны.
   * @param name new country name / новое название страны
   */
  setCountry(name: string): this {
    this.override.country = name
    return this
  }

  /**
   * Overrides the country code (normalized to uppercase) together with the localized country name.
   * Unknown codes are ignored.
   *
   * Переопределяет код страны (в верхнем регистре) вместе с её локализованным названием.
   * Неизвестные коды игнорируются.
   * @param code ISO 3166-1 alpha-2 country code / код страны
   */
  setCountryCode(code: string): this {
    const normalizedCode = code.toUpperCase()
    const countryName = new GeoIntl(this.language).countryName(normalizedCode)

    if (countryName) {
      this.override.countryCode = normalizedCode
      this.override.country = countryName
    }

    return this
  }

  /**
   * Overrides the district name.
   *
   * Переопределяет название района.
   * @param name new district name / новое название района
   */
  setDistrict(name: string): this {
    this.override.district = name
    return this
  }

  /**
   * Overrides the formatted address.
   *
   * Переопределяет полный адрес.
   * @param address new formatted address / новый полный адрес
   */
  setFormattedAddress(address: string): this {
    this.override.formattedAddress = address
    return this
  }

  /**
   * Overrides the house number.
   *
   * Переопределяет номер дома.
   * @param houseNumber new house number / новый номер дома
   */
  setHouseNumber(houseNumber: string): this {
    this.override.houseNumber = houseNumber
    return this
  }

  /**
   * Overrides the postal code.
   *
   * Переопределяет почтовый индекс.
   * @param postalCode new postal code / новый почтовый индекс
   */
  setPostalCode(postalCode: string): this {
    this.override.postalCode = postalCode
    return this
  }

  /**
   * Overrides the region name.
   *
   * Переопределяет название области.
   * @param name new region name / новое название области
   */
  setRegion(name: string): this {
    this.override.region = name
    return this
  }

  /**
   * Overrides the street name.
   *
   * Переопределяет название улицы.
   * @param name new street name / новое название улицы
   */
  setStreet(name: string): this {
    this.override.street = name
    return this
  }

  /**
   * Serializes the resolved place fields into a plain object snapshot.
   *
   * Сериализует итоговые поля места в плоский снимок объекта.
   * @returns plain place data object / плоский объект с данными места
   */
  toJSON(): MapPlaceData {
    return {
      id: this.getId(),
      name: this.getName(),
      formattedAddress: this.getFormattedAddress(),
      country: this.getCountry(),
      countryCode: this.getCountryCode(),
      region: this.getRegion(),
      city: this.getCity(),
      district: this.getDistrict(),
      street: this.getStreet(),
      houseNumber: this.getHouseNumber(),
      postalCode: this.getPostalCode(),
      coordinates: this.getCoordinates(),
      bounds: this.getBounds(),
      types: this.getTypes()
    }
  }

  /**
   * Reads the bounding box from the raw response.
   *
   * Читает границы области из ответа.
   */
  protected readBounds(): MapBounds | undefined {
    return undefined
  }

  /**
   * Reads the district from the raw response.
   *
   * Читает район из ответа.
   */
  protected readDistrict(): string {
    return ''
  }

  /**
   * Reads the house number from the raw response.
   *
   * Читает номер дома из ответа.
   */
  protected readHouseNumber(): string {
    return ''
  }

  /**
   * Reads the postal code from the raw response.
   *
   * Читает почтовый индекс из ответа.
   */
  protected readPostalCode(): string {
    return ''
  }

  /**
   * Reads the street name from the raw response.
   *
   * Читает название улицы из ответа.
   */
  protected readStreet(): string {
    return ''
  }

  /**
   * Reads place types from the raw response.
   *
   * Читает типы места из ответа.
   */
  protected readTypes(): readonly string[] {
    return []
  }

  /** Reads the city from the raw response / Читает город из ответа */
  protected abstract readCity(): string

  /** Reads the coordinates from the raw response / Читает координаты из ответа */
  protected abstract readCoordinates(): MapCoordinates | undefined

  /** Reads the country name from the raw response / Читает название страны из ответа */
  protected abstract readCountry(): string

  /** Reads the country code from the raw response / Читает код страны из ответа */
  protected abstract readCountryCode(): string

  /** Reads the formatted address from the raw response / Читает полный адрес из ответа */
  protected abstract readFormattedAddress(): string

  /** Reads the provider identifier from the raw response / Читает идентификатор из ответа */
  protected abstract readId(): string

  /** Reads the display name from the raw response / Читает отображаемое название из ответа */
  protected abstract readName(): string

  /** Reads the region name from the raw response / Читает название области из ответа */
  protected abstract readRegion(): string
}
