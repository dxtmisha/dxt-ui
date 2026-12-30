import type { ApiInstance, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { GoongPlace } from './GoongPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import type { GoongMapLoader } from './GoongMapLoader'
import type { PlaceRules } from '../abstract/PlaceRules'
import type {
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'
import type {
  GoongAutocompleteResponse,
  GoongGeocodeResponse,
  GoongPlaceDetailResponse,
  GoongRawPlace
} from '../../types/goongMapsTypes'

/**
 * Places and geocoding service built on Goong Maps (Vietnam) REST API.
 *
 * Сервис поиска мест и геокодирования на базе Goong Maps (Вьетнам) REST API.
 */
export class GoongPlacesService extends PlacesServiceAbstract<GoongRawPlace, GoongPlace> {
  /** Isolated HTTP client for Goong REST API / Изолированный HTTP-клиент */
  private readonly apiClient: ApiInstance

  /**
   * Constructor
   * @param loader Goong loader / загрузчик Goong
   * @param rules optional normalization rules / необязательные правила нормализации
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoongMapLoader,
    rules?: PlaceRules<GoongRawPlace, GoongPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.apiClient = createMapApiClient(loader.getRestUrl())
  }

  /** Creates an empty Goong place / Создаёт пустое место Goong */
  protected createEmptyPlace(): GoongPlace {
    return new GoongPlace(undefined, this.loader.getLanguage())
  }

  /** Fetches autocomplete predictions from Goong `/Place/AutoComplete` / Подсказки автодополнения */
  protected async fetchAutocomplete(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const response = await requestMapJson<GoongAutocompleteResponse>(this.apiClient, 'Place/AutoComplete', {
      api_key: this.loader.getApiKey(),
      input: query,
      limit: options.limit ?? 10,
      ...(options.near && {
        location: `${options.near.latitude},${options.near.longitude}`,
        radius: options.radius ?? 50
      })
    })

    return (response?.predictions ?? []).map(prediction => ({
      id: prediction.place_id ?? '',
      title: prediction.structured_formatting?.main_text ?? prediction.description ?? '',
      subtitle: prediction.structured_formatting?.secondary_text ?? '',
      fullText: prediction.description ?? '',
      types: prediction.types
    }))
  }

  /** Reverse geocodes coordinates using Goong `/Geocode` / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<GoongPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<GoongGeocodeResponse>(this.apiClient, 'Geocode', {
      api_key: this.loader.getApiKey(),
      latlng: `${coordinates.latitude},${coordinates.longitude}`
    })

    const result = response?.results?.[0]
    return result ? new GoongPlace(result, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Loads place details by ID using Goong `/Place/Detail` / Детали места по ID */
  protected async fetchById(placeId: string, language?: string): Promise<GoongPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<GoongPlaceDetailResponse>(this.apiClient, 'Place/Detail', {
      api_key: this.loader.getApiKey(),
      place_id: placeId
    })

    return response?.result
      ? new GoongPlace(response.result, resolvedLanguage)
      : this.createEmptyPlace()
  }

  /** Searches places via Goong `/Geocode` / Поиск мест */
  protected async fetchPlaces(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    _type?: PlaceType
  ): Promise<GoongPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const response = await requestMapJson<GoongGeocodeResponse>(this.apiClient, 'Geocode', {
      api_key: this.loader.getApiKey(),
      address: query
    })

    return (response?.results ?? []).map(item => new GoongPlace(item, resolvedLanguage))
  }
}
