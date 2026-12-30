import type { ApiInstance, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { MapboxPlace } from './MapboxPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import type { MapboxMapLoader } from './MapboxMapLoader'
import type { PlaceRules } from '../abstract/PlaceRules'
import type {
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'
import type { MapboxFeature, MapboxGeocodingResponse } from '../../types/mapboxTypes'

/** Mapbox Geocoding v6 type filter mapping / Соответствие типов запросов Mapbox Geocoding v6 */
const MAPBOX_PLACE_TYPES: Partial<Record<PlaceType, string>> = {
  country: 'country',
  region: 'region',
  city: 'place',
  district: 'district',
  street: 'street',
  address: 'address'
}

/**
 * Places and geocoding service powered by Mapbox Geocoding API v6.
 *
 * Сервис поиска мест и геокодирования на базе Mapbox Geocoding API v6.
 */
export class MapboxPlacesService extends PlacesServiceAbstract<MapboxFeature, MapboxPlace> {
  /** Isolated HTTP client for Mapbox Geocoding API / Изолированный HTTP-клиент */
  private readonly apiClient: ApiInstance

  /**
   * Constructor
   * @param loader Mapbox loader / загрузчик Mapbox
   * @param rules optional place rules / необязательные правила нормализации
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: MapboxMapLoader,
    rules?: PlaceRules<MapboxFeature, MapboxPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.apiClient = createMapApiClient(loader.getGeocodingUrl())
  }

  /** Creates an empty Mapbox place / Создаёт пустое место Mapbox */
  protected createEmptyPlace(): MapboxPlace {
    return new MapboxPlace(undefined, this.loader.getLanguage())
  }

  /** Fetches autocomplete suggestions via Mapbox forward geocoding / Подсказки автодополнения */
  protected async fetchAutocomplete(
    query: string,
    countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const places = await this.fetchPlaces(query, countryCodes, options, options.type)

    return places.map((place) => {
      const title = place.getName() || place.getFormattedAddress()
      const subtitle = place.getRaw()?.properties?.place_formatted ?? ''
      return {
        id: place.getId(),
        title,
        subtitle,
        fullText: place.getFormattedAddress() || title,
        types: place.getTypes(),
        coordinates: place.getCoordinates()
      }
    })
  }

  /** Reverse geocodes coordinates using Mapbox `/reverse` / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<MapboxPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<MapboxGeocodingResponse>(this.apiClient, 'reverse', {
      longitude: coordinates.longitude,
      latitude: coordinates.latitude,
      access_token: this.loader.getApiKey(),
      language: resolvedLanguage
    })

    const feature = response?.features?.[0]
    return feature ? new MapboxPlace(feature, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Mapbox Geocoding v6 does not provide a standalone ID lookup endpoint without Search Box API */
  protected async fetchById(_placeId: string, _language?: string): Promise<MapboxPlace> {
    return this.createEmptyPlace()
  }

  /** Searches Mapbox `/forward` geocoding endpoint / Прямой поиск через `/forward` */
  protected async fetchPlaces(
    query: string,
    countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<MapboxPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const mapboxType = type ? MAPBOX_PLACE_TYPES[type] : undefined
    const response = await requestMapJson<MapboxGeocodingResponse>(this.apiClient, 'forward', {
      q: query,
      access_token: this.loader.getApiKey(),
      language: resolvedLanguage,
      autocomplete: true,
      limit: options.limit ?? 10,
      ...(countryCodes.length > 0 && {
        country: countryCodes.map(code => code.toLowerCase()).join(',')
      }),
      ...(mapboxType && { types: mapboxType }),
      ...(options.near && {
        proximity: `${options.near.longitude},${options.near.latitude}`
      }),
      ...(options.bounds && {
        bbox: [
          options.bounds.southwest.longitude,
          options.bounds.southwest.latitude,
          options.bounds.northeast.longitude,
          options.bounds.northeast.latitude
        ].join(',')
      })
    })

    return (response?.features ?? []).map(feature => new MapboxPlace(feature, resolvedLanguage))
  }
}
