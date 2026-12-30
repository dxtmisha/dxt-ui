import {
  ErrorCenterThrowInstance,
  type ApiInstance,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { MapboxPlace } from './MapboxPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { MapboxMapLoader } from './MapboxMapLoader'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'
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

/** Minimum result limit accepted by Mapbox Geocoding API v6 / Минимальный лимит результатов Mapbox Geocoding v6 */
const MAPBOX_LIMIT_MIN = 1

/** Maximum result limit accepted by Mapbox Geocoding API v6 / Максимальный лимит результатов Mapbox Geocoding v6 */
const MAPBOX_LIMIT_MAX = 10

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
    rules?: PlaceRulesContract<MapboxPlace>,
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
    const apiKey = this.resolveApiKey()
    const resolvedLanguage = language?.trim() || this.loader.getLanguage().trim()
    const response = await requestMapJson<MapboxGeocodingResponse>(
      this.apiClient,
      'reverse',
      {
        longitude: coordinates.longitude,
        latitude: coordinates.latitude,
        access_token: apiKey,
        ...(resolvedLanguage && { language: resolvedLanguage })
      },
      undefined,
      this.errorCenter
    )

    const feature = response?.features?.[0]
    return feature ? new MapboxPlace(feature, resolvedLanguage) : this.createEmptyPlace()
  }

  /**
   * Mapbox Geocoding v6 does not provide a standalone ID lookup endpoint without Search Box API.
   *
   * Mapbox Geocoding v6 не предоставляет отдельного эндпоинта поиска по ID без Search Box API.
   */
  protected async fetchById(_placeId: string, _language?: string): Promise<MapboxPlace> {
    return this.createEmptyPlace()
  }

  /**
   * Returns the original place directly since Mapbox Geocoding v6 lacks an ID lookup endpoint.
   *
   * Возвращает исходное место без повторного запроса, так как Mapbox Geocoding v6 не поддерживает поиск по ID.
   */
  protected async fetchNeutralPlace(place: MapboxPlace): Promise<MapboxPlace> {
    return place
  }

  /** Searches Mapbox `/forward` geocoding endpoint / Прямой поиск через `/forward` */
  protected async fetchPlaces(
    query: string,
    countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<MapboxPlace[]> {
    if (options.limit !== undefined && Number.isFinite(options.limit) && Math.trunc(options.limit) <= 0) {
      return []
    }

    const apiKey = this.resolveApiKey()
    const resolvedLanguage = options.language?.trim() || this.loader.getLanguage().trim()
    const mapboxType = type ? MAPBOX_PLACE_TYPES[type] : undefined
    const normalizedCountryCodes = countryCodes
      .map(code => code.trim().toLowerCase())
      .filter(Boolean)
    const validNear = options.near && isValidCoordinates(options.near) ? options.near : undefined
    const bounds = options.bounds
    const validBounds = bounds && isValidCoordinates(bounds.southwest) && isValidCoordinates(bounds.northeast)
      ? bounds
      : undefined
    const response = await requestMapJson<MapboxGeocodingResponse>(
      this.apiClient,
      'forward',
      {
        q: query,
        access_token: apiKey,
        ...(resolvedLanguage && { language: resolvedLanguage }),
        autocomplete: true,
        limit: this.resolveLimit(options.limit),
        ...(normalizedCountryCodes.length > 0 && {
          country: normalizedCountryCodes.join(',')
        }),
        ...(mapboxType && { types: mapboxType }),
        ...(validNear && {
          proximity: `${validNear.longitude},${validNear.latitude}`
        }),
        ...(validBounds && {
          bbox: [
            validBounds.southwest.longitude,
            validBounds.southwest.latitude,
            validBounds.northeast.longitude,
            validBounds.northeast.latitude
          ].join(',')
        })
      },
      undefined,
      this.errorCenter
    )

    return (response?.features ?? []).map(feature => new MapboxPlace(feature, resolvedLanguage))
  }

  /** Returns the trimmed Mapbox API key or throws a structured error / Возвращает ключ API Mapbox или выбрасывает ошибку */
  private resolveApiKey(): string {
    const apiKey = this.loader.getApiKey()

    if (!apiKey) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'apiKeyMissing',
        message: 'API key is required for map provider "mapbox"'
      })
    }

    return apiKey
  }

  /** Clamps result limit to Mapbox Geocoding API v6 bounds (1..10) / Ограничивает лимит диапазоном Mapbox (1..10) */
  private resolveLimit(limit?: number): number {
    if (limit === undefined || !Number.isFinite(limit)) {
      return MAPBOX_LIMIT_MAX
    }

    return Math.min(MAPBOX_LIMIT_MAX, Math.max(MAPBOX_LIMIT_MIN, Math.trunc(limit)))
  }
}
