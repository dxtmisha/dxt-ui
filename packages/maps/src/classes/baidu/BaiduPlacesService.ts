import {
  isObjectNotArray,
  type ApiInstance,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { BaiduPlace } from './BaiduPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { BaiduMapLoader } from './BaiduMapLoader'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'
import type {
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceNearbySearchOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'
import type {
  BaiduGeocodingResponse,
  BaiduPlaceDetailResponse,
  BaiduPlaceSearchResponse,
  BaiduRawPlace,
  BaiduReverseGeocodingResponse,
  BaiduSuggestionResponse
} from '../../types/baiduMapsTypes'

/** Default nationwide region scope for Baidu search / Регион по умолчанию для поиска по всему Китаю в Baidu */
const DEFAULT_BAIDU_REGION = '全国'

/** Default nearby search radius in meters / Радиус поиска поблизости по умолчанию в метрах */
const DEFAULT_NEARBY_RADIUS = 1000

/** Maximum Baidu nearby search radius in meters / Максимальный радиус поиска поблизости Baidu в метрах */
const MAX_NEARBY_RADIUS = 50_000

/** Default page size for Baidu place search / Размер страницы поиска Baidu по умолчанию */
const DEFAULT_PAGE_LIMIT = 10

/** Maximum page size supported by Baidu place search v2 / Максимальный размер страницы Baidu place search v2 */
const MAX_PAGE_LIMIT = 20

/**
 * Places and geocoding service built on Baidu Maps (百度地图) Web Service API.
 * Automatically converts coordinates between BD-09 and the loader's public coordinate system.
 *
 * Сервис поиска мест и геокодирования на базе Baidu Maps (百度地图) Web Service API.
 * Автоматически преобразует координаты между BD-09 и внешней системой координат загрузчика.
 */
export class BaiduPlacesService extends PlacesServiceAbstract<BaiduRawPlace, BaiduPlace> {
  /** Isolated HTTP client for Baidu Web Service API / Изолированный HTTP-клиент */
  private readonly apiClient: ApiInstance

  /**
   * Constructor
   * @param loader Baidu loader / загрузчик Baidu
   * @param rules optional normalization rules / необязательные правила нормализации
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: BaiduMapLoader,
    rules?: PlaceRulesContract<BaiduPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.apiClient = createMapApiClient(loader.getRestUrl())
  }

  /** Creates an empty Baidu place / Создаёт пустое место Baidu */
  protected createEmptyPlace(): BaiduPlace {
    return new BaiduPlace(undefined, this.loader.getLanguage(), this.loader.getCoordinateSystem())
  }

  /** Fetches autocomplete suggestions from Baidu `/place/v2/suggestion` / Подсказки автодополнения */
  protected async fetchAutocomplete(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const path = 'place/v2/suggestion'
    const response = await this.requestJson<BaiduSuggestionResponse>(path, {
      ak: this.loader.getRestApiKey(),
      query,
      region: options.city?.trim() || DEFAULT_BAIDU_REGION,
      output: 'json',
      ...(isValidCoordinates(options.near) && {
        location: this.formatProviderLocation(options.near)
      })
    })

    if (this.isErrorResponse(response, 'autocomplete', path)) {
      return []
    }

    const items = Array.isArray(response?.result) ? response.result : []

    return items.map((item, index) => {
      const title = item.name ?? ''
      const subtitle = [item.city, item.district, item.address].filter(Boolean).join(' ')
      const coordinates = this.parseProviderLocation(item.location)
      const trimmedTag = item.tag?.trim()

      return {
        id: item.uid?.trim() || `${index}-${title}`,
        title,
        subtitle,
        fullText: subtitle ? `${title}, ${subtitle}` : title,
        types: trimmedTag ? [trimmedTag] : undefined,
        coordinates
      }
    })
  }

  /** Reverse geocodes coordinates using Baidu `/reverse_geocoding/v3/` / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<BaiduPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const path = 'reverse_geocoding/v3/'
    const response = await this.requestJson<BaiduReverseGeocodingResponse>(path, {
      ak: this.loader.getRestApiKey(),
      output: 'json',
      coordtype: 'bd09ll',
      location: this.formatProviderLocation(coordinates)
    })

    if (this.isErrorResponse(response, 'reverseGeocode', path)) {
      return this.createEmptyPlace()
    }

    const result = response?.result

    return isObjectNotArray(result)
      ? new BaiduPlace(result, resolvedLanguage, this.loader.getCoordinateSystem())
      : this.createEmptyPlace()
  }

  /** Loads place details by UID using Baidu `/place/v2/detail` / Детали места по UID */
  protected async fetchById(placeId: string, language?: string): Promise<BaiduPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const path = 'place/v2/detail'
    const response = await this.requestJson<BaiduPlaceDetailResponse>(path, {
      ak: this.loader.getRestApiKey(),
      uid: placeId.trim(),
      output: 'json',
      scope: 2
    })

    if (this.isErrorResponse(response, 'placeDetails', path)) {
      return this.createEmptyPlace()
    }

    const result = response?.result

    return isObjectNotArray(result)
      ? new BaiduPlace(result, resolvedLanguage, this.loader.getCoordinateSystem())
      : this.createEmptyPlace()
  }

  /** Searches nearby places using Baidu `/place/v2/search` / Поиск ближайших мест */
  protected async fetchNearby(
    coordinates: MapCoordinates,
    options: PlaceNearbySearchOptions
  ): Promise<BaiduPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const path = 'place/v2/search'
    const response = await this.requestJson<BaiduPlaceSearchResponse>(path, {
      ak: this.loader.getRestApiKey(),
      query: options.query?.trim() || 'POI',
      location: this.formatProviderLocation(coordinates),
      radius: this.resolveRadius(options.radius),
      output: 'json',
      page_size: this.resolveLimit(options.limit)
    })

    if (this.isErrorResponse(response, 'searchNearby', path)) {
      return []
    }

    const results = Array.isArray(response?.results) ? response.results : []

    return results.map(
      item => new BaiduPlace(item, resolvedLanguage, this.loader.getCoordinateSystem())
    )
  }

  /** Searches places via Baidu `/place/v2/search` or `/geocoding/v3/` / Поиск мест */
  protected async fetchPlaces(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<BaiduPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const city = 'city' in options ? options.city?.trim() : undefined

    if (type === 'address') {
      const path = 'geocoding/v3/'
      const response = await this.requestJson<BaiduGeocodingResponse>(path, {
        ak: this.loader.getRestApiKey(),
        address: query,
        output: 'json',
        ...(city && { city })
      })

      if (this.isErrorResponse(response, 'search', path)) {
        return []
      }

      const result = response?.result
      const location = result?.location

      if (
        location?.lat === undefined
        || location.lng === undefined
        || !isValidCoordinates({ latitude: location.lat, longitude: location.lng })
      ) {
        return []
      }

      return [
        new BaiduPlace(
          {
            name: query,
            formatted_address: query,
            location,
            level: result?.level
          },
          resolvedLanguage,
          this.loader.getCoordinateSystem()
        )
      ]
    }

    const path = 'place/v2/search'
    const response = await this.requestJson<BaiduPlaceSearchResponse>(path, {
      ak: this.loader.getRestApiKey(),
      query,
      region: city || DEFAULT_BAIDU_REGION,
      output: 'json',
      page_size: this.resolveLimit(options.limit)
    })

    if (this.isErrorResponse(response, 'search', path)) {
      return []
    }

    const results = Array.isArray(response?.results) ? response.results : []

    return results.map(
      item => new BaiduPlace(item, resolvedLanguage, this.loader.getCoordinateSystem())
    )
  }

  /** Reports Baidu API-level error responses (`status !== 0`) / Проверяет и логирует ошибки API Baidu */
  private isErrorResponse(
    response: { readonly status?: number } | undefined,
    code: string,
    path: string
  ): boolean {
    if (response?.status !== undefined && response.status !== 0) {
      this.reportError(code, { path, response })
      return true
    }

    return false
  }

  /** Formats public coordinates as Baidu `"latitude,longitude"` query string / Форматирует координаты */
  private formatProviderLocation(coordinates: MapCoordinates): string {
    const converted = this.loader.toProviderCoordinates(coordinates)
    return `${converted.latitude},${converted.longitude}`
  }

  /** Validates and converts a Baidu BD-09 location into public coordinates / Валидирует и преобразует координаты Baidu */
  private parseProviderLocation(
    location?: BaiduRawPlace['location']
  ): MapCoordinates | undefined {
    if (location?.lat === undefined || location.lng === undefined) {
      return undefined
    }

    const coordinates: MapCoordinates = {
      latitude: location.lat,
      longitude: location.lng
    }

    if (!isValidCoordinates(coordinates)) {
      return undefined
    }

    return this.loader.fromProviderCoordinates(coordinates)
  }

  /** Executes a JSON request using this service's ErrorCenter instance / Выполняет JSON-запрос через ErrorCenter сервиса */
  private requestJson<Response>(
    path: string,
    parameters: Record<string, unknown>
  ): Promise<Response> {
    return requestMapJson<Response>(this.apiClient, path, parameters, undefined, this.errorCenter)
  }

  /** Normalizes page size to the range supported by Baidu place search / Нормализует размер страницы для Baidu */
  private resolveLimit(limit?: number): number {
    if (limit !== undefined && Number.isFinite(limit) && limit > 0) {
      return Math.min(MAX_PAGE_LIMIT, Math.trunc(limit))
    }

    return DEFAULT_PAGE_LIMIT
  }

  /** Normalizes nearby search radius in meters / Нормализует радиус поиска поблизости в метрах */
  private resolveRadius(radius?: number): number {
    if (radius !== undefined && Number.isFinite(radius) && radius > 0) {
      return Math.min(MAX_NEARBY_RADIUS, Math.round(radius))
    }

    return DEFAULT_NEARBY_RADIUS
  }
}
