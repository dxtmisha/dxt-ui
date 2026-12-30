import type { MapLoaderOptions } from './mapsTypes'

/** Loader options for Mapbox GL JS and Geocoding API v6 / Параметры загрузчика Mapbox GL JS и Geocoding API v6 */
export interface MapboxLoaderOptions extends MapLoaderOptions {
  /** Mapbox public access token / Публичный токен доступа Mapbox */
  readonly apiKey: string
  /** Optional Geocoding API base URL / Необязательный базовый URL Geocoding API */
  readonly geocodingUrl?: string
}

/** Context entry in Mapbox Geocoding v6 response / Элемент контекста в ответе Mapbox Geocoding v6 */
export interface MapboxContextEntry {
  readonly name?: string
  readonly country_code?: string
  readonly region_code?: string
}

/** GeoJSON feature returned by Mapbox Geocoding v6 / GeoJSON-объект ответа Mapbox Geocoding v6 */
export interface MapboxFeature {
  readonly id?: string
  readonly type?: string
  readonly geometry?: {
    readonly type?: string
    readonly coordinates?: readonly [number, number]
  }
  readonly properties?: {
    readonly mapbox_id?: string
    readonly feature_type?: string
    readonly full_address?: string
    readonly name?: string
    readonly name_preferred?: string
    readonly place_formatted?: string
    readonly bbox?: readonly [number, number, number, number]
    readonly context?: {
      readonly country?: MapboxContextEntry
      readonly region?: MapboxContextEntry
      readonly place?: MapboxContextEntry
      readonly locality?: MapboxContextEntry
      readonly district?: MapboxContextEntry
      readonly neighborhood?: MapboxContextEntry
      readonly street?: MapboxContextEntry
      readonly address?: {
        readonly address_number?: string
        readonly street_name?: string
      }
      readonly postcode?: MapboxContextEntry
    }
  }
}

/** Response envelope from Mapbox Geocoding v6 / Ответ Mapbox Geocoding v6 */
export interface MapboxGeocodingResponse {
  readonly features?: readonly MapboxFeature[]
}
