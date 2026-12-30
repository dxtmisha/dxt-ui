import type { ApiInstance, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { OpenStreetMapPlace } from './OpenStreetMapPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import type { OpenStreetMapLoader } from './OpenStreetMapLoader'
import type { PlaceRules } from '../abstract/PlaceRules'
import type {
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'
import type { OpenStreetMapNominatimResult } from '../../types/openStreetMapTypes'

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
    rules?: PlaceRules<OpenStreetMapNominatimResult, OpenStreetMapPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.apiClient = createMapApiClient(loader.getNominatimUrl())
  }

  /** Creates an empty OpenStreetMap place / Создаёт пустое место OpenStreetMap */
  protected createEmptyPlace(): OpenStreetMapPlace {
    return new OpenStreetMapPlace(undefined, this.loader.getLanguage())
  }

  /** Fetches autocomplete suggestions from Nominatim / Запрашивает подсказки автодополнения */
  protected async fetchAutocomplete(
    query: string,
    countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const places = await this.fetchPlaces(query, countryCodes, options, options.type)

    return places.map((place) => {
      const title = place.getName() || place.getFormattedAddress()
      const fullText = place.getFormattedAddress() || title
      const subtitle = fullText.startsWith(title)
        ? fullText.slice(title.length).replace(/^,\s*/, '')
        : fullText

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

  /** Reverse geocodes coordinates with Nominatim / Обратное геокодирование через Nominatim */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<OpenStreetMapPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const email = this.loader.getOptions().email
    const result = await requestMapJson<OpenStreetMapNominatimResult>(this.apiClient, 'reverse', {
      'format': 'jsonv2',
      'lat': coordinates.latitude,
      'lon': coordinates.longitude,
      'addressdetails': 1,
      'accept-language': resolvedLanguage,
      ...(email && { email })
    })

    if (!result || result.lat === undefined) {
      return this.createEmptyPlace()
    }

    return new OpenStreetMapPlace(result, resolvedLanguage)
  }

  /** Loads place details by OSM typed ID (`node:123`, `way:456`, `relation:789`) / Детали места по ID */
  protected async fetchById(placeId: string, language?: string): Promise<OpenStreetMapPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const lookupId = this.toLookupId(placeId)

    if (!lookupId) {
      return this.createEmptyPlace()
    }

    const email = this.loader.getOptions().email
    const results = await requestMapJson<OpenStreetMapNominatimResult[]>(this.apiClient, 'lookup', {
      'format': 'jsonv2',
      'osm_ids': lookupId,
      'addressdetails': 1,
      'accept-language': resolvedLanguage,
      ...(email && { email })
    })

    const first = Array.isArray(results) ? results[0] : undefined
    return first ? new OpenStreetMapPlace(first, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Searches Nominatim `/search` endpoint / Поиск через `/search` Nominatim */
  protected async fetchPlaces(
    query: string,
    countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<OpenStreetMapPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const email = this.loader.getOptions().email
    const params: Record<string, unknown> = {
      'format': 'jsonv2',
      'q': query,
      'addressdetails': 1,
      'limit': options.limit ?? 10,
      'accept-language': resolvedLanguage,
      ...(countryCodes.length > 0 && {
        countrycodes: countryCodes.map(code => code.toLowerCase()).join(',')
      }),
      ...(type === 'country' && { featuretype: 'country' }),
      ...(type === 'region' && { featuretype: 'state' }),
      ...(type === 'city' && { featuretype: 'city' }),
      ...(options.bounds && {
        viewbox: [
          options.bounds.southwest.longitude,
          options.bounds.northeast.latitude,
          options.bounds.northeast.longitude,
          options.bounds.southwest.latitude
        ].join(','),
        bounded: 1
      }),
      ...(email && { email })
    }

    const results = await requestMapJson<OpenStreetMapNominatimResult[]>(this.apiClient, 'search', params)

    if (!Array.isArray(results)) {
      return []
    }

    return results.map(item => new OpenStreetMapPlace(item, resolvedLanguage))
  }

  /** Converts `node:123` to Nominatim lookup token `N123` / Преобразует ID для `/lookup` */
  private toLookupId(placeId: string): string | undefined {
    const match = /^(node|way|relation):(\d+)$/i.exec(placeId.trim())

    if (!match) {
      return undefined
    }

    return `${match[1][0].toUpperCase()}${match[2]}`
  }
}
