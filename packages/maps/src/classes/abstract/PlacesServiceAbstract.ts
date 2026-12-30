import {
  ErrorCenter,
  ErrorCenterError,
  isFilled,
  uniqueArray,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { PlaceAbstract } from './PlaceAbstract'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'
import type {
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceDetailsOptions,
  PlaceNearbySearchOptions,
  PlaceReverseGeocodeOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'

/**
 * Search of places: lightweight autocomplete, place details, geocoding, reverse geocoding and nearby search.
 * Provider failures are reported to ErrorCenter and return empty results.
 *
 * Поиск мест: лёгкое автодополнение, детали места, прямое и обратное геокодирование, поиск поблизости.
 * Ошибки провайдера передаются в ErrorCenter, а методы возвращают пустой результат.
 */
export abstract class PlacesServiceAbstract<RawPlace, Place extends PlaceAbstract<RawPlace>> {
  /**
   * Constructor
   * @param rules rules applied to resolved places / правила для найденных мест
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly rules?: PlaceRulesContract<Place>,
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
  }

  /**
   * Loads full place details by provider identifier.
   *
   * Загружает полную информацию о месте по идентификатору провайдера.
   * @param placeId provider place identifier / идентификатор места у провайдера
   * @param options details options / параметры запроса деталей
   * @returns found place or empty place / найденное место или пустое место
   */
  async getPlaceById(
    placeId: string,
    options: PlaceDetailsOptions = {}
  ): Promise<Place> {
    if (!isFilled(placeId.trim())) {
      return this.createEmptyPlace()
    }

    try {
      const place = await this.fetchById(placeId, options.language)
      return this.applyRules(place)
    } catch (error) {
      this.reportError('placeDetails', error)
    }

    return this.createEmptyPlace()
  }

  /**
   * Returns lightweight autocomplete suggestions for partial user input.
   *
   * Возвращает лёгкие подсказки автодополнения по части ввода пользователя.
   * @param query typed text / введённый текст
   * @param options autocomplete options / параметры автодополнения
   * @returns list of suggestions / список подсказок
   */
  async autocomplete(
    query: string,
    options: PlaceAutocompleteOptions = {}
  ): Promise<PlaceSuggestion[]> {
    const trimmedQuery = this.buildQuery(query, options.city)

    if (!isFilled(trimmedQuery)) {
      return []
    }

    try {
      const countryCodes = this.resolveCountryCodes(options.countryCode)
      const suggestions = await this.fetchAutocomplete(trimmedQuery, countryCodes, options)
      return this.applyLimit(suggestions, options.limit)
    } catch (error) {
      this.reportError('autocomplete', error)
    }

    return []
  }

  /**
   * Converts an address string into geographic coordinates.
   *
   * Преобразует текстовый адрес в географические координаты.
   * @param address address text / текст адреса
   * @param options search options / параметры поиска
   * @returns coordinates of the best match / координаты лучшего совпадения
   */
  async geocode(
    address: string,
    options: PlaceAddressSearchOptions = {}
  ): Promise<MapCoordinates | undefined> {
    const places = await this.searchPlaces(address, options)
    return places
      .find(place => place.getCoordinates() !== undefined)
      ?.getCoordinates()
  }

  /**
   * Finds the place located at the provided coordinates.
   *
   * Возвращает место по координатам.
   * @param coordinates target point / целевая точка
   * @param options reverse geocoding options / параметры обратного геокодирования
   * @returns found place or empty place / найденное место или пустое место
   */
  async reverseGeocode(
    coordinates: MapCoordinates,
    options: PlaceReverseGeocodeOptions = {}
  ): Promise<Place> {
    if (!isValidCoordinates(coordinates)) {
      return this.createEmptyPlace()
    }

    try {
      const place = await this.fetchByCoordinates(coordinates, options.language)
      return this.applyRules(place)
    } catch (error) {
      this.reportError('reverseGeocode', error)
    }

    return this.createEmptyPlace()
  }

  /**
   * Returns unique formatted addresses for partial input.
   *
   * Возвращает уникальные полные адреса по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   * @returns list of addresses / список адресов
   */
  async searchAddresses(
    query: string,
    options: PlaceAddressSearchOptions = {}
  ): Promise<string[]> {
    const places = await this.searchPlaces(query, options)
    return this.toNames(places, place => place.getFormattedAddress())
  }

  /**
   * Returns unique city names for partial input.
   *
   * Возвращает уникальные названия городов по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   * @returns list of city names / список названий городов
   */
  async searchCities(
    query: string,
    options: PlaceSearchOptions = {}
  ): Promise<string[]> {
    const places = await this.findPlaces(query, options, options.strict ? 'city' : undefined)
    return this.toNames(places, place => place.getCity())
  }

  /**
   * Returns unique country names for partial input.
   *
   * Возвращает уникальные названия стран по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   * @returns list of country names / список названий стран
   */
  async searchCountries(
    query: string,
    options: PlaceSearchOptions = {}
  ): Promise<string[]> {
    const places = await this.findPlaces(query, options, options.strict ? 'country' : undefined)
    return this.toNames(places, place => place.getCountry())
  }

  /**
   * Searches for places near the given coordinates.
   *
   * Ищет места поблизости от указанных координат.
   * @param coordinates center coordinates / координаты центра поиска
   * @param options nearby search options / параметры поиска поблизости
   * @returns list of nearby places / список ближайших мест
   */
  async searchNearby(
    coordinates: MapCoordinates,
    options: PlaceNearbySearchOptions = {}
  ): Promise<Place[]> {
    if (!isValidCoordinates(coordinates)) {
      return []
    }

    try {
      const results = await this.fetchNearby(coordinates, options)
      const processed = this.rules
        ? await this.rules.applyList(results, place => this.fetchNeutralPlace(place))
        : results.filter(place => place.hasData())

      return this.applyLimit(processed, options.limit)
    } catch (error) {
      this.reportError('searchNearby', error)
    }

    return []
  }

  /**
   * Searches for full places matching partial text input.
   *
   * Возвращает места с полными данными по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   * @returns list of places / список мест
   */
  async searchPlaces(
    query: string,
    options: PlaceAddressSearchOptions = {}
  ): Promise<Place[]> {
    const fullQuery = this.buildQuery(query, options.city)
    return this.findPlaces(fullQuery, options)
  }

  /**
   * Returns unique region names for partial input.
   *
   * Возвращает уникальные названия областей по части ввода.
   * @param query typed text / введённый текст
   * @param options search options / параметры поиска
   * @returns list of region names / список названий областей
   */
  async searchRegions(
    query: string,
    options: PlaceSearchOptions = {}
  ): Promise<string[]> {
    const places = await this.findPlaces(query, options, options.strict ? 'region' : undefined)
    return this.toNames(places, place => place.getRegion())
  }

  /**
   * Truncates a result list according to a finite non-negative limit.
   *
   * Ограничивает список результатов по конечному неотрицательному лимиту.
   * @param items source items / исходный список
   * @param limit optional maximum count / необязательный лимит
   */
  protected applyLimit<Item>(items: readonly Item[], limit?: number): Item[] {
    if (limit !== undefined && Number.isFinite(limit)) {
      return items.slice(0, Math.max(0, Math.trunc(limit)))
    }

    return [...items]
  }

  /**
   * Applies configured rules to a single place.
   *
   * Применяет настроенные правила к одному месту.
   * @param place target place / целевое место
   * @returns normalized place / нормализованное место
   */
  protected async applyRules(place: Place): Promise<Place> {
    if (!this.rules || !place.hasData()) {
      return place
    }

    return this.rules.apply(place, item => this.fetchNeutralPlace(item))
  }

  /**
   * Combines optional city prefix with the search query.
   *
   * Объединяет необязательный префикс города с текстом запроса.
   * @param query raw query text / исходный текст запроса
   * @param city optional city name / необязательное название города
   * @returns trimmed query string / подготовленная строка запроса
   */
  protected buildQuery(query: string, city?: string): string {
    const trimmed = query.trim()

    if (!isFilled(trimmed)) {
      return ''
    }

    if (city && isFilled(city.trim())) {
      return `${city.trim()}, ${trimmed}`
    }

    return trimmed
  }

  /**
   * Creates an empty place instance.
   *
   * Создаёт пустой экземпляр места.
   */
  protected abstract createEmptyPlace(): Place

  /**
   * Fetches lightweight autocomplete suggestions from the provider.
   *
   * Запрашивает лёгкие подсказки автодополнения у провайдера.
   * @param query prepared query text / подготовленный текст запроса
   * @param countryCodes countries to filter by, empty for worldwide / коды стран для фильтрации
   * @param options autocomplete options / параметры автодополнения
   */
  protected abstract fetchAutocomplete(
    query: string,
    countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]>

  /**
   * Fetches a place at the given coordinates from the provider.
   *
   * Запрашивает место по координатам у провайдера.
   * @param coordinates target coordinates / целевые координаты
   * @param language optional response language / необязательный язык ответа
   */
  protected abstract fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<Place>

  /**
   * Fetches full details of a place by identifier.
   *
   * Запрашивает полные данные о месте по идентификатору.
   * @param placeId provider place identifier / идентификатор места у провайдера
   * @param language optional response language / необязательный язык ответа
   */
  protected abstract fetchById(
    placeId: string,
    language?: string
  ): Promise<Place>

  /**
   * Fetches places near the given coordinates. Providers that do not support nearby search return an empty array.
   *
   * Запрашивает места рядом с координатами. Провайдеры без поддержки поиска поблизости возвращают пустой массив.
   * @param _coordinates center coordinates / координаты центра
   * @param _options nearby search options / параметры поиска
   */
  protected async fetchNearby(
    _coordinates: MapCoordinates,
    _options: PlaceNearbySearchOptions
  ): Promise<Place[]> {
    return []
  }

  /**
   * Loads the place in English so declarative rule conditions remain language-independent.
   *
   * Загружает место на английском языке, чтобы условия правил не зависели от локали пользователя.
   * @param place original place / исходное место
   */
  protected async fetchNeutralPlace(place: Place): Promise<Place> {
    const id = place.getId()

    if (!id) {
      return place
    }

    try {
      const neutralPlace = await this.fetchById(id, 'en')
      return neutralPlace.hasData() ? neutralPlace : place
    } catch (error) {
      this.reportError('neutralPlace', error)
    }

    return place
  }

  /**
   * Fetches full place objects matching the query from the provider.
   *
   * Запрашивает у провайдера полные объекты мест по запросу.
   * @param query prepared query text / подготовленный текст запроса
   * @param countryCodes countries to search in, empty for worldwide / коды стран для поиска
   * @param options search options / параметры поиска
   * @param type optional entity type filter / необязательный фильтр типа объекта
   */
  protected abstract fetchPlaces(
    query: string,
    countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<Place[]>

  /**
   * Runs place search, applies normalization rules and filters to the requested country code.
   *
   * Выполняет поиск мест, применяет правила и фильтрует результаты по запрошенной стране.
   * @param query prepared query / подготовленный запрос
   * @param options search options / параметры поиска
   * @param type optional entity type filter / необязательный фильтр типа объекта
   */
  protected async findPlaces(
    query: string,
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<Place[]> {
    if (!isFilled(query.trim())) {
      return []
    }

    try {
      const requestedCountry = options.countryCode?.trim().toUpperCase()
      const countryCodes = this.resolveCountryCodes(requestedCountry)
      const rawPlaces = await this.fetchPlaces(query, countryCodes, options, type)
      const normalizedPlaces = this.rules
        ? await this.rules.applyList(rawPlaces, place => this.fetchNeutralPlace(place))
        : rawPlaces.filter(place => place.hasData())

      const filteredPlaces = requestedCountry
        ? normalizedPlaces.filter(place => place.getCountryCode() === requestedCountry)
        : normalizedPlaces

      return this.applyLimit(filteredPlaces, options.limit)
    } catch (error) {
      this.reportError('search', error)
    }

    return []
  }

  /**
   * Reports an error to ErrorCenter without double-reporting already handled `ErrorCenterError` instances.
   *
   * Отправляет ошибку в ErrorCenter без дублирования уже обработанных `ErrorCenterError`.
   * @param code error code / код ошибки
   * @param error caught error / перехваченная ошибка
   */
  protected reportError(code: string, error: unknown): void {
    if (!(error instanceof ErrorCenterError)) {
      this.errorCenter.on({ group: 'maps', code, details: error })
    }
  }

  /**
   * Resolves requested country code together with configured secondary country codes.
   *
   * Возвращает запрошенный код страны вместе с настроенными дополнительными странами.
   * @param countryCode optional ISO 3166-1 alpha-2 code / необязательный код страны
   */
  protected resolveCountryCodes(countryCode?: string): string[] {
    if (!countryCode) {
      return []
    }

    const normalizedCode = countryCode.trim().toUpperCase()

    if (!normalizedCode) {
      return []
    }

    return this.rules?.getSecondaryCountryCodes(normalizedCode) ?? [normalizedCode]
  }

  /**
   * Collects unique non-empty values projected from a list of places.
   *
   * Собирает уникальные непустые значения из списка мест.
   * @param places list of places / список мест
   * @param selector projection function / функция извлечения значения
   */
  protected toNames(places: readonly Place[], selector: (place: Place) => string): string[] {
    return uniqueArray(places.map(selector))
      .filter(name => isFilled(name))
  }
}
