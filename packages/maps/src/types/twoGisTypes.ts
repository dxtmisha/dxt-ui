import type { MapLoaderOptions } from './mapsTypes'

/** Loader options for 2GIS MapGL JS API and Catalog API 3.0 / Параметры загрузчика 2GIS MapGL и Catalog API 3.0 */
export interface TwoGisLoaderOptions extends MapLoaderOptions {
  /** 2GIS API key / Ключ API 2GIS */
  readonly apiKey: string
  /** Optional separate Catalog API key / Отдельный ключ Catalog API */
  readonly catalogApiKey?: string
  /** Optional Catalog API base URL / Необязательный базовый URL Catalog API */
  readonly catalogUrl?: string
}

/** Minimal 2GIS MapGL event payload / Минимальные данные события 2GIS MapGL */
export interface TwoGisMapEvent {
  readonly lngLat?: readonly [number, number]
}

/** Minimal 2GIS MapGL bounds interface / Минимальный интерфейс границ 2GIS MapGL */
export interface TwoGisBounds {
  readonly northEast: readonly [number, number]
  readonly southWest: readonly [number, number]
}

/** Minimal 2GIS MapGL marker interface / Минимальный интерфейс метки 2GIS MapGL */
export interface TwoGisMarkerInstance {
  setCoordinates: (coordinates: readonly [number, number]) => void
  getCoordinates: () => readonly [number, number]
  on: (event: string, listener: () => void) => void
  off?: (event: string, listener: () => void) => void
  destroy: () => void
}

/** Minimal 2GIS MapGL overlay interface / Минимальный интерфейс слоя 2GIS MapGL */
export interface TwoGisOverlayInstance {
  destroy: () => void
}

/** Minimal 2GIS MapGL map interface / Минимальный интерфейс карты 2GIS MapGL */
export interface TwoGisMapInstance {
  getCenter: () => readonly [number, number]
  getZoom: () => number
  getBounds: () => TwoGisBounds | undefined
  setCenter: (coordinates: readonly [number, number], options?: Record<string, unknown>) => void
  setZoom: (zoom: number, options?: Record<string, unknown>) => void
  fitBounds: (bounds: TwoGisBounds, options?: Record<string, unknown>) => void
  invalidateSize: () => void
  setStyleById?: (styleId: string) => void
  on: (event: string, listener: (payload: TwoGisMapEvent) => void) => void
  off: (event: string, listener: (payload: TwoGisMapEvent) => void) => void
  destroy: () => void
}

/** Minimal 2GIS MapGL SDK namespace / Минимальное пространство имён SDK 2GIS MapGL */
export interface TwoGisSdk {
  Map: new (element: HTMLElement, options: Record<string, unknown>) => TwoGisMapInstance
  Marker: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisMarkerInstance
  HtmlMarker?: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisMarkerInstance
  Polyline: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisOverlayInstance
  Polygon: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisOverlayInstance
  Circle: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisOverlayInstance
}

/** Administrative division item in 2GIS Catalog response / Элемент административного деления в ответе 2GIS Catalog */
export interface TwoGisAdmDivItem {
  readonly type?: string
  readonly name?: string
}

/** Raw item returned by 2GIS Catalog API 3.0 / Сырой объект, возвращаемый 2GIS Catalog API 3.0 */
export interface TwoGisCatalogItem {
  readonly id?: string
  readonly name?: string
  readonly full_name?: string
  readonly full_address_name?: string
  readonly address_name?: string
  readonly building_name?: string
  readonly country_code?: string
  readonly type?: string
  readonly subtype?: string
  readonly point?: {
    readonly lat?: number
    readonly lon?: number
  }
  readonly adm_div?: readonly TwoGisAdmDivItem[]
  readonly address?: {
    readonly postcode?: string
    readonly components?: readonly {
      readonly type?: string
      readonly street?: string
      readonly number?: string
    }[]
  }
}

/** Envelope returned by 2GIS Catalog API 3.0 / Ответ 2GIS Catalog API 3.0 */
export interface TwoGisCatalogResponse {
  readonly meta?: {
    readonly code?: number
    readonly error?: {
      readonly type?: string
      readonly message?: string
    }
  }
  readonly result?: {
    readonly items?: readonly TwoGisCatalogItem[]
  }
}
