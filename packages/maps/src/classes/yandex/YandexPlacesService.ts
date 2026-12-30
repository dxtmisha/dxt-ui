import type { ApiInstance, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { YandexPlace } from './YandexPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { YandexMapLoader } from './YandexMapLoader'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'
import type {
  MapBounds,
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'
import type {
  YandexGeocoderResponse,
  YandexGeoObject,
  YandexSuggestResponse
} from '../../types/yandexMapsTypes'

/** Default maximum number of results / Максимальное число результатов по умолчанию */
const DEFAULT_RESULTS_LIMIT = 10

/** Maximum results supported by Yandex Geosuggest v1 / Максимальное число подсказок Yandex Geosuggest v1 */
const MAX_SUGGEST_RESULTS = 10

/** Maximum results supported by Yandex Geocoder 1.x / Максимальное число результатов Yandex Geocoder 1.x */
const MAX_GEOCODER_RESULTS = 100

/** Yandex Geocoder kind filter mapping / Соответствие типов Yandex Geocoder */
const YANDEX_PLACE_KINDS: Partial<Record<PlaceType, string>> = {
  country: 'country',
  region: 'province',
  city: 'locality',
  district: 'district',
  street: 'street',
  address: 'house'
}

/**
 * Places and geocoding service built on Yandex Geocoder 1.x and Geosuggest v1.
 *
 * Сервис поиска мест и геокодирования на базе Яндекс Геокодера 1.x и Геосаджеста v1.
 */
export class YandexPlacesService extends PlacesServiceAbstract<YandexGeoObject, YandexPlace> {
  /** Isolated HTTP client for Yandex Geocoder / Изолированный клиент Геокодера */
  private readonly geocoderClient: ApiInstance

  /** Isolated HTTP client for Yandex Geosuggest / Изолированный клиент Геосаджеста */
  private readonly suggestClient: ApiInstance

  /**
   * Constructor
   * @param loader Yandex Maps loader / загрузчик Yandex Maps
   * @param rules optional normalization rules / необязательные правила нормализации
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: YandexMapLoader,
    rules?: PlaceRulesContract<YandexPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.geocoderClient = createMapApiClient(loader.getGeocoderUrl())
    this.suggestClient = createMapApiClient(loader.getSuggestUrl())
  }

  /** Creates an empty Yandex place / Создаёт пустое место Yandex */
  protected createEmptyPlace(): YandexPlace {
    return new YandexPlace(undefined, this.loader.getLanguage())
  }

  /** Fetches autocomplete suggestions from Yandex Geosuggest v1 / Подсказки автодополнения */
  protected async fetchAutocomplete(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const results = this.resolveLimit(options.limit, MAX_SUGGEST_RESULTS)

    if (results === 0) {
      return []
    }

    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const formattedBounds = this.formatBounds(options.bounds)
    const response = await requestMapJson<YandexSuggestResponse>(
      this.suggestClient,
      'suggest',
      {
        apikey: this.loader.getSuggestApiKey(),
        text: query,
        lang: this.toSuggestLanguage(resolvedLanguage),
        results,
        print_address: 1,
        ...(options.near && isValidCoordinates(options.near) && {
          ll: `${options.near.longitude},${options.near.latitude}`
        }),
        ...(formattedBounds && { bbox: formattedBounds })
      },
      undefined,
      this.errorCenter
    )

    return (response?.results ?? []).map((item, index) => {
      const title = item.title?.text ?? ''
      const subtitle = item.subtitle?.text || item.address?.formatted_address || ''
      const fullText = item.address?.formatted_address || (subtitle ? `${title}, ${subtitle}` : title)

      return {
        id: item.uri || `${index}-${title}`,
        title,
        subtitle,
        fullText,
        types: item.tags
      }
    })
  }

  /** Reverse geocodes coordinates using Yandex Geocoder 1.x / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<YandexPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<YandexGeocoderResponse>(
      this.geocoderClient,
      '',
      {
        apikey: this.loader.getGeocoderApiKey(),
        geocode: `${coordinates.longitude},${coordinates.latitude}`,
        format: 'json',
        results: 1,
        lang: this.toGeocoderLanguage(resolvedLanguage)
      },
      undefined,
      this.errorCenter
    )

    const geoObject = response?.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject
    return geoObject ? new YandexPlace(geoObject, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Looks up a place by Yandex URI / Загружает место по URI Yandex */
  protected async fetchById(placeId: string, language?: string): Promise<YandexPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<YandexGeocoderResponse>(
      this.geocoderClient,
      '',
      {
        apikey: this.loader.getGeocoderApiKey(),
        uri: placeId,
        format: 'json',
        results: 1,
        lang: this.toGeocoderLanguage(resolvedLanguage)
      },
      undefined,
      this.errorCenter
    )

    const geoObject = response?.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject
    return geoObject ? new YandexPlace(geoObject, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Searches places with Yandex Geocoder 1.x / Поиск мест через Яндекс Геокодер */
  protected async fetchPlaces(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<YandexPlace[]> {
    const results = this.resolveLimit(options.limit, MAX_GEOCODER_RESULTS)

    if (results === 0) {
      return []
    }

    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const kind = type ? YANDEX_PLACE_KINDS[type] : undefined
    const formattedBounds = this.formatBounds(options.bounds)
    const response = await requestMapJson<YandexGeocoderResponse>(
      this.geocoderClient,
      '',
      {
        apikey: this.loader.getGeocoderApiKey(),
        geocode: query,
        format: 'json',
        results,
        lang: this.toGeocoderLanguage(resolvedLanguage),
        ...(kind && { kind }),
        ...(options.near && isValidCoordinates(options.near) && {
          ll: `${options.near.longitude},${options.near.latitude}`
        }),
        ...(formattedBounds && { bbox: formattedBounds })
      },
      undefined,
      this.errorCenter
    )

    const members = response?.response?.GeoObjectCollection?.featureMember ?? []
    return members
      .map(member => member.GeoObject)
      .filter((item): item is YandexGeoObject => item !== undefined)
      .map(item => new YandexPlace(item, resolvedLanguage))
  }

  /** Formats validated bounds into Yandex `bbox` query string / Форматирует границы в параметр `bbox` Yandex */
  private formatBounds(bounds?: MapBounds): string | undefined {
    if (!bounds || !isValidCoordinates(bounds.southwest) || !isValidCoordinates(bounds.northeast)) {
      return undefined
    }

    return `${bounds.southwest.longitude},${bounds.southwest.latitude}~${bounds.northeast.longitude},${bounds.northeast.latitude}`
  }

  /** Clamps result limit into Yandex API bounds / Ограничивает лимит результатов по требованиям Yandex API */
  private resolveLimit(limit: number | undefined, maximum: number): number {
    if (limit === undefined || !Number.isFinite(limit)) {
      return Math.min(DEFAULT_RESULTS_LIMIT, maximum)
    }

    const truncated = Math.trunc(limit)

    if (truncated <= 0) {
      return 0
    }

    return Math.min(maximum, truncated)
  }

  /** Normalizes language code to Yandex Geocoder format (`ru_RU`, `en_US`, etc.) / Нормализует язык для Яндекс Геокодера */
  private toGeocoderLanguage(language: string): string {
    const parts = language.trim().split(/[-_]/).filter(Boolean)
    const primary = (parts[0] || 'en').toLowerCase()
    const region = parts[1]?.toUpperCase()

    if (primary === 'ru') {
      return region === 'UA' ? 'ru_UA' : 'ru_RU'
    }

    if (primary === 'en') {
      return region === 'RU' ? 'en_RU' : 'en_US'
    }

    if (primary === 'uk') {
      return 'uk_UA'
    }

    if (primary === 'tr') {
      return 'tr_TR'
    }

    if (primary === 'be') {
      return 'be_BY'
    }

    return region ? `${primary}_${region}` : primary
  }

  /** Normalizes language code to 2-letter ISO 639-1 for Geosuggest v1 / Нормализует язык для Яндекс Геосаджеста */
  private toSuggestLanguage(language: string): string {
    const parts = language.trim().split(/[-_]/).filter(Boolean)
    return (parts[0] || 'en').toLowerCase()
  }
}
