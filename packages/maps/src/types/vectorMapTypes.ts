/** Minimal longitude-latitude object of Vector GL maps / Минимальный объект координат Vector GL карт */
export interface VectorMapLngLat {
  readonly lat: number
  readonly lng: number
}

/** Minimal bounding box of Vector GL maps / Минимальный прямоугольник границ Vector GL карт */
export interface VectorMapLngLatBounds {
  getNorthEast: () => VectorMapLngLat
  getSouthWest: () => VectorMapLngLat
}

/** Minimal event payload of Vector GL maps / Минимальные данные события Vector GL карт */
export interface VectorMapEvent {
  readonly lngLat?: VectorMapLngLat
}

/** Minimal popup interface of Vector GL maps / Минимальный интерфейс всплывающего окна Vector GL карт */
export interface VectorMapPopupInstance {
  setDOMContent: (element: HTMLElement) => VectorMapPopupInstance
  setText: (text: string) => VectorMapPopupInstance
  remove: () => void
  isOpen?: () => boolean
}

/** Minimal marker interface of Vector GL maps / Минимальный интерфейс метки Vector GL карт */
export interface VectorMapMarkerInstance {
  setLngLat: (coordinates: readonly [number, number]) => VectorMapMarkerInstance
  getLngLat: () => VectorMapLngLat
  setPopup: (popup: VectorMapPopupInstance | null) => VectorMapMarkerInstance
  getPopup: () => VectorMapPopupInstance | undefined
  togglePopup: () => VectorMapMarkerInstance
  setDraggable: (draggable: boolean) => VectorMapMarkerInstance
  addTo: (map: VectorMapInstance) => VectorMapMarkerInstance
  remove: () => void
  getElement: () => HTMLElement
  on: (event: string, listener: () => void) => VectorMapMarkerInstance
  off?: (event: string, listener: () => void) => VectorMapMarkerInstance
}

/** Minimal map interface shared by Mapbox GL, Goong JS and Vietmap GL / Общий минимальный интерфейс Mapbox GL, Goong JS и Vietmap GL */
export interface VectorMapInstance {
  getCenter: () => VectorMapLngLat
  getZoom: () => number
  getBounds: () => VectorMapLngLatBounds
  setCenter: (coordinates: readonly [number, number]) => VectorMapInstance
  setZoom: (zoom: number) => VectorMapInstance
  panTo: (coordinates: readonly [number, number], options?: Record<string, unknown>) => VectorMapInstance
  flyTo: (options: Record<string, unknown>) => VectorMapInstance
  fitBounds: (bounds: readonly [readonly [number, number], readonly [number, number]], options?: Record<string, unknown>) => VectorMapInstance
  setStyle: (style: string) => VectorMapInstance
  resize: () => VectorMapInstance
  remove: () => void
  addControl: (control: unknown, position?: string) => VectorMapInstance
  on: (event: string, listener: (payload: VectorMapEvent) => void) => VectorMapInstance
  off: (event: string, listener: (payload: VectorMapEvent) => void) => VectorMapInstance
  isStyleLoaded: () => boolean
  addSource: (id: string, source: Record<string, unknown>) => VectorMapInstance
  getSource: (id: string) => unknown
  removeSource: (id: string) => VectorMapInstance
  addLayer: (layer: Record<string, unknown>) => VectorMapInstance
  getLayer: (id: string) => unknown
  removeLayer: (id: string) => VectorMapInstance
}

/** Minimal SDK namespace shared by Mapbox GL, Goong JS and Vietmap GL / Общее пространство имён SDK Mapbox GL, Goong JS и Vietmap GL */
export interface VectorMapSdk {
  accessToken?: string
  Map: new (options: Record<string, unknown>) => VectorMapInstance
  Marker: new (options?: Record<string, unknown>) => VectorMapMarkerInstance
  Popup: new (options?: Record<string, unknown>) => VectorMapPopupInstance
  NavigationControl?: new (options?: Record<string, unknown>) => unknown
  ScaleControl?: new (options?: Record<string, unknown>) => unknown
  FullscreenControl?: new (options?: Record<string, unknown>) => unknown
}
