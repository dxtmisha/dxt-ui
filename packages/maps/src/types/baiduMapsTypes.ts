import type { MapCoordinateSystem, MapLoaderOptions } from './mapsTypes'

/** Loader options for Baidu Maps (百度地图) / Параметры загрузчика Baidu Maps (百度地图) */
export interface BaiduMapLoaderOptions extends MapLoaderOptions {
  /** Baidu browser AK key / Ключ AK Baidu для браузера */
  readonly apiKey: string
  /** Optional server-side Web Service AK key / Отдельный ключ AK для Web Service API Baidu */
  readonly restApiKey?: string
  /** Optional REST API base URL / Необязательный базовый URL REST API */
  readonly restUrl?: string
  /** Public coordinate system exposed by this library (defaults to 'wgs84') / Внешняя система координат (по умолчанию 'wgs84') */
  readonly coordinateSystem?: Exclude<MapCoordinateSystem, 'gcj02'>
}

/** Minimal Baidu Point object / Минимальный объект Point в Baidu Maps */
export interface BaiduPoint {
  readonly lat: number
  readonly lng: number
}

/** Minimal Baidu Bounds object / Минимальный объект Bounds в Baidu Maps */
export interface BaiduBounds {
  readonly getNorthEast: () => BaiduPoint
  readonly getSouthWest: () => BaiduPoint
}

/** Minimal Baidu event payload / Минимальные данные события Baidu Maps */
export interface BaiduEvent {
  readonly latlng?: BaiduPoint
  readonly point?: BaiduPoint
}

/** Minimal Baidu InfoWindow instance / Минимальный интерфейс InfoWindow Baidu Maps */
export interface BaiduInfoWindowInstance {
  readonly content?: HTMLElement | string
}

/** Minimal Baidu Marker instance / Минимальный интерфейс метки Baidu Maps */
export interface BaiduMarkerInstance {
  setPosition: (point: BaiduPoint) => void
  getPosition: () => BaiduPoint
  enableDragging: () => void
  disableDragging: () => void
  setTitle?: (title: string) => void
  setLabel?: (label: unknown) => void
  addEventListener: (event: string, listener: (payload: BaiduEvent) => void) => void
  removeEventListener: (event: string, listener: (payload: BaiduEvent) => void) => void
  resize?: () => void
  checkResize?: () => void
  destroy?: () => void
}

/** Minimal Baidu Map instance / Минимальный интерфейс карты Baidu Maps */
export interface BaiduMapInstance {
  centerAndZoom: (point: BaiduPoint, zoom: number) => void
  getCenter: () => BaiduPoint
  getZoom: () => number
  getBounds: () => BaiduBounds
  setCenter: (point: BaiduPoint) => void
  setZoom: (zoom: number) => void
  panTo: (point: BaiduPoint) => void
  setMapType: (mapType: unknown) => void
  setMapStyleV2?: (style: Record<string, unknown>) => void
  setViewport: (points: readonly BaiduPoint[], options?: Record<string, unknown>) => void
  enableScrollWheelZoom: (enable: boolean) => void
  enableDragging: () => void
  disableDragging: () => void
  disableDoubleClickZoom: () => void
  addControl: (control: unknown) => void
  addOverlay: (overlay: unknown) => void
  removeOverlay: (overlay: unknown) => void
  openInfoWindow: (infoWindow: BaiduInfoWindowInstance, point: BaiduPoint) => void
  closeInfoWindow: () => void
  addEventListener: (event: string, listener: (payload: BaiduEvent) => void) => void
  removeEventListener: (event: string, listener: (payload: BaiduEvent) => void) => void
  resize?: () => void
  checkResize?: () => void
  destroy?: () => void
}

/** Minimal Baidu Maps GL SDK namespace / Минимальное пространство имён SDK Baidu Maps GL */
export interface BaiduMapsSdk {
  Map: new (element: HTMLElement, options?: Record<string, unknown>) => BaiduMapInstance
  Point: new (longitude: number, latitude: number) => BaiduPoint
  Marker: new (point: BaiduPoint, options?: Record<string, unknown>) => BaiduMarkerInstance
  InfoWindow: new (content: HTMLElement | string, options?: Record<string, unknown>) => BaiduInfoWindowInstance
  Polyline: new (points: readonly BaiduPoint[], options?: Record<string, unknown>) => unknown
  Polygon: new (points: readonly BaiduPoint[], options?: Record<string, unknown>) => unknown
  Circle: new (center: BaiduPoint, radius: number, options?: Record<string, unknown>) => unknown
  Icon?: new (url: string, size: unknown) => unknown
  Size?: new (width: number, height: number) => unknown
  Label?: new (text: string, options?: Record<string, unknown>) => unknown
  ZoomControl?: new () => unknown
  ScaleControl?: new () => unknown
}

/** Raw place result returned by Baidu Web Service API / Сырой объект места, возвращаемый Baidu Web Service API */
export interface BaiduRawPlace {
  readonly uid?: string
  readonly name?: string
  readonly address?: string
  readonly formatted_address?: string
  readonly province?: string
  readonly city?: string
  readonly area?: string
  readonly district?: string
  readonly town?: string
  readonly street?: string
  readonly street_number?: string
  readonly adcode?: string | number
  readonly location?: {
    readonly lat?: number
    readonly lng?: number
  }
  readonly addressComponent?: {
    readonly country?: string
    readonly country_code_iso2?: string
    readonly province?: string
    readonly city?: string
    readonly district?: string
    readonly street?: string
    readonly street_number?: string
  }
  readonly tag?: string
  readonly level?: string
}

/** Envelope returned by Baidu suggestion API / Ответ API подсказок Baidu */
export interface BaiduSuggestionResponse {
  readonly status?: number
  readonly message?: string
  readonly result?: readonly BaiduRawPlace[]
}

/** Envelope returned by Baidu place search API / Ответ API поиска мест Baidu */
export interface BaiduPlaceSearchResponse {
  readonly status?: number
  readonly message?: string
  readonly results?: readonly BaiduRawPlace[]
}

/** Envelope returned by Baidu place detail API / Ответ API деталей места Baidu */
export interface BaiduPlaceDetailResponse {
  readonly status?: number
  readonly message?: string
  readonly result?: BaiduRawPlace
}

/** Envelope returned by Baidu geocoding API / Ответ API прямого геокодирования Baidu */
export interface BaiduGeocodingResponse {
  readonly status?: number
  readonly message?: string
  readonly result?: {
    readonly location?: {
      readonly lat?: number
      readonly lng?: number
    }
    readonly level?: string
  }
}

/** Envelope returned by Baidu reverse geocoding API / Ответ API обратного геокодирования Baidu */
export interface BaiduReverseGeocodingResponse {
  readonly status?: number
  readonly message?: string
  readonly result?: BaiduRawPlace
}
