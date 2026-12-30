import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapViewAbstract } from '../abstract/MapViewAbstract'
import { OpenStreetMapMarkerCollection } from './OpenStreetMapMarkerCollection'
import { resolveMapZoom } from '../../functions/resolveMapZoom'
import type { OpenStreetMapLoader } from './OpenStreetMapLoader'
import type { OpenStreetMapMarker } from './OpenStreetMapMarker'
import type {
  MapBounds,
  MapCircleOptions,
  MapCoordinates,
  MapOverlayHandle,
  MapPadding,
  MapPolygonOptions,
  MapPolylineOptions,
  MapType,
  MapViewOptions,
  MapViewportState,
  MapZoom
} from '../../types/mapsTypes'
import type {
  OpenStreetMapEvent,
  OpenStreetMapInstance,
  OpenStreetMapLayer,
  OpenStreetMapSdk
} from '../../types/openStreetMapTypes'

/** Default tile layer URLs for OpenStreetMap / Стандартные шаблоны тайлов OpenStreetMap */
const OSM_TILE_URLS: Record<MapType, string> = {
  roadmap: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  hybrid: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  terrain: 'https://tile.opentopomap.org/{z}/{x}/{y}.png'
}

/**
 * Interactive OpenStreetMap view powered by Leaflet JS.
 *
 * Интерактивная карта OpenStreetMap на базе Leaflet JS.
 */
export class OpenStreetMapView extends MapViewAbstract<OpenStreetMapInstance, OpenStreetMapMarker> {
  /** Loaded Leaflet SDK / Загруженный SDK Leaflet */
  private sdk?: OpenStreetMapSdk

  /** Active base tile layer / Активный базовый слой тайлов */
  private tileLayer?: OpenStreetMapLayer

  /**
   * Constructor
   * @param loader OpenStreetMap loader / загрузчик OpenStreetMap
   * @param element container DOM element / DOM-контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: OpenStreetMapLoader,
    element?: HTMLElement,
    options?: MapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
  }

  /** Moves the Leaflet map center / Перемещает центр карты Leaflet */
  protected updateCenter(map: OpenStreetMapInstance, center: MapCoordinates): void {
    map.setView([center.latitude, center.longitude], map.getZoom())
  }

  /** Switches the active tile layer / Переключает активный слой тайлов */
  protected updateMapType(map: OpenStreetMapInstance, mapType: MapType): void {
    if (!this.sdk) {
      return
    }

    this.tileLayer?.remove()
    this.tileLayer = this.sdk.tileLayer(
      this.resolveTileUrl(mapType),
      { attribution: this.loader.getOptions().attribution ?? '© OpenStreetMap contributors' }
    ).addTo(map)
  }

  /** Changes Leaflet zoom level / Изменяет масштаб Leaflet */
  protected updateZoom(map: OpenStreetMapInstance, zoom: MapZoom): void {
    map.setZoom(resolveMapZoom(zoom))
  }

  /** Fits viewport to bounds / Подстраивает область просмотра под границы */
  protected applyFitBounds(
    map: OpenStreetMapInstance,
    bounds: MapBounds,
    padding: Required<MapPadding>
  ): void {
    map.fitBounds(
      [
        [bounds.southwest.latitude, bounds.southwest.longitude],
        [bounds.northeast.latitude, bounds.northeast.longitude]
      ],
      {
        paddingTopLeft: [padding.left, padding.top],
        paddingBottomRight: [padding.right, padding.bottom]
      }
    )
  }

  /** Flies camera smoothly / Плавно переносит камеру */
  protected applyFlyTo(map: OpenStreetMapInstance, center: MapCoordinates, zoom?: MapZoom): void {
    map.flyTo(
      [center.latitude, center.longitude],
      zoom !== undefined ? resolveMapZoom(zoom) : map.getZoom()
    )
  }

  /** Smoothly pans to center / Плавно перемещает карту к центру */
  protected applyPanTo(map: OpenStreetMapInstance, center: MapCoordinates): void {
    map.panTo([center.latitude, center.longitude])
  }

  /** Triggers Leaflet layout recalculation / Пересчитывает размеры контейнера */
  protected applyResize(map: OpenStreetMapInstance): void {
    map.invalidateSize()
  }

  /** Subscribes to clicks on the map / Подписывается на клики */
  protected bindClick(
    map: OpenStreetMapInstance,
    listener: (coordinates: MapCoordinates) => void
  ): () => void {
    const handler = (event: OpenStreetMapEvent): void => {
      if (event.latlng) {
        listener({ latitude: event.latlng.lat, longitude: event.latlng.lng })
      }
    }

    map.on('click', handler)
    return () => map.off('click', handler)
  }

