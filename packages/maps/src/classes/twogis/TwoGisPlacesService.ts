import {
  ErrorCenterThrowInstance,
  type ApiInstance,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { TwoGisPlace } from './TwoGisPlace'
import { createMapApiClient, requestMapJson } from '../../functions/createMapApiClient'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { TwoGisMapLoader } from './TwoGisMapLoader'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'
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

/** Default page size for 2GIS Catalog queries / Размер страницы по умолчанию для 2GIS Catalog */
const DEFAULT_PAGE_SIZE = 10

/** Maximum page size supported by 2GIS Catalog API / Максимальный размер страницы 2GIS Catalog */
const MAX_PAGE_SIZE = 100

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
    rules?: PlaceRulesContract<TwoGisPlace>,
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
    const pageSize = this.resolvePageSize(options.limit)

    if (pageSize === 0) {
      return []
    }

    const response = await this.requestCatalog('suggests', {
      q: query,
      key: this.loader.getCatalogApiKey(),
      fields: TWOGIS_FIELDS,
      locale: this.normalizeLocale(options.language ?? this.loader.getLanguage()),
      page_size: pageSize,
      ...(options.near && isValidCoordinates(options.near) && {
        location: `${options.near.longitude},${options.near.latitude}`
      })
    })

    return (response?.result?.items ?? []).map((item, index) => {
      const title = item.name || item.address_name || ''
      const subtitle = item.address_name ?? ''
      const fullText = item.full_name || (subtitle ? `${title}, ${subtitle}` : title)
      const candidateCoordinates = item.point?.lat !== undefined && item.point.lon !== undefined
        ? { latitude: item.point.lat, longitude: item.point.lon }
        : undefined

      return {
        id: item.id || `${index}-${title}`,
        title,
        subtitle,
        fullText,
        types: item.type ? [item.type] : undefined,
        coordinates: candidateCoordinates && isValidCoordinates(candidateCoordinates)
          ? candidateCoordinates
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
    const response = await this.requestCatalog('items/geocode', {
      lat: coordinates.latitude,
      lon: coordinates.longitude,
      key: this.loader.getCatalogApiKey(),
      fields: TWOGIS_FIELDS,
      locale: this.normalizeLocale(resolvedLanguage)
    })

    const item = response?.result?.items?.[0]
    return item ? new TwoGisPlace(item, resolvedLanguage) : this.createEmptyPlace()
  }

  /** Loads place details by 2GIS item ID / Детали места по ID 2GIS */
  protected async fetchById(placeId: string, language?: string): Promise<TwoGisPlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const response = await this.requestCatalog('items/byid', {
      id: placeId,
      key: this.loader.getCatalogApiKey(),
      fields: TWOGIS_FIELDS,
      locale: this.normalizeLocale(resolvedLanguage)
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
    const pageSize = this.resolvePageSize(options.limit)

    if (pageSize === 0) {
      return []
    }

    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const response = await this.requestCatalog('items/geocode', {
      q: query,
      key: this.loader.getCatalogApiKey(),
      fields: TWOGIS_FIELDS,
      locale: this.normalizeLocale(resolvedLanguage),
      page_size: pageSize,
      ...(options.near && isValidCoordinates(options.near) && {
        location: `${options.near.longitude},${options.near.latitude}`
      })
    })

    return (response?.result?.items ?? []).map(item => new TwoGisPlace(item, resolvedLanguage))
  }

  /** Normalizes BCP-47 hyphenated locale into 2GIS underscore format / Нормализует локаль для 2GIS Catalog API */
  private normalizeLocale(language: string): string {
    const trimmed = language.trim()
    return trimmed ? trimmed.replace(/-/g, '_') : 'ru'
  }

  /**
   * Executes a 2GIS Catalog GET request and validates the JSON `meta.code` error envelope.
   *
   * Выполняет GET-запрос к 2GIS Catalog и проверяет JSON-обёртку ошибок `meta.code`.
   */
  private async requestCatalog(
    path: string,
    parameters: Record<string, unknown>
  ): Promise<TwoGisCatalogResponse | undefined> {
    const response = await requestMapJson<TwoGisCatalogResponse>(
      this.apiClient,
      path,
      parameters,
      undefined,
      this.errorCenter
    )
    const metadata = response?.meta

    if (metadata?.code !== undefined && metadata.code >= 400) {
      if (metadata.code === 404 && metadata.error?.type === 'itemNotFound') {
        return undefined
      }

      new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'providerError',
        message: metadata.error?.message || `2GIS Catalog API returned error code ${metadata.code}`,
        details: {
          code: metadata.code,
          type: metadata.error?.type,
          path
        }
      })
    }

    return response
  }

  /** Clamps page size into valid 2GIS Catalog bounds / Ограничивает размер страницы для 2GIS Catalog API */
  private resolvePageSize(limit?: number): number {
    if (limit === undefined || !Number.isFinite(limit)) {
      return DEFAULT_PAGE_SIZE
    }

    const truncated = Math.trunc(limit)

    if (truncated <= 0) {
      return 0
    }

    return Math.min(MAX_PAGE_SIZE, truncated)
  }
}
