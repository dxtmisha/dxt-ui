/// <reference types="google.maps" />

import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from './PlacesServiceAbstract'
import { GooglePlace } from './GooglePlace'
import { fetchGooglePlace } from '../functions/fetchGooglePlace'

import type { GoogleMapsLoader } from './GoogleMapsLoader'
import type { PlaceRulesAbstract } from './PlaceRulesAbstract'
import type { MapsCoordinates, PlaceKind } from '../types/mapsTypes'

/** Autocomplete type filters by the kind of entity / Фильтры типов автодополнения по виду объекта */
const PRIMARY_TYPES: Record<PlaceKind, string> = {
  country: 'country',
  region: 'administrative_area_level_1',
  city: '(cities)'
}

/** Maximum number of region codes accepted by Google / Максимум кодов стран, принимаемых Google */
const REGION_CODES_LIMIT = 15

/** Geocoding results that do not describe an address / Результаты геокодирования, не описывающие адрес */
const SKIPPED_RESULT_TYPES = ['plus_code', 'premise']

/**
 * Search of places with Google Places API (New) and Geocoding API.
 * Every suggestion is completed by a Place Details request, which Google bills separately.
 *
 * Поиск мест через Google Places API (New) и Geocoding API.
 * Каждая подсказка дополняется запросом Place Details, который Google тарифицирует отдельно.
 */
export class GooglePlacesService extends PlacesServiceAbstract<google.maps.places.Place, GooglePlace> {
  /**
   * Constructor
   * @param loader Google Maps loader / загрузчик Google Maps
   * @param rules rules applied to found places / правила для найденных мест
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoogleMapsLoader,
    rules?: PlaceRulesAbstract<google.maps.places.Place, GooglePlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
  }

  /**
   * Creates a place without data.
   *
   * Создаёт место без данных.
   * @returns empty place / пустое место
   */
  protected createEmptyPlace(): GooglePlace {
    return new GooglePlace(undefined, this.loader.getLanguage())
  }

  /**
   * Finds the address at the coordinates with the geocoder and loads its place.
   *
   * Находит геокодером адрес по координатам и загружает его место.
   * @param coordinates point / точка
   */
  protected async fetchByCoordinates(coordinates: MapsCoordinates): Promise<GooglePlace> {
    const { Geocoder } = await this.loader.importLibrary('geocoding')
    const { results } = await new Geocoder().geocode({
      location: { lat: coordinates.latitude, lng: coordinates.longitude },
      language: this.loader.getLanguage()
    })
    const result = results.find(
      item => !item.types.some(type => SKIPPED_RESULT_TYPES.includes(type))
    )

    if (!result) {
      return this.createEmptyPlace()
    }

    const { Place } = await this.loader.importLibrary('places')
    const place = await fetchGooglePlace(
      new Place({ id: result.place_id, requestedLanguage: this.loader.getLanguage() })
    )

    return new GooglePlace(place, this.loader.getLanguage())
  }

  /**
   * Loads the place of one suggestion.
   *
   * Загружает место одной подсказки.
   * @param suggestion autocomplete suggestion / подсказка автодополнения
   * @returns place, empty if it cannot be loaded / место, пустое, если загрузить не удалось
   */
  protected async fetchBySuggestion(
    suggestion: google.maps.places.AutocompleteSuggestion
  ): Promise<GooglePlace> {
    const prediction = suggestion.placePrediction

    if (prediction) {
      try {
        const place = await fetchGooglePlace(prediction.toPlace())
        return new GooglePlace(place, this.loader.getLanguage())
      } catch (error) {
        this.errorCenter.on({ group: 'maps', code: 'placeDetails', details: error })
      }
    }

    return this.createEmptyPlace()
  }

  /**
   * Requests suggestions and loads their places. A failed place is skipped.
   *
   * Запрашивает подсказки и загружает их места. Место с ошибкой пропускается.
   * @param query typed text / введённый текст
   * @param countryCodes countries to search in, empty for all / страны поиска, пусто для всех
   * @param kind kind of entity to search for / тип искомого объекта
   */
  protected async fetchSuggestions(
    query: string,
    countryCodes: readonly string[],
    kind?: PlaceKind
  ): Promise<GooglePlace[]> {
    const { AutocompleteSuggestion } = await this.loader.importLibrary('places')
    const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input: query,
      language: this.loader.getLanguage(),
      region: this.loader.getRegion(),
      ...(countryCodes.length > 0 && {
        includedRegionCodes: countryCodes
          .slice(0, REGION_CODES_LIMIT)
          .map(code => this.toRegionCode(code))
      }),
      ...(kind && { includedPrimaryTypes: [PRIMARY_TYPES[kind]] })
    })
    const places = await Promise.all(
      suggestions.map(suggestion => this.fetchBySuggestion(suggestion))
    )

    return places.filter(place => place.is())
  }

  /**
   * Converts a country code into the region code of Google, which follows ccTLD.
   *
   * Преобразует код страны в код региона Google, который следует ccTLD.
   * @param countryCode ISO 3166-1 alpha-2 code / код страны
   */
  protected toRegionCode(countryCode: string): string {
    return countryCode === 'GB' ? 'uk' : countryCode.toLowerCase()
  }
}
