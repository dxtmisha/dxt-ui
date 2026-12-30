import type { ApiInstance, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { VietmapPlace } from './VietmapPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import type { VietmapMapLoader } from './VietmapMapLoader'
import type { PlaceRules } from '../abstract/PlaceRules'
import type {
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'
import type { VietmapRawPlace } from '../../types/vietmapTypes'

/**
 * Places and geocoding service built on Vietmap (Vietnam) REST API v3.
 *
 * Сервис поиска мест и геокодирования на базе Vietmap (Вьетнам) REST API v3.
 */
export class VietmapPlacesService extends PlacesServiceAbstract<VietmapRawPlace, VietmapPlace> {
  /** Isolated HTTP client for Vietmap REST API / Изолированный HTTP-клиент */
  private readonly apiClient: ApiInstance

  /**
   * Constructor
   * @param loader Vietmap loader / загрузчик Vietmap
   * @param rules optional normalization rules / необязательные правила нормализации
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: VietmapMapLoader,
    rules?: PlaceRules<VietmapRawPlace, VietmapPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.apiClient = createMapApiClient(loader.getRestUrl())
  }

  /** Creates an empty Vietmap place / Создаёт пустое место Vietmap */
  protected createEmptyPlace(): VietmapPlace {
    return new VietmapPlace(undefined, this.loader.getLanguage())
  }

  /** Fetches autocomplete suggestions from Vietmap `/autocomplete/v3` / Подсказки автодополнения */
  protected async fetchAutocomplete(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const response = await requestMapJson<VietmapRawPlace[]>(this.apiClient, 'autocomplete/v3', {
      apikey: this.loader.getApiKey(),
      text: query,
      ...(options.near && {
        focus: `${options.near.latitude},${options.near.longitude}`
      })
    })

    if (!Array.isArray(response)) {
      return []
    }

    return response.map((item) => {
      const title = item.name ?? item.address ?? ''
      const fullText = item.display ?? item.address ?? title
      const subtitle = item.address ?? ''

      return {
        id: item.ref_id ?? title,
        title,
        subtitle,
        fullText,
        types: item.categories,
        coordinates: item.lat !== undefined && item.lng !== undefined
          ? { latitude: item.lat, longitude: item.lng }
          : undefined
      }
    })
  }

  /** Reverse geocodes coordinates using Vietmap `/reverse/v3` / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<VietmapPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<VietmapRawPlace[]>(this.apiClient, 'reverse/v3', {
      apikey: this.loader.getApiKey(),
      lat: coordinates.latitude,
      lng: coordinates.longitude
    })

    const first = Array.isArray(response) ? response[0] : undefined
    return first ? new VietmapPlace(first, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Loads place details by `ref_id` using Vietmap `/place/v3` / Детали места по ID */
  protected async fetchById(placeId: string, language?: string): Promise<VietmapPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<VietmapRawPlace>(this.apiClient, 'place/v3', {
      apikey: this.loader.getApiKey(),
      refid: placeId
    })

    return response && (response.lat !== undefined || response.display !== undefined)
      ? new VietmapPlace(response, resolvedLanguage)
      : this.createEmptyPlace()
  }

  /** Searches places via Vietmap `/search/v3` / Поиск мест */
  protected async fetchPlaces(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    _type?: PlaceType
  ): Promise<VietmapPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const response = await requestMapJson<VietmapRawPlace[]>(this.apiClient, 'search/v3', {
      apikey: this.loader.getApiKey(),
      text: query,
      ...(options.near && {
        focus: `${options.near.latitude},${options.near.longitude}`
      })
    })

    if (!Array.isArray(response)) {
      return []
    }

    return response.map(item => new VietmapPlace(item, resolvedLanguage))
  }
}
