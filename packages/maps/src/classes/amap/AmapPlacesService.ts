import type { ApiInstance, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { AmapPlace } from './AmapPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import type { AmapMapLoader } from './AmapMapLoader'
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
  AmapGeocodeResponse,
  AmapInputTipsResponse,
  AmapPoiResponse,
  AmapRawPlace,
  AmapRegeocodeResponse
} from '../../types/amapTypes'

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
    rules?: PlaceRules<AmapRawPlace, AmapPlace>,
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
    const response = await requestMapJson<AmapInputTipsResponse>(this.apiClient, 'assistant/inputtips', {
      key: this.loader.getRestApiKey(),
      keywords: query,
      ...(options.city && { city: options.city }),
      ...(options.near && {
        location: this.formatProviderLocation(options.near)
      })
    })

    return (response?.tips ?? []).map((tip, index) => {
      const id = typeof tip.id === 'string' && tip.id ? tip.id : `${index}-${tip.name ?? ''}`
      const title = tip.name ?? ''
      const subtitleParts = [
        typeof tip.district === 'string' ? tip.district : '',
        typeof tip.address === 'string' ? tip.address : ''
      ].filter(Boolean)
      const subtitle = subtitleParts.join(' ')
      const locationText = typeof tip.location === 'string' ? tip.location : ''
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
    const providerCoords = this.loader.toProviderCoordinates(coordinates)
    const response = await requestMapJson<AmapRegeocodeResponse>(this.apiClient, 'geocode/regeo', {
      key: this.loader.getRestApiKey(),
      location: `${providerCoords.longitude},${providerCoords.latitude}`
    })

    const regeocode = response?.regeocode

    if (!regeocode) {
      return this.createEmptyPlace()
    }

    const component = regeocode.addressComponent
    const rawPlace: AmapRawPlace = {
      formatted_address: regeocode.formatted_address,
      country: component?.country,
      province: component?.province,
      city: component?.city,
      district: component?.district,
      streetNumber: component?.streetNumber,
      location: `${providerCoords.longitude},${providerCoords.latitude}`
    }

    return new AmapPlace(rawPlace, resolvedLanguage, this.loader.getCoordinateSystem())
  }

  /** Loads place details by POI ID using AMap `/place/detail` / Детали места по ID */
  protected async fetchById(placeId: string, language?: string): Promise<AmapPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<AmapPoiResponse>(this.apiClient, 'place/detail', {
      key: this.loader.getRestApiKey(),
      id: placeId
    })

    const poi = response?.pois?.[0]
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
    const response = await requestMapJson<AmapPoiResponse>(this.apiClient, 'place/around', {
      key: this.loader.getRestApiKey(),
      location: this.formatProviderLocation(coordinates),
      radius: options.radius ?? 1000,
      offset: options.limit ?? 10,
      ...(options.query && { keywords: options.query })
    })

    return (response?.pois ?? []).map(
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
    const city = 'city' in options ? options.city : undefined

    if (type === 'pointOfInterest') {
      const response = await requestMapJson<AmapPoiResponse>(this.apiClient, 'place/text', {
        key: this.loader.getRestApiKey(),
        keywords: query,
        offset: options.limit ?? 10,
        ...(city && { city })
      })

      return (response?.pois ?? []).map(
        poi => new AmapPlace(poi, resolvedLanguage, this.loader.getCoordinateSystem())
      )
    }

    const response = await requestMapJson<AmapGeocodeResponse>(this.apiClient, 'geocode/geo', {
      key: this.loader.getRestApiKey(),
      address: query,
      ...(city && { city })
    })

    return (response?.geocodes ?? []).map(
      item => new AmapPlace(item, resolvedLanguage, this.loader.getCoordinateSystem())
    )
  }

  /** Formats public coordinates as AMap `"longitude,latitude"` string / Форматирует координаты */
  private formatProviderLocation(coordinates: MapCoordinates): string {
    const converted = this.loader.toProviderCoordinates(coordinates)
    return `${converted.longitude},${converted.latitude}`
  }

  /** Parses GCJ-02 string into public coordinates / Парсит строку координат */
  private parseCoordinates(raw: string): MapCoordinates | undefined {
    if (!raw.includes(',')) {
      return undefined
    }

    const [longitudeText, latitudeText] = raw.split(',')
    const longitude = Number(longitudeText)
    const latitude = Number(latitudeText)

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      return undefined
    }

    return this.loader.fromProviderCoordinates({ latitude, longitude })
  }
}
