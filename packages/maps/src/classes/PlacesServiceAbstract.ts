import {
  ErrorCenter,
  isFilled,
  uniqueArray,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import type { PlaceAbstract } from './PlaceAbstract'
import type { PlaceRulesAbstract } from './PlaceRulesAbstract'
import type {
  MapsCoordinates,
  PlaceAddressSearchOptions,
  PlaceKind,
  PlaceSearchOptions
} from '../types/mapsTypes'

/**
 * Search of places: autocomplete, geocoding and reverse geocoding.
 * Failures of the provider are reported to ErrorCenter and give an empty result.
 *
 * Поиск мест: автодополнение, прямое и обратное геокодирование.
 * Ошибки провайдера передаются в ErrorCenter, а результат получается пустым.
 */
export abstract class PlacesServiceAbstract<T, Place extends PlaceAbstract<T>> {
  /**
   * Constructor
   * @param rules rules applied to found places / правила для найденных мест
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly rules?: PlaceRulesAbstract<T, Place>,
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
  }

  /**
   * Converts an address into coordinates.
   *
   * Преобразует адрес в координаты.
   * @param address address / адрес
   * @param options search options / параметры поиска
   * @returns coordinates of the best match / координаты лучшего совпадения
   */
  async geocode(
    address: string,
    options: PlaceAddressSearchOptions = {}
  ): Promise<MapsCoordinates | undefined> {
    const places = await this.searchPlaces(address, options)

    return places
      .find(place => place.getCoordinates())
      ?.getCoordinates()
  }

  /**
   * Returns the place located at the coordinates.
   *
   * Возвращает место по координатам.
   * @param coordinates point / точка
   * @returns found place, empty if nothing is found / найденное место, пустое, если ничего не найдено
   */
  async reverseGeocode(coordinates: MapsCoordinates): Promise<Place> {
    try {
      const place = await this.fetchByCoordinates(coordinates)
      return this.rules ? await this.rules.apply(place) : place
    } catch (error) {
      this.errorCenter.on({ group: 'maps', code: 'reverseGeocode', details: error })
    }

    return this.createEmptyPlace()
  }

  /**
   * Returns full addresses by a partial input.
   *
   * Возвращает полные адреса по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   */
  async searchAddresses(query: string, options: PlaceAddressSearchOptions = {}): Promise<string[]> {
    const places = await this.searchPlaces(query, options)
    return this.toNames(places, place => place.getFormattedAddress())
  }

  /**
   * Returns city names by a partial input.
   *
   * Возвращает названия городов по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   */
  async searchCities(query: string, options: PlaceSearchOptions = {}): Promise<string[]> {
    const places = await this.findPlaces(query, options.countryCode, options.strict ? 'city' : undefined)
    return this.toNames(places, place => place.getCity())
  }

  /**
   * Returns country names by a partial input.
   *
   * Возвращает названия стран по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   */
  async searchCountries(query: string, options: PlaceSearchOptions = {}): Promise<string[]> {
    const places = await this.findPlaces(query, options.countryCode, options.strict ? 'country' : undefined)
    return this.toNames(places, place => place.getCountry())
  }

  /**
   * Returns places with their data by a partial input.
   *
   * Возвращает места с данными по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   */
  async searchPlaces(query: string, options: PlaceAddressSearchOptions = {}): Promise<Place[]> {
    const fullQuery = options.city && isFilled(query.trim())
      ? `${options.city}, ${query}`
      : query

    return this.findPlaces(fullQuery, options.countryCode)
  }

  /**
   * Returns region names by a partial input.
   *
   * Возвращает названия областей по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   */
  async searchRegions(query: string, options: PlaceSearchOptions = {}): Promise<string[]> {
    const places = await this.findPlaces(query, options.countryCode, options.strict ? 'region' : undefined)
    return this.toNames(places, place => place.getRegion())
  }

  /**
   * Creates a place without data.
   *
   * Создаёт место без данных.
   */
  protected abstract createEmptyPlace(): Place

  /**
   * Requests the place located at the coordinates from the provider.
   *
   * Запрашивает у провайдера место по координатам.
   * @param coordinates point / точка
   */
  protected abstract fetchByCoordinates(coordinates: MapsCoordinates): Promise<Place>

  /**
   * Requests autocomplete suggestions with their data from the provider.
   *
   * Запрашивает у провайдера подсказки автодополнения вместе с данными.
   * @param query typed text / введённый текст
   * @param countryCodes countries to search in, empty for all / страны поиска, пусто для всех
   * @param kind kind of entity to search for / тип искомого объекта
   */
  protected abstract fetchSuggestions(
    query: string,
    countryCodes: readonly string[],
    kind?: PlaceKind
  ): Promise<Place[]>

  /**
   * Searches places, applies the rules and keeps the requested country only.
   *
   * Ищет места, применяет правила и оставляет только запрошенную страну.
   * @param query typed text / введённый текст
   * @param countryCode requested country / запрошенная страна
   * @param kind kind of entity to search for / тип искомого объекта
   */
  protected async findPlaces(
    query: string,
    countryCode?: string,
    kind?: PlaceKind
  ): Promise<Place[]> {
    if (!isFilled(query.trim())) {
      return []
    }

    try {
      const code = countryCode?.toUpperCase()
      const countryCodes = code
        ? this.rules?.getSecondaryCountryCodes(code) ?? [code]
        : []
      const suggestions = await this.fetchSuggestions(query, countryCodes, kind)
      const places = this.rules
        ? await this.rules.applyList(suggestions)
        : suggestions.filter(place => place.is())

      return code
        ? places.filter(place => place.getCountryCode() === code)
        : places
    } catch (error) {
      this.errorCenter.on({ group: 'maps', code: 'search', details: error })
    }

    return []
  }

  /**
   * Collects unique non empty values of places.
   *
   * Собирает уникальные непустые значения мест.
   * @param places list of places / список мест
   * @param read reads a value of a place / получает значение из места
   */
  protected toNames(places: readonly Place[], read: (place: Place) => string): string[] {
    return uniqueArray(places.map(read))
      .filter(name => isFilled(name))
  }
}
