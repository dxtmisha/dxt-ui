import { isString, type ApiInstance, type ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { AmapPlace } from './AmapPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { AmapMapLoader } from './AmapMapLoader'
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
  AmapGeocodeResponse,
  AmapInputTipsResponse,
  AmapPoiResponse,
  AmapRawPlace,
  AmapRegeocodeResponse
} from '../../types/amapTypes'

/** Default nearby search radius in meters / Радиус поиска поблизости по умолчанию в метрах */
const DEFAULT_NEARBY_RADIUS = 1000

/** Maximum AMap nearby search radius in meters / Максимальный радиус поиска поблизости AMap в метрах */
const MAX_NEARBY_RADIUS = 50_000

/** Default page size for AMap POI search / Размер страницы поиска POI AMap по умолчанию */
const DEFAULT_PAGE_LIMIT = 10

/** Maximum page size accepted by AMap v3 POI endpoints / Максимальный размер страницы AMap v3 */
const MAX_PAGE_LIMIT = 25

/**
 * Places and geocoding service built on AMap (Gaode / 高德地图) REST API v3.
 * Automatically converts coordinates between GCJ-02 and the loader's public coordinate system.
 *
 * Сервис поиска мест и геокодирования на базе AMap (Gaode / 高德地图) REST API v3.
 * Автоматически преобразует координаты между GCJ-02 и внешней системой координат загрузчика.
 */
export class AmapPlacesService extends PlacesServiceAbstract<AmapRawPlace, AmapPlace> {
  /** Isolated HTTP client for AMap REST API / Изолированный HTTP-клиент */
  private readonly apiClient: ApiInstance

  /**
   * Constructor
   * @param loader AMap loader / загрузчик AMap
   * @param rules optional normalization rules / необязательные правила нормализации
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: AmapMapLoader,
    rules?: PlaceRulesContract<AmapPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.apiClient = createMapApiClient(loader.getRestUrl())
  }

  /** Creates an empty AMap place / Создаёт пустое место AMap */
  protected createEmptyPlace(): AmapPlace {
    return new AmapPlace(undefined, this.loader.getLanguage(), this.loader.getCoordinateSystem())
  }

  /** Fetches autocomplete tips from AMap `/assistant/inputtips` / Подсказки автодополнения */
  protected async fetchAutocomplete(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const city = options.city?.trim()
    const path = 'assistant/inputtips'
    const response = await this.requestJson<AmapInputTipsResponse>(path, {
      key: this.loader.getRestApiKey(),
      keywords: query,
      ...(city && { city }),
      ...(isValidCoordinates(options.near) && {
        location: this.formatProviderLocation(options.near)
      })
    })

    if (this.isErrorResponse(response, 'autocomplete', path)) {
      return []
    }

    const tips = Array.isArray(response?.tips) ? response.tips : []

    return tips.map((tip, index) => {
      const title = isString(tip.name) ? tip.name : ''
      const id = isString(tip.id) && tip.id ? tip.id : `${index}-${title}`
      const subtitleParts = [
        isString(tip.district) ? tip.district : '',
        isString(tip.address) ? tip.address : ''
      ].filter(Boolean)
      const subtitle = subtitleParts.join(' ')
      const locationText = isString(tip.location) ? tip.location : ''
      const coordinates = this.parseCoordinates(locationText)

      return {
        id,
        title,
        subtitle,
        fullText: subtitle ? `${title}, ${subtitle}` : title,
        coordinates
      }
    })
  }

  /** Reverse geocodes coordinates using AMap `/geocode/regeo` / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<AmapPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const providerLocation = this.formatProviderLocation(coordinates)
    const path = 'geocode/regeo'
    const response = await this.requestJson<AmapRegeocodeResponse>(path, {
      key: this.loader.getRestApiKey(),
      location: providerLocation
    })

    if (this.isErrorResponse(response, 'reverseGeocode', path)) {
      return this.createEmptyPlace()
    }

    const regeocode = response?.regeocode

    if (!regeocode) {
      return this.createEmptyPlace()
    }

    const component = regeocode.addressComponent
    const formattedAddress = isString(regeocode.formatted_address) ? regeocode.formatted_address : ''
    const hasAddressData = Boolean(
      formattedAddress
      || (isString(component?.country) && component.country)
      || (isString(component?.province) && component.province)
      || (isString(component?.city) && component.city)
      || (isString(component?.district) && component.district)
    )

    if (!hasAddressData) {
      return this.createEmptyPlace()
    }

    const rawPlace: AmapRawPlace = {
      formatted_address: formattedAddress || undefined,
      country: component?.country,
      province: component?.province,
      city: component?.city,
      district: component?.district,
      streetNumber: component?.streetNumber,
      location: providerLocation
    }

    return new AmapPlace(rawPlace, resolvedLanguage, this.loader.getCoordinateSystem())
  }

  /** Loads place details by POI ID using AMap `/place/detail` / Детали места по ID */
  protected async fetchById(placeId: string, language?: string): Promise<AmapPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const path = 'place/detail'
    const response = await this.requestJson<AmapPoiResponse>(path, {
      key: this.loader.getRestApiKey(),
      id: placeId.trim()
    })

