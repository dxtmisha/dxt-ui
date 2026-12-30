import {
  isArray,
  isObjectNotArray,
  type ApiInstance,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { OpenStreetMapPlace } from './OpenStreetMapPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { OpenStreetMapLoader } from './OpenStreetMapLoader'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'
import type {
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'
import type { OpenStreetMapNominatimResult } from '../../types/openStreetMapTypes'

/** Default Nominatim search result limit / Лимит результатов поиска Nominatim по умолчанию */
const DEFAULT_SEARCH_LIMIT = 10

/** Minimum supported Nominatim search limit / Минимальный лимит поиска Nominatim */
const MIN_SEARCH_LIMIT = 1

/** Maximum supported Nominatim search limit / Максимальный лимит поиска Nominatim */
const MAX_SEARCH_LIMIT = 50

/**
 * Places and geocoding service built on OpenStreetMap Nominatim HTTP API.
 *
 * Сервис поиска мест и геокодирования на базе OpenStreetMap Nominatim HTTP API.
 */
export class OpenStreetMapPlacesService extends PlacesServiceAbstract<
  OpenStreetMapNominatimResult,
  OpenStreetMapPlace
> {
  /** Isolated HTTP client for Nominatim / Изолированный HTTP-клиент для Nominatim */
  private readonly apiClient: ApiInstance

  /**
   * Constructor
   * @param loader OpenStreetMap loader / загрузчик OpenStreetMap
   * @param rules optional normalization rules / необязательные правила нормализации
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: OpenStreetMapLoader,
    rules?: PlaceRulesContract<OpenStreetMapPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.apiClient = createMapApiClient(loader.getNominatimUrl())
  }

  /**
   * Creates an empty OpenStreetMap place.
   *
   * Создаёт пустое место OpenStreetMap.
   * @returns empty OpenStreetMap place / пустое место OpenStreetMap
   */
  protected createEmptyPlace(): OpenStreetMapPlace {
    return new OpenStreetMapPlace(undefined, this.loader.getLanguage())
  }

  /**
   * Fetches autocomplete suggestions from Nominatim.
   *
   * Запрашивает подсказки автодополнения у Nominatim.
   * @param query prepared query text / подготовленный текст запроса
   * @param countryCodes countries to filter by / коды стран для фильтрации
   * @param options autocomplete options / параметры автодополнения
   * @returns list of autocomplete suggestions / список подсказок автодополнения
   */
  protected async fetchAutocomplete(
    query: string,
    countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const places = await this.fetchPlaces(query, countryCodes, options, options.type)

    return places.map((place) => {
      const title = place.getName() || place.getFormattedAddress()
      const fullText = place.getFormattedAddress() || title
      let subtitle = fullText

      if (fullText === title) {
        subtitle = ''
      } else if (fullText.startsWith(`${title},`)) {
        subtitle = fullText.slice(title.length + 1).trim()
      }

      return {
        id: place.getId(),
        title,
        subtitle,
        fullText,
        types: place.getTypes(),
        coordinates: place.getCoordinates()
      }
    })
  }

  /**
   * Reverse geocodes coordinates via Nominatim `/reverse`.
   *
   * Выполняет обратное геокодирование координат через `/reverse` Nominatim.
   * @param coordinates target geographic coordinates / целевые географические координаты
   * @param language optional response language / необязательный язык ответа
   * @returns found place or empty place / найденное или пустое место
   */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<OpenStreetMapPlace> {
    const resolvedLanguage = language?.trim() || this.loader.getLanguage()
    const email = this.loader.getOptions().email?.trim()
    const result = await requestMapJson<unknown>(
      this.apiClient,
      'reverse',
      {
        'format': 'jsonv2',
        'lat': coordinates.latitude,
        'lon': coordinates.longitude,
        'addressdetails': 1,
        'accept-language': resolvedLanguage,
        ...(email && { email })
      },
      undefined,
      this.errorCenter
    )

    if (!this.isNominatimResult(result) || result.lat === undefined || result.lon === undefined) {
      return this.createEmptyPlace()
    }

    return new OpenStreetMapPlace(result, resolvedLanguage)
  }

  /**
   * Loads place details by OSM typed ID (`node:123`, `way:456`, `relation:789`)
   * or formatted lookup token (`N123`, `W456`, `R789`).
   *
   * Загружает детали места по типизированному ID OSM (`node:123`, `way:456`, `relation:789`)
   * или токену `/lookup` (`N123`, `W456`, `R789`).
   * @param placeId OSM place identifier / идентификатор места OSM
   * @param language optional response language / необязательный язык ответа
   * @returns found place or empty place / найденное или пустое место
   */
  protected async fetchById(placeId: string, language?: string): Promise<OpenStreetMapPlace> {
    const resolvedLanguage = language?.trim() || this.loader.getLanguage()
    const lookupId = this.toLookupId(placeId)

    if (!lookupId) {
      return this.createEmptyPlace()
    }

    const email = this.loader.getOptions().email?.trim()
    const results = await requestMapJson<unknown>(
      this.apiClient,
      'lookup',
      {
        'format': 'jsonv2',
        'osm_ids': lookupId,
        'addressdetails': 1,
        'accept-language': resolvedLanguage,
        ...(email && { email })
      },
      undefined,
      this.errorCenter
    )

    const first = isArray(results) ? results[0] : undefined
    return this.isNominatimResult(first)
      ? new OpenStreetMapPlace(first, resolvedLanguage)
      : this.createEmptyPlace()
  }

  /**
   * Searches places via Nominatim `/search` endpoint.
   *
   * Выполняет поиск мест через эндпоинт `/search` Nominatim.
   * @param query prepared query text / подготовленный текст запроса
   * @param countryCodes countries to filter by / коды стран для фильтрации
   * @param options search options / параметры поиска
   * @param type optional semantic place type / необязательный тип объекта
   * @returns matching OpenStreetMap places / найденные места OpenStreetMap
   */
  protected async fetchPlaces(
    query: string,
    countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<OpenStreetMapPlace[]> {
    if (options.limit !== undefined && Number.isFinite(options.limit) && Math.trunc(options.limit) <= 0) {
      return []
    }

    const resolvedLanguage = options.language?.trim() || this.loader.getLanguage()
    const email = this.loader.getOptions().email?.trim()
    const normalizedCountryCodes = countryCodes
      .map(code => code.trim().toLowerCase())
      .filter(Boolean)
    const validBounds = options.bounds
      && isValidCoordinates(options.bounds.southwest)
      && isValidCoordinates(options.bounds.northeast)
      ? options.bounds
      : undefined
    const parameters: Record<string, unknown> = {
      'format': 'jsonv2',
      'q': query,
      'addressdetails': 1,
      'limit': this.resolveLimit(options.limit),
      'accept-language': resolvedLanguage,
      ...(normalizedCountryCodes.length > 0 && {
        countrycodes: normalizedCountryCodes.join(',')
      }),
      ...(type === 'country' && { featuretype: 'country' }),
      ...(type === 'region' && { featuretype: 'state' }),
      ...(type === 'city' && { featuretype: 'city' }),
      ...(validBounds && {
        viewbox: [
          validBounds.southwest.longitude,
          validBounds.northeast.latitude,
          validBounds.northeast.longitude,
          validBounds.southwest.latitude
        ].join(','),
        bounded: 1
      }),
      ...(email && { email })
    }

    const results = await requestMapJson<unknown>(
      this.apiClient,
      'search',
      parameters,
      undefined,
      this.errorCenter
    )

    if (!isArray(results)) {
      return []
    }

    return results
      .filter((item): item is OpenStreetMapNominatimResult => this.isNominatimResult(item))
      .map(item => new OpenStreetMapPlace(item, resolvedLanguage))
  }

  /**
   * Checks whether a decoded JSON payload is a valid Nominatim place object (not an error response).
   *
   * Проверяет, является ли декодированный JSON корректным объектом места Nominatim (а не объектом ошибки).
   * @param value candidate payload / проверяемое значение
   * @returns true if valid Nominatim result / true, если корректный результат Nominatim
   */
  private isNominatimResult(value: unknown): value is OpenStreetMapNominatimResult {
    return isObjectNotArray(value) && !('error' in value)
  }

  /**
   * Clamps search limit into Nominatim's supported `[1, 50]` integer range.
   *
   * Ограничивает лимит поиска допустимым целым диапазоном Nominatim `[1, 50]`.
   * @param limit requested result count / запрошенный лимит результатов
   * @returns clamped integer limit / ограниченное целое значение лимита
   */
  private resolveLimit(limit?: number): number {
    if (limit === undefined || !Number.isFinite(limit)) {
      return DEFAULT_SEARCH_LIMIT
    }

    return Math.min(MAX_SEARCH_LIMIT, Math.max(MIN_SEARCH_LIMIT, Math.trunc(limit)))
  }

  /**
   * Converts `node:123` or already-formatted `N123` into a normalized Nominatim lookup token.
   *
   * Преобразует `node:123` или уже отформатированный `N123` в нормализованный токен для `/lookup`.
   * @param placeId raw place identifier / исходный идентификатор места
   * @returns normalized lookup token or undefined / нормализованный токен или undefined
   */
  private toLookupId(placeId: string): string | undefined {
    const trimmed = placeId.trim()
    const shortMatch = /^([NWR])(\d+)$/i.exec(trimmed)

    if (shortMatch) {
      return `${shortMatch[1].toUpperCase()}${shortMatch[2]}`
    }

    const typedMatch = /^(node|way|relation):(\d+)$/i.exec(trimmed)

    if (!typedMatch) {
      return undefined
    }

    return `${typedMatch[1][0].toUpperCase()}${typedMatch[2]}`
  }
}
