import type { ApiInstance, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { YandexPlace } from './YandexPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import type { YandexMapLoader } from './YandexMapLoader'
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
  YandexGeocoderResponse,
  YandexGeoObject,
  YandexSuggestResponse
} from '../../types/yandexMapsTypes'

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
    rules?: PlaceRules<YandexGeoObject, YandexPlace>,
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
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const response = await requestMapJson<YandexSuggestResponse>(this.suggestClient, 'suggest', {
      apikey: this.loader.getSuggestApiKey(),
      text: query,
      lang: resolvedLanguage,
      results: options.limit ?? 10,
      print_address: 1,
      ...(options.near && {
        ll: `${options.near.longitude},${options.near.latitude}`
      })
    })

    return (response?.results ?? []).map((item, index) => {
      const title = item.title?.text ?? ''
      const subtitle = item.subtitle?.text ?? item.address?.formatted_address ?? ''
      const fullText = item.address?.formatted_address ?? (subtitle ? `${title}, ${subtitle}` : title)

      return {
        id: item.uri ?? `${index}-${title}`,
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
    const response = await requestMapJson<YandexGeocoderResponse>(this.geocoderClient, '', {
      apikey: this.loader.getGeocoderApiKey(),
      geocode: `${coordinates.longitude},${coordinates.latitude}`,
      format: 'json',
      results: 1,
      lang: this.toGeocoderLanguage(resolvedLanguage)
    })

    const geoObject = response?.response?.GeoObjectCollection?.featureMember?.[0]?.GeoObject
    return geoObject ? new YandexPlace(geoObject, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Looks up a place by Yandex URI / Загружает место по URI Yandex */
  protected async fetchById(placeId: string, language?: string): Promise<YandexPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<YandexGeocoderResponse>(this.geocoderClient, '', {
      apikey: this.loader.getGeocoderApiKey(),
      uri: placeId,
      format: 'json',
      results: 1,
      lang: this.toGeocoderLanguage(resolvedLanguage)
    })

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
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const kind = type ? YANDEX_PLACE_KINDS[type] : undefined
    const response = await requestMapJson<YandexGeocoderResponse>(this.geocoderClient, '', {
      apikey: this.loader.getGeocoderApiKey(),
      geocode: query,
      format: 'json',
      results: options.limit ?? 10,
      lang: this.toGeocoderLanguage(resolvedLanguage),
      ...(kind && { kind }),
      ...(options.near && {
        ll: `${options.near.longitude},${options.near.latitude}`
      }),
      ...(options.bounds && {
        bbox: `${options.bounds.southwest.longitude},${options.bounds.southwest.latitude}~${options.bounds.northeast.longitude},${options.bounds.northeast.latitude}`
      })
    })

    const members = response?.response?.GeoObjectCollection?.featureMember ?? []
    return members
      .map(member => member.GeoObject)
      .filter((item): item is YandexGeoObject => item !== undefined)
      .map(item => new YandexPlace(item, resolvedLanguage))
  }

  /** Normalizes language code to Yandex Geocoder format / Нормализует язык для Яндекс Геокодера */
  private toGeocoderLanguage(language: string): string {
    const normalized = language.toLowerCase()

    if (normalized === 'ru') {
      return 'ru_RU'
    }

    if (normalized === 'en') {
      return 'en_US'
    }

    if (normalized === 'uk') {
      return 'uk_UA'
    }

    if (normalized === 'tr') {
      return 'tr_TR'
    }

    return normalized
  }
}
