import type { ApiInstance, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { TwoGisPlace } from './TwoGisPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import type { TwoGisMapLoader } from './TwoGisMapLoader'
import type { PlaceRules } from '../abstract/PlaceRules'
import type {
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'
import type { TwoGisCatalogItem, TwoGisCatalogResponse } from '../../types/twoGisTypes'

/** Default fields requested from 2GIS Catalog API / Поля ответа 2GIS Catalog */
const TWOGIS_FIELDS = 'items.point,items.adm_div,items.address,items.full_address_name'

/**
 * Places and geocoding service built on 2GIS Catalog API 3.0.
 *
 * Сервис поиска мест и геокодирования на базе 2GIS Catalog API 3.0.
 */
export class TwoGisPlacesService extends PlacesServiceAbstract<TwoGisCatalogItem, TwoGisPlace> {
  /** Isolated HTTP client for 2GIS Catalog API / Изолированный HTTP-клиент */
  private readonly apiClient: ApiInstance

  /**
   * Constructor
   * @param loader 2GIS loader / загрузчик 2GIS
   * @param rules optional normalization rules / необязательные правила нормализации
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: TwoGisMapLoader,
    rules?: PlaceRules<TwoGisCatalogItem, TwoGisPlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
    this.apiClient = createMapApiClient(loader.getCatalogUrl())
  }

  /** Creates an empty 2GIS place / Создаёт пустое место 2GIS */
  protected createEmptyPlace(): TwoGisPlace {
    return new TwoGisPlace(undefined, this.loader.getLanguage())
  }

  /** Fetches autocomplete suggestions from 2GIS `/suggests` / Подсказки автодополнения */
  protected async fetchAutocomplete(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    const response = await requestMapJson<TwoGisCatalogResponse>(this.apiClient, 'suggests', {
      q: query,
      key: this.loader.getCatalogApiKey(),
      fields: TWOGIS_FIELDS,
      locale: options.language ?? this.loader.getLanguage(),
      page_size: options.limit ?? 10,
      ...(options.near && {
        location: `${options.near.longitude},${options.near.latitude}`
      })
    })

    return (response?.result?.items ?? []).map((item) => {
      const title = item.name ?? item.address_name ?? ''
      const subtitle = item.address_name ?? ''
      const fullText = item.full_name ?? (subtitle ? `${title}, ${subtitle}` : title)

      return {
        id: item.id ?? title,
        title,
        subtitle,
        fullText,
        types: item.type ? [item.type] : undefined,
        coordinates: item.point?.lat !== undefined && item.point.lon !== undefined
          ? { latitude: item.point.lat, longitude: item.point.lon }
          : undefined
      }
    })
  }

  /** Reverse geocodes coordinates using 2GIS `/items/geocode` / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<TwoGisPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<TwoGisCatalogResponse>(this.apiClient, 'items/geocode', {
      lat: coordinates.latitude,
      lon: coordinates.longitude,
      key: this.loader.getCatalogApiKey(),
      fields: TWOGIS_FIELDS,
      locale: resolvedLanguage
    })

    const item = response?.result?.items?.[0]
    return item ? new TwoGisPlace(item, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Loads place details by 2GIS item ID / Детали места по ID 2GIS */
  protected async fetchById(placeId: string, language?: string): Promise<TwoGisPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await requestMapJson<TwoGisCatalogResponse>(this.apiClient, 'items/byid', {
      id: placeId,
      key: this.loader.getCatalogApiKey(),
      fields: TWOGIS_FIELDS,
      locale: resolvedLanguage
    })

    const item = response?.result?.items?.[0]
    return item ? new TwoGisPlace(item, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Searches places via 2GIS `/items/geocode` / Поиск мест через 2GIS */
  protected async fetchPlaces(
    query: string,
    _countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    _type?: PlaceType
  ): Promise<TwoGisPlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const response = await requestMapJson<TwoGisCatalogResponse>(this.apiClient, 'items/geocode', {
      q: query,
      key: this.loader.getCatalogApiKey(),
      fields: TWOGIS_FIELDS,
      locale: resolvedLanguage,
      page_size: options.limit ?? 10,
      ...(options.near && {
        location: `${options.near.longitude},${options.near.latitude}`
      })
    })

    return (response?.result?.items ?? []).map(item => new TwoGisPlace(item, resolvedLanguage))
  }
}