  /** Subscribes to moveend events / Подписывается на завершение перемещения */
  protected bindMoveEnd(
    map: OpenStreetMapInstance,
    listener: (state: MapViewportState) => void
  ): () => void {
    const handler = (): void => {
      const center = map.getCenter()
      listener({
        center: { latitude: center.lat, longitude: center.lng },
        zoom: map.getZoom(),
        bounds: this.readBounds(map)
      })
    }

    map.on('moveend', handler)
    return () => map.off('moveend', handler)
  }

  /** Subscribes to zoomend events / Подписывается на изменение масштаба */
  protected bindZoomChange(
    map: OpenStreetMapInstance,
    listener: (zoom: number) => void
  ): () => void {
    const handler = (): void => {
      listener(map.getZoom())
    }

    map.on('zoomend', handler)
    return () => map.off('zoomend', handler)
  }

  /** Adds a circle overlay / Добавляет круг */
  protected createCircle(
    map: OpenStreetMapInstance,
    id: string,
    center: MapCoordinates,
    radiusMeters: number,
    options: MapCircleOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const layer = this.sdk.circle([center.latitude, center.longitude], {
      radius: radiusMeters,
      color: options.strokeColor ?? '#2563eb',
      weight: options.strokeWeight ?? 2,
      opacity: options.strokeOpacity ?? 0.9,
      fillColor: options.fillColor ?? '#2563eb',
      fillOpacity: options.fillOpacity ?? 0.2
    }).addTo(map)

    return { id, remove: (): void => layer.remove() }
  }

  /** Creates the native Leaflet map instance / Создаёт карту Leaflet */
  protected async createMap(
    element: HTMLElement,
    center: MapCoordinates,
    zoom: MapZoom
  ): Promise<OpenStreetMapInstance> {
    const sdk = await this.loader.load()
    this.sdk = sdk

    const interactive = this.options.interactive ?? true
    const controls = this.options.controls
    const map = sdk.map(element, {
      center: [center.latitude, center.longitude],
      zoom: resolveMapZoom(zoom),
      minZoom: this.options.minZoom,
      maxZoom: this.options.maxZoom,
      zoomControl: controls?.zoom ?? true,
      dragging: interactive,
      scrollWheelZoom: interactive,
      doubleClickZoom: interactive,
      touchZoom: interactive,
      boxZoom: interactive
    })

    this.tileLayer = sdk.tileLayer(
      this.resolveTileUrl(this.mapType),
      { attribution: this.loader.getOptions().attribution ?? '© OpenStreetMap contributors' }
    ).addTo(map)

    if (controls?.scale) {
      sdk.control.scale().addTo(map)
    }

    return map
  }

  /** Creates the Leaflet marker collection / Создаёт коллекцию меток Leaflet */
  protected createMarkers(map: OpenStreetMapInstance): OpenStreetMapMarkerCollection {
    return new OpenStreetMapMarkerCollection(this.sdk as OpenStreetMapSdk, map)
  }

  /** Adds a polygon overlay / Добавляет многоугольник */
  protected createPolygon(
    map: OpenStreetMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolygonOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const layer = this.sdk.polygon(
      points.map(point => [point.latitude, point.longitude] as const),
      {
        color: options.strokeColor ?? '#2563eb',
        weight: options.strokeWeight ?? 2,
        opacity: options.strokeOpacity ?? 0.9,
        fillColor: options.fillColor ?? '#2563eb',
        fillOpacity: options.fillOpacity ?? 0.2
      }
    ).addTo(map)

    return { id, remove: (): void => layer.remove() }
  }

  /** Adds a polyline overlay / Добавляет линию */
  protected createPolyline(
    map: OpenStreetMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolylineOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const layer = this.sdk.polyline(
      points.map(point => [point.latitude, point.longitude] as const),
      {
        color: options.color ?? '#2563eb',
        weight: options.weight ?? 3,
        opacity: options.opacity ?? 0.9,
        ...(options.dashed && { dashArray: '6 6' })
      }
    ).addTo(map)

    return { id, remove: (): void => layer.remove() }
  }

  /** Destroys Leaflet map resources / Освобождает ресурсы карты Leaflet */
  protected destroyMap(map: OpenStreetMapInstance): void {
    this.tileLayer = undefined
    map.remove()
  }

  /** Reads visible map bounds / Читает видимые границы карты */
  protected readBounds(map: OpenStreetMapInstance): MapBounds | undefined {
    const bounds = map.getBounds()
    const northeast = bounds.getNorthEast()
    const southwest = bounds.getSouthWest()

    return {
      northeast: { latitude: northeast.lat, longitude: northeast.lng },
      southwest: { latitude: southwest.lat, longitude: southwest.lng }
    }
  }

  /** Resolves tile template URL for the given map type / Возвращает URL тайлов для типа карты */
  private resolveTileUrl(mapType: MapType): string {
    const loaderOptions = this.loader.getOptions()

    if (mapType === 'roadmap' && loaderOptions.tileUrl) {
      return loaderOptions.tileUrl
    }

    return loaderOptions.tileUrls?.[mapType] ?? OSM_TILE_URLS[mapType]
  }
}
