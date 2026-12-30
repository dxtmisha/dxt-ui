import {
  ErrorCenterThrowInstance,
  isObjectNotArray,
  isString,
  type ApiInstance,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { GoongPlace } from './GoongPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { GoongMapLoader } from './GoongMapLoader'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'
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

/** Default number of Goong autocomplete suggestions / Лимит подсказок автодополнения Goong по умолчанию */
const DEFAULT_GOONG_LIMIT = 10

/** Default Goong autocomplete radius in kilometers / Радиус поиска автодополнения Goong по умолчанию в километрах */
const DEFAULT_GOONG_RADIUS_KILOMETERS = 50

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
    rules?: PlaceRulesContract<GoongPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.apiClient = createMapApiClient(loader.getRestUrl())
  }

  /** Creates an empty Goong place / Создаёт пустое место Goong */
  protected createEmptyPlace(): GoongPlace {
    return new GoongPlace(undefined, this.loader.getLanguage())
  }

  /**
   * Fetches autocomplete predictions from Goong `/Place/AutoComplete`.
   * Converts `options.radius` from meters to Goong kilometers.
   *
   * Запрашивает подсказки автодополнения в Goong `/Place/AutoComplete`.
   * Преобразует `options.radius` из метров в километры Goong.
   * @param query prepared query text / подготовленный текст запроса
   * @param _countryCodes ignored because Goong covers Vietnam only / игнорируется (Goong работает по Вьетнаму)
   * @param options autocomplete options / параметры автодополнения
   * @returns autocomplete suggestions / список подсказок
   */
  protected async fetchAutocomplete(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const limit = this.resolveLimit(options.limit)

    if (limit === 0) {
      return []
    }

    const nearLocation = isValidCoordinates(options.near) ? options.near : undefined
    const response = await this.requestJson<GoongAutocompleteResponse>('Place/AutoComplete', {
      input: query,
      limit,
      ...(nearLocation && {
        location: `${nearLocation.latitude},${nearLocation.longitude}`,
        radius: this.resolveRadiusKilometers(options.radius)
      })
    })

    if (!Array.isArray(response?.predictions)) {
      return []
    }

    return response.predictions
      .filter(prediction => isObjectNotArray(prediction))
      .map((prediction) => {
        const description = prediction.description?.trim() ?? ''
        const title = prediction.structured_formatting?.main_text?.trim() || description
        const subtitle = prediction.structured_formatting?.secondary_text?.trim() ?? ''

        return {
          id: prediction.place_id?.trim() ?? '',
          title,
          subtitle,
          fullText: description || title,
          types: Array.isArray(prediction.types) ? prediction.types : undefined
        }
      })
  }

  /** Reverse geocodes coordinates using Goong `/Geocode` / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<GoongPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await this.requestJson<GoongGeocodeResponse>('Geocode', {
      latlng: `${coordinates.latitude},${coordinates.longitude}`
    })

    const result = Array.isArray(response?.results) ? response.results[0] : undefined
    return this.hasPlaceData(result)
      ? new GoongPlace(result, resolvedLanguage)
      : this.createEmptyPlace()
  }

  /** Loads place details by ID using Goong `/Place/Detail` / Детали места по ID */
  protected async fetchById(placeId: string, language?: string): Promise<GoongPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await this.requestJson<GoongPlaceDetailResponse>('Place/Detail', {
      place_id: placeId
    })

    const result = response?.result
    return this.hasPlaceData(result)
      ? new GoongPlace(result, resolvedLanguage)
      : this.createEmptyPlace()
  }

  /** Searches places via Goong `/Geocode` / Поиск мест */
  protected async fetchPlaces(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    _type?: PlaceType
  ): Promise<GoongPlace[]> {
    if (this.resolveLimit(options.limit) === 0) {
      return []
    }

    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const response = await this.requestJson<GoongGeocodeResponse>('Geocode', {
      address: query
    })

    if (!Array.isArray(response?.results)) {
      return []
    }

    return response.results
      .filter((item): item is GoongRawPlace => this.hasPlaceData(item))
      .map(item => new GoongPlace(item, resolvedLanguage))
  }

  /** Checks whether a raw Goong place object contains meaningful place data / Проверяет наличие значимых данных о месте */
  private hasPlaceData(rawPlace: unknown): rawPlace is GoongRawPlace {
    if (!isObjectNotArray(rawPlace)) {
      return false
    }

    const candidate = rawPlace as GoongRawPlace
    const location = candidate.geometry?.location
    const hasCoordinates = location !== undefined && isValidCoordinates({
      latitude: location.lat,
      longitude: location.lng
    })

    return Boolean(
      hasCoordinates
      || (isString(candidate.place_id) && candidate.place_id.trim())
      || (isString(candidate.name) && candidate.name.trim())
      || (isString(candidate.formatted_address) && candidate.formatted_address.trim())
    )
  }

  /**
   * Executes a Goong REST GET request with API key, error center routing and status validation.
   *
   * Выполняет GET-запрос к Goong REST API с передачей ключа, центра ошибок и проверкой статуса.
   * @param path relative endpoint path / относительный путь эндпоинта
   * @param parameters query parameters / параметры запроса
   * @returns parsed Goong response / распарсенный ответ Goong
   */
  private async requestJson<Response extends { readonly status?: string }>(
    path: string,
    parameters: Record<string, unknown>
  ): Promise<Response> {
    const response = await requestMapJson<Response>(
      this.apiClient,
      path,
      {
        api_key: this.loader.getApiKey(),
        ...parameters
      },
      undefined,
      this.errorCenter
    )

    const normalizedStatus = isString(response?.status)
      ? response.status.trim().toUpperCase()
      : ''

    if (
      normalizedStatus
      && normalizedStatus !== 'OK'
      && normalizedStatus !== 'ZERO_RESULTS'
    ) {
      new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'providerError',
        message: `Goong Maps API error: ${normalizedStatus}`,
        details: {
          path,
          status: normalizedStatus,
          response
        }
      })
    }

    return response
  }

  /** Normalizes optional result limit into a non-negative integer / Нормализует лимит результатов */
  private resolveLimit(limit?: number): number {
    if (limit !== undefined && Number.isFinite(limit)) {
      return Math.max(0, Math.trunc(limit))
    }

    return DEFAULT_GOONG_LIMIT
  }

  /** Converts search radius in meters to Goong kilometers (minimum 1 km) / Преобразует радиус из метров в километры Goong */
  private resolveRadiusKilometers(radiusMeters?: number): number {
    if (radiusMeters !== undefined && Number.isFinite(radiusMeters) && radiusMeters > 0) {
      return Math.max(1, Math.round(radiusMeters / 1000))
    }

    return DEFAULT_GOONG_RADIUS_KILOMETERS
  }
}
