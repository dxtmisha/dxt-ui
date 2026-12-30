import {
  isObjectNotArray,
  isString,
  type ApiInstance,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { VietmapPlace } from './VietmapPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { VietmapMapLoader } from './VietmapMapLoader'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'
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
    rules?: PlaceRulesContract<VietmapPlace>,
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
    if (this.isZeroLimit(options.limit)) {
      return []
    }

    const nearLocation = isValidCoordinates(options.near) ? options.near : undefined
    const response = await this.requestJson<VietmapRawPlace[]>('autocomplete/v3', {
      text: query,
      ...(nearLocation && {
        focus: `${nearLocation.latitude},${nearLocation.longitude}`
      })
    })

    if (!Array.isArray(response)) {
      return []
    }

    return response
      .filter(item => isObjectNotArray(item))
      .map((item) => {
        const title = item.name?.trim() || item.address?.trim() || ''
        const fullText = item.display?.trim() || item.address?.trim() || title
        const subtitle = item.address?.trim() ?? ''
        const candidateCoordinates = { latitude: item.lat, longitude: item.lng }

        return {
          id: item.ref_id?.trim() || title,
          title,
          subtitle,
          fullText,
          types: Array.isArray(item.categories) ? item.categories : undefined,
          coordinates: isValidCoordinates(candidateCoordinates)
            ? candidateCoordinates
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
    const response = await this.requestJson<VietmapRawPlace[]>('reverse/v3', {
      lat: coordinates.latitude,
      lng: coordinates.longitude
    })

    const first = Array.isArray(response) ? response[0] : undefined
    return this.hasPlaceData(first)
      ? new VietmapPlace(first, resolvedLanguage)
      : this.createEmptyPlace()
  }

  /** Loads place details by `ref_id` using Vietmap `/place/v3` / Детали места по ID */
  protected async fetchById(placeId: string, language?: string): Promise<VietmapPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await this.requestJson<VietmapRawPlace>('place/v3', {
      refid: placeId
    })

    return this.hasPlaceData(response)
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
    if (this.isZeroLimit(options.limit)) {
      return []
    }

    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const nearLocation = isValidCoordinates(options.near) ? options.near : undefined
    const response = await this.requestJson<VietmapRawPlace[]>('search/v3', {
      text: query,
      ...(nearLocation && {
        focus: `${nearLocation.latitude},${nearLocation.longitude}`
      })
    })

    if (!Array.isArray(response)) {
      return []
    }

    return response
      .filter((item): item is VietmapRawPlace => this.hasPlaceData(item))
      .map(item => new VietmapPlace(item, resolvedLanguage))
  }

  /** Checks whether the requested result limit is finite and non-positive / Проверяет, задан ли нулевой лимит результатов */
  private isZeroLimit(limit?: number): boolean {
    return limit !== undefined && Number.isFinite(limit) && Math.trunc(limit) <= 0
  }

  /** Checks whether a raw Vietmap payload contains meaningful place data / Проверяет наличие значимых данных о месте */
  private hasPlaceData(rawPlace: unknown): rawPlace is VietmapRawPlace {
    if (!isObjectNotArray(rawPlace)) {
      return false
    }

    const candidate = rawPlace as VietmapRawPlace
    const hasCoordinates = isValidCoordinates({
      latitude: candidate.lat,
      longitude: candidate.lng
    })

    return Boolean(
      hasCoordinates
      || (isString(candidate.ref_id) && candidate.ref_id.trim())
      || (isString(candidate.display) && candidate.display.trim())
      || (isString(candidate.name) && candidate.name.trim())
      || (isString(candidate.address) && candidate.address.trim())
    )
  }

  /**
   * Executes a Vietmap REST GET request with API key and error center routing.
   *
   * Выполняет GET-запрос к Vietmap REST API с передачей ключа и центра ошибок.
   * @param path relative endpoint path / относительный путь эндпоинта
   * @param parameters query parameters / параметры запроса
   * @returns parsed Vietmap response / распарсенный ответ Vietmap
   */
  private requestJson<Response>(
    path: string,
    parameters: Record<string, unknown>
  ): Promise<Response> {
    return requestMapJson<Response>(
      this.apiClient,
      path,
      {
        apikey: this.loader.getApiKey(),
        ...parameters
      },
      undefined,
      this.errorCenter
    )
  }
}
