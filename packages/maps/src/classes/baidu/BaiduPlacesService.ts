import type { ApiInstance, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { BaiduPlace } from './BaiduPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import type { BaiduMapLoader } from './BaiduMapLoader'
import type { PlaceRules } from '../abstract/PlaceRules'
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
    rules?: PlaceRules<BaiduRawPlace, BaiduPlace>,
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
    const response = await requestMapJson<BaiduSuggestionResponse>(this.apiClient, 'place/v2/suggestion', {
      ak: this.loader.getRestApiKey(),
      query,
      region: options.city ?? '全国',
      output: 'json',
      ...(options.near && {
        location: this.formatProviderLocation(options.near)
      })
    })

    return (response?.result ?? []).map((item, index) => {
      const title = item.name ?? ''
      const subtitle = [item.city, item.district, item.address].filter(Boolean).join(' ')
      const coordinates = item.location?.lat !== undefined && item.location.lng !== undefined
        ? this.loader.fromProviderCoordinates({ latitude: item.location.lat, longitude: item.location.lng })
        : undefined

      return {
        id: item.uid ?? `${index}-${title}`,
        title,
        subtitle,
        fullText: subtitle ? `${title}, ${subtitle}` : title,
        types: item.tag ? [item.tag] : undefined,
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
    const response = await requestMapJson<BaiduReverseGeocodingResponse>(this.apiClient, 'reverse_geocoding/v3/', {
      ak: this.loader.getRestApiKey(),
      output: 'json',
      coordtype: 'bd09ll',
      location: this.formatProviderLocation(coordinates)
    })

    return response?.result
      ? new BaiduPlace(response.result, resolvedLanguage, this.loader.getCoordinateSystem())
      : this.createEmptyPlace()
  }

  /** Loads place details by UID using Baidu `/place/v2/detail` / Детали места по UID */
  protected async fetchById(placeId: string, language?: string): Promise<BaiduPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<BaiduPlaceDetailResponse>(this.apiClient, 'place/v2/detail', {
      ak: this.loader.getRestApiKey(),
      uid: placeId,
      output: 'json',
      scope: 2
    })

    return response?.result
      ? new BaiduPlace(response.result, resolvedLanguage, this.loader.getCoordinateSystem())
      : this.createEmptyPlace()
  }

  /** Searches nearby places using Baidu `/place/v2/search` / Поиск ближайших мест */
  protected async fetchNearby(
    coordinates: MapCoordinates,
    options: PlaceNearbySearchOptions
  ): Promise<BaiduPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const response = await requestMapJson<BaiduPlaceSearchResponse>(this.apiClient, 'place/v2/search', {
      ak: this.loader.getRestApiKey(),
      query: options.query ?? 'POI',
      location: this.formatProviderLocation(coordinates),
      radius: options.radius ?? 1000,
      output: 'json',
      page_size: options.limit ?? 10
    })

    return (response?.results ?? []).map(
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
    const city = 'city' in options ? options.city : undefined

    if (type === 'address') {
      const response = await requestMapJson<BaiduGeocodingResponse>(this.apiClient, 'geocoding/v3/', {
        ak: this.loader.getRestApiKey(),
        address: query,
        output: 'json',
        ...(city && { city })
      })

      if (!response?.result?.location) {
        return []
      }

      return [
        new BaiduPlace(
          {
            name: query,
            formatted_address: query,
            location: response.result.location,
            level: response.result.level
          },
          resolvedLanguage,
          this.loader.getCoordinateSystem()
        )
      ]
    }

    const response = await requestMapJson<BaiduPlaceSearchResponse>(this.apiClient, 'place/v2/search', {
      ak: this.loader.getRestApiKey(),
      query,
      region: city ?? '全国',
      output: 'json',
      page_size: options.limit ?? 10
    })

    return (response?.results ?? []).map(
      item => new BaiduPlace(item, resolvedLanguage, this.loader.getCoordinateSystem())
    )
  }

  /** Formats public coordinates as Baidu `"latitude,longitude"` query string / Форматирует координаты */
  private formatProviderLocation(coordinates: MapCoordinates): string {
    const converted = this.loader.toProviderCoordinates(coordinates)
    return `${converted.latitude},${converted.longitude}`
  }
}
