import type { MapCoordinateSystem, MapLoaderOptions } from './mapsTypes'

/** Loader options for AMap (Gaode / 高德地图) / Параметры загрузчика AMap (Gaode / 高德地图) */
export interface AmapLoaderOptions extends MapLoaderOptions {
  /** AMap JS API key / Ключ AMap JS API */
  readonly apiKey: string
  /** Optional security JS code required by AMap JS API 2.0 / Код безопасности для AMap JS API 2.0 */
  readonly securityJsCode?: string
  /** Optional proxy service host for AMap security verification / Прокси-хост проверки безопасности AMap */
  readonly serviceHost?: string
  /** Optional Web Service REST API key / Отдельный ключ для REST API AMap */
  readonly restApiKey?: string
  /** Optional REST API base URL / Необязательный базовый URL REST API */
  readonly restUrl?: string
  /** Public coordinate system exposed by this library (defaults to 'wgs84') / Внешняя система координат (по умолчанию 'wgs84') */
  readonly coordinateSystem?: Exclude<MapCoordinateSystem, 'bd09'>
  /** Optional AMap plugins to preload / Список плагинов AMap для предзагрузки */
  readonly plugins?: readonly string[]
}

/** Minimal AMap LngLat object / Минимальный объект LngLat в AMap */
export interface AmapLngLat {
  readonly getLat: () => number
  readonly getLng: () => number
}

/** Minimal AMap Bounds object / Минимальный объект Bounds в AMap */
export interface AmapBounds {
  readonly getNorthEast: () => AmapLngLat
  readonly getSouthWest: () => AmapLngLat
}

/** Minimal AMap event payload / Минимальные данные события AMap */
export interface AmapEvent {
  readonly lnglat?: AmapLngLat
}

/** Minimal AMap overlay interface / Минимальный интерфейс слоя AMap */
export interface AmapOverlayInstance {
  setMap: (map: AmapMapInstance | null) => void
}

/** Minimal AMap InfoWindow interface / Минимальный интерфейс InfoWindow AMap */
export interface AmapInfoWindowInstance {
  open: (map: AmapMapInstance, position: readonly [number, number]) => void
  close: () => void
}

/** Minimal AMap Marker interface / Минимальный интерфейс метки AMap */
export interface AmapMarkerInstance {
  setPosition: (position: readonly [number, number]) => void
  getPosition: () => AmapLngLat
  setDraggable: (draggable: boolean) => void
  setMap: (map: AmapMapInstance | null) => void
  on: (event: string, listener: (payload: AmapEvent) => void) => void
  off: (event: string, listener: (payload: AmapEvent) => void) => void
}

/** Minimal AMap Map interface / Минимальный интерфейс карты AMap */
export interface AmapMapInstance {
  getCenter: () => AmapLngLat
  getZoom: () => number
  getBounds: () => AmapBounds
  setCenter: (center: readonly [number, number]) => void
  setZoom: (zoom: number) => void
  setZoomAndCenter: (zoom: number, center: readonly [number, number]) => void
  panTo: (center: readonly [number, number]) => void
  setMapStyle: (style: string) => void
  setBounds?: (bounds: unknown, immediately?: boolean, avoid?: readonly number[]) => void
  setFitView: (overlays?: readonly unknown[], immediately?: boolean, avoid?: readonly number[]) => void
  add: (overlay: unknown) => void
  remove: (overlay: unknown) => void
  resize: () => void
  destroy: () => void
  on: (event: string, listener: (payload: AmapEvent) => void) => void
  off: (event: string, listener: (payload: AmapEvent) => void) => void
}

/** Minimal AMap SDK namespace / Минимальное пространство имён SDK AMap */
export interface AmapSdk {
  Map: new (element: HTMLElement, options: Record<string, unknown>) => AmapMapInstance
  Marker: new (options: Record<string, unknown>) => AmapMarkerInstance
  InfoWindow: new (options: Record<string, unknown>) => AmapInfoWindowInstance
  Polyline: new (options: Record<string, unknown>) => AmapOverlayInstance
  Polygon: new (options: Record<string, unknown>) => AmapOverlayInstance
  Circle: new (options: Record<string, unknown>) => AmapOverlayInstance
  Bounds?: new (southWest: readonly [number, number], northEast: readonly [number, number]) => unknown
  TileLayer?: {
    Satellite?: new () => AmapOverlayInstance
    RoadNet?: new () => AmapOverlayInstance
  }
}

/** Raw place/POI/geocode object returned by AMap REST API v3 / Сырой объект места, возвращаемый AMap REST API v3 */
export interface AmapRawPlace {
  readonly id?: string | readonly unknown[]
  readonly name?: string
  readonly formatted_address?: string | readonly unknown[]
  readonly address?: string | readonly unknown[]
  readonly location?: string | readonly unknown[]
  readonly type?: string | readonly unknown[]
  readonly country?: string | readonly unknown[]
  readonly province?: string | readonly unknown[]
  readonly city?: string | readonly unknown[]
  readonly district?: string | readonly unknown[]
  readonly adcode?: string | readonly unknown[]
  readonly township?: string | readonly unknown[]
  readonly streetNumber?: {
    readonly street?: string | readonly unknown[]
    readonly number?: string | readonly unknown[]
  }
  readonly postcode?: string | readonly unknown[]
}

/** Envelope returned by AMap geocode endpoint / Ответ эндпоинта прямого геокодирования AMap */
export interface AmapGeocodeResponse {
  readonly status?: string
  readonly info?: string
  readonly infocode?: string
  readonly geocodes?: readonly AmapRawPlace[]
}

/** Envelope returned by AMap reverse geocode endpoint / Ответ эндпоинта обратного геокодирования AMap */
export interface AmapRegeocodeResponse {
  readonly status?: string
  readonly info?: string
  readonly infocode?: string
  readonly regeocode?: {
    readonly formatted_address?: string | readonly unknown[]
    readonly addressComponent?: {
      readonly country?: string
      readonly province?: string | readonly unknown[]
      readonly city?: string | readonly unknown[]
      readonly district?: string | readonly unknown[]
      readonly streetNumber?: {
        readonly street?: string | readonly unknown[]
        readonly number?: string | readonly unknown[]
        readonly location?: string
      }
    }
  }
}

/** Envelope returned by AMap inputtips endpoint / Ответ эндпоинта подсказок AMap */
export interface AmapInputTipsResponse {
  readonly status?: string
  readonly info?: string
  readonly infocode?: string
  readonly tips?: readonly {
    readonly id?: string | readonly unknown[]
    readonly name?: string
    readonly district?: string | readonly unknown[]
    readonly address?: string | readonly unknown[]
    readonly location?: string | readonly unknown[]
  }[]
}

/** Envelope returned by AMap POI search and detail endpoints / Ответ эндпоинтов поиска и деталей POI AMap */
export interface AmapPoiResponse {
  readonly status?: string
  readonly info?: string
  readonly infocode?: string
  readonly pois?: readonly AmapRawPlace[]
}
