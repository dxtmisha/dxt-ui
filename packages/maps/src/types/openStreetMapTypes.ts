import type { MapLoaderOptions, MapType } from './mapsTypes'

/** Minimal Leaflet LatLng shape / Минимальная структура LatLng библиотеки Leaflet */
export interface OpenStreetMapLatLng {
  readonly lat: number
  readonly lng: number
  distanceTo?: (other: OpenStreetMapLatLng) => number
}

/** Minimal Leaflet LatLngBounds shape / Минимальная структура LatLngBounds библиотеки Leaflet */
export interface OpenStreetMapLatLngBounds {
  getNorthEast: () => OpenStreetMapLatLng
  getSouthWest: () => OpenStreetMapLatLng
}

/** Minimal Leaflet layer interface / Минимальный интерфейс слоя Leaflet */
export interface OpenStreetMapLayer {
  addTo: (map: OpenStreetMapInstance) => this
  remove: () => void
  on: (event: string, listener: (payload: OpenStreetMapEvent) => void) => this
  off: (event: string, listener: (payload: OpenStreetMapEvent) => void) => this
}

/** Minimal Leaflet event payload / Минимальный объект события Leaflet */
export interface OpenStreetMapEvent {
  readonly latlng?: OpenStreetMapLatLng
  readonly originalEvent?: Event
}

/** Minimal Leaflet marker interface / Минимальный интерфейс метки Leaflet */
export interface OpenStreetMapMarkerInstance extends OpenStreetMapLayer {
  getLatLng: () => OpenStreetMapLatLng
  setLatLng: (coordinates: readonly [number, number]) => OpenStreetMapMarkerInstance
  setZIndexOffset: (offset: number) => OpenStreetMapMarkerInstance
  bindPopup: (content: HTMLElement | string) => OpenStreetMapMarkerInstance
  unbindPopup?: () => OpenStreetMapMarkerInstance
  openPopup: () => OpenStreetMapMarkerInstance
  closePopup: () => OpenStreetMapMarkerInstance
  dragging?: {
    enable: () => void
    disable: () => void
  }
}

/** Minimal Leaflet map interface / Минимальный интерфейс карты Leaflet */
export interface OpenStreetMapInstance {
  getCenter: () => OpenStreetMapLatLng
  getZoom: () => number
  getBounds: () => OpenStreetMapLatLngBounds
  setView: (coordinates: readonly [number, number], zoom?: number, options?: Record<string, unknown>) => OpenStreetMapInstance
  panTo: (coordinates: readonly [number, number], options?: Record<string, unknown>) => OpenStreetMapInstance
  flyTo: (coordinates: readonly [number, number], zoom?: number, options?: Record<string, unknown>) => OpenStreetMapInstance
  setZoom: (zoom: number) => OpenStreetMapInstance
  fitBounds: (bounds: readonly [readonly [number, number], readonly [number, number]], options?: Record<string, unknown>) => OpenStreetMapInstance
  invalidateSize: () => OpenStreetMapInstance
  remove: () => void
  removeLayer: (layer: OpenStreetMapLayer) => OpenStreetMapInstance
  on: (event: string, listener: (payload: OpenStreetMapEvent) => void) => OpenStreetMapInstance
  off: (event: string, listener: (payload: OpenStreetMapEvent) => void) => OpenStreetMapInstance
}

/** Minimal Leaflet SDK namespace / Минимальное пространство имён SDK Leaflet */
export interface OpenStreetMapSdk {
  map: (element: HTMLElement, options?: Record<string, unknown>) => OpenStreetMapInstance
  tileLayer: (urlTemplate: string, options?: Record<string, unknown>) => OpenStreetMapLayer
  marker: (coordinates: readonly [number, number], options?: Record<string, unknown>) => OpenStreetMapMarkerInstance
  icon: (options: Record<string, unknown>) => unknown
  divIcon: (options: Record<string, unknown>) => unknown
  polyline: (coordinates: readonly (readonly [number, number])[], options?: Record<string, unknown>) => OpenStreetMapLayer
  polygon: (coordinates: readonly (readonly [number, number])[], options?: Record<string, unknown>) => OpenStreetMapLayer
  circle: (coordinates: readonly [number, number], options?: Record<string, unknown>) => OpenStreetMapLayer
  control: {
    zoom: (options?: Record<string, unknown>) => { addTo: (map: OpenStreetMapInstance) => unknown }
    scale: (options?: Record<string, unknown>) => { addTo: (map: OpenStreetMapInstance) => unknown }
    layers: (baseLayers?: Record<string, OpenStreetMapLayer>) => { addTo: (map: OpenStreetMapInstance) => unknown }
  }
}

/** Loader options for OpenStreetMap (Leaflet + Nominatim) / Параметры загрузчика OpenStreetMap (Leaflet + Nominatim) */
export interface OpenStreetMapLoaderOptions extends MapLoaderOptions {
  /** Base URL for Nominatim geocoding API / Базовый URL API геокодирования Nominatim */
  readonly nominatimUrl?: string
  /** Custom tile URL template for roadmap / Шаблон URL тайлов для обычной карты */
  readonly tileUrl?: string
  /** Plain text added to built-in credits or used alone for custom tiles / Текст в дополнение к стандартной атрибуции или отдельная подпись для своих тайлов */
  readonly attribution?: string
  /** Optional custom tile URL templates by map type / Пользовательские шаблоны URL тайлов по типу карты */
  readonly tileUrls?: Partial<Record<MapType, string>>
  /** Optional contact email passed to Nominatim requests / Контактный email для запросов Nominatim */
  readonly email?: string
}

/** Address object returned by Nominatim / Объект адреса, возвращаемый Nominatim */
export interface OpenStreetMapAddress {
  readonly country?: string
  readonly country_code?: string
  readonly state?: string
  readonly state_district?: string
  readonly region?: string
  readonly province?: string
  readonly county?: string
  readonly city?: string
  readonly town?: string
  readonly village?: string
  readonly municipality?: string
  readonly hamlet?: string
  readonly isolated_dwelling?: string
  readonly suburb?: string
  readonly borough?: string
  readonly quarter?: string
  readonly city_district?: string
  readonly district?: string
  readonly neighbourhood?: string
  readonly road?: string
  readonly pedestrian?: string
  readonly house_number?: string
  readonly postcode?: string
}

/** Raw place result returned by Nominatim / Сырой объект места, возвращаемый Nominatim */
export interface OpenStreetMapNominatimResult {
  readonly place_id?: number | string
  readonly osm_type?: string
  readonly osm_id?: number | string
  readonly lat?: string
  readonly lon?: string
  readonly name?: string
  readonly display_name?: string
  readonly category?: string
  readonly class?: string
  readonly type?: string
  readonly addresstype?: string
  readonly boundingbox?: readonly string[]
  readonly address?: OpenStreetMapAddress
  readonly error?: string
}