    if (this.isErrorResponse(response, 'placeDetails', path)) {
      return this.createEmptyPlace()
    }

    const poi = Array.isArray(response?.pois) ? response.pois[0] : undefined
    return poi
      ? new AmapPlace(poi, resolvedLanguage, this.loader.getCoordinateSystem())
      : this.createEmptyPlace()
  }

  /** Searches nearby POIs using AMap `/place/around` / Поиск ближайших мест */
  protected async fetchNearby(
    coordinates: MapCoordinates,
    options: PlaceNearbySearchOptions
  ): Promise<AmapPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const keywords = options.query?.trim()
    const path = 'place/around'
    const response = await this.requestJson<AmapPoiResponse>(path, {
      key: this.loader.getRestApiKey(),
      location: this.formatProviderLocation(coordinates),
      radius: this.resolveRadius(options.radius),
      offset: this.resolveLimit(options.limit),
      ...(keywords && { keywords })
    })

    if (this.isErrorResponse(response, 'searchNearby', path)) {
      return []
    }

    const pois = Array.isArray(response?.pois) ? response.pois : []

    return pois.map(
      poi => new AmapPlace(poi, resolvedLanguage, this.loader.getCoordinateSystem())
    )
  }

  /** Searches addresses and POIs via AMap `/geocode/geo` and `/place/text` / Поиск мест */
  protected async fetchPlaces(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<AmapPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const city = 'city' in options ? options.city?.trim() : undefined

    if (type === 'pointOfInterest') {
      const path = 'place/text'
      const response = await this.requestJson<AmapPoiResponse>(path, {
        key: this.loader.getRestApiKey(),
        keywords: query,
        offset: this.resolveLimit(options.limit),
        ...(city && { city })
      })

      if (this.isErrorResponse(response, 'search', path)) {
        return []
      }

      const pois = Array.isArray(response?.pois) ? response.pois : []

      return pois.map(
        poi => new AmapPlace(poi, resolvedLanguage, this.loader.getCoordinateSystem())
      )
    }

    const path = 'geocode/geo'
    const response = await this.requestJson<AmapGeocodeResponse>(path, {
      key: this.loader.getRestApiKey(),
      address: query,
      ...(city && { city })
    })

    if (this.isErrorResponse(response, 'search', path)) {
      return []
    }

    const geocodes = Array.isArray(response?.geocodes) ? response.geocodes : []

    return geocodes.map(
      item => new AmapPlace(item, resolvedLanguage, this.loader.getCoordinateSystem())
    )
  }

  /** Reports AMap API-level error responses (`status === '0'`) / Проверяет и логирует ошибки API AMap */
  private isErrorResponse(
    response: { readonly status?: string } | undefined,
    code: string,
    path: string
  ): boolean {
    if (response?.status === '0') {
      this.reportError(code, { path, response })
      return true
    }

    return false
  }

  /** Formats public coordinates as AMap `"longitude,latitude"` string / Форматирует координаты */
  private formatProviderLocation(coordinates: MapCoordinates): string {
    const converted = this.loader.toProviderCoordinates(coordinates)
    return `${converted.longitude},${converted.latitude}`
  }

  /** Parses GCJ-02 string into public coordinates / Парсит строку координат */
  private parseCoordinates(raw: string): MapCoordinates | undefined {
    const parts = raw.split(',')

    if (parts.length !== 2) {
      return undefined
    }

    const longitudeText = parts[0].trim()
    const latitudeText = parts[1].trim()

    if (!longitudeText || !latitudeText) {
      return undefined
    }

    const coordinates: MapCoordinates = {
      latitude: Number(latitudeText),
      longitude: Number(longitudeText)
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

  /** Normalizes page size to the range supported by AMap v3 / Нормализует размер страницы для AMap v3 */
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
