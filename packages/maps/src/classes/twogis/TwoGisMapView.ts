import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapViewAbstract } from '../abstract/MapViewAbstract'
import { TwoGisMapMarkerCollection } from './TwoGisMapMarkerCollection'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import { resolveMapZoom } from '../../functions/resolveMapZoom'
import type { TwoGisMapLoader } from './TwoGisMapLoader'
import type { TwoGisMapMarker } from './TwoGisMapMarker'
import type {
  MapBounds,
  MapCircleOptions,
  MapCoordinates,
  MapOverlayHandle,
  MapPadding,
  MapPolygonOptions,
  MapPolylineOptions,
  MapViewOptions,
  MapViewportState,
  MapZoom
} from '../../types/mapsTypes'
import type { TwoGisMapEvent, TwoGisMapInstance, TwoGisSdk } from '../../types/twoGisTypes'

/**
 * Interactive 2GIS MapGL JS view.
 *
 * Интерактивная карта 2GIS MapGL JS.
 */
export class TwoGisMapView extends MapViewAbstract<TwoGisMapInstance, TwoGisMapMarker> {
  /** Loaded 2GIS SDK / Загруженный SDK 2GIS */
  private sdk?: TwoGisSdk

  /**
   * Constructor
   * @param loader 2GIS loader / загрузчик 2GIS
   * @param element container element / DOM-контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: TwoGisMapLoader,
    element?: HTMLElement,
    options?: MapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
  }

  /** Moves the 2GIS map center / Перемещает центр карты 2GIS */
  protected updateCenter(map: TwoGisMapInstance, center: MapCoordinates): void {
    map.setCenter([center.longitude, center.latitude])
  }

  /** Changes the 2GIS map zoom / Изменяет масштаб карты 2GIS */
  protected updateZoom(map: TwoGisMapInstance, zoom: MapZoom): void {
    map.setZoom(resolveMapZoom(zoom))
  }

  /** Fits viewport to bounds / Подстраивает область просмотра под границы */
  protected applyFitBounds(
    map: TwoGisMapInstance,
    bounds: MapBounds,
    padding: Required<MapPadding>
  ): void {
    map.fitBounds(
      {
        southWest: [bounds.southwest.longitude, bounds.southwest.latitude],
        northEast: [bounds.northeast.longitude, bounds.northeast.latitude]
      },
      { padding }
    )
  }

  /** Flies camera smoothly to center and optional zoom / Плавно переносит камеру к центру и масштабу */
  protected applyFlyTo(map: TwoGisMapInstance, center: MapCoordinates, zoom?: MapZoom): void {
    map.setCenter([center.longitude, center.latitude], { animate: true })

    if (zoom !== undefined) {
      map.setZoom(resolveMapZoom(zoom), { animate: true })
    }
  }

  /** Smoothly pans to center / Плавно перемещает карту к центру */
  protected applyPanTo(map: TwoGisMapInstance, center: MapCoordinates): void {
    map.setCenter([center.longitude, center.latitude], { animate: true })
  }

  /** Recalculates container layout size / Пересчитывает размеры карты */
  protected applyResize(map: TwoGisMapInstance): void {
    map.invalidateSize()
  }

  /** Subscribes to clicks on the 2GIS map / Подписывается на клики */
  protected bindClick(
    map: TwoGisMapInstance,
    listener: (coordinates: MapCoordinates) => void
  ): () => void {
    const handler = (event: TwoGisMapEvent): void => {
      if (event.lngLat && event.lngLat.length >= 2) {
        const coordinates: MapCoordinates = {
          latitude: event.lngLat[1],
          longitude: event.lngLat[0]
        }

        if (isValidCoordinates(coordinates)) {
          listener(coordinates)
        }
      }
    }

    map.on('click', handler)
    return () => map.off('click', handler)
  }

  /** Subscribes to moveend events / Подписывается на завершение перемещения */
  protected bindMoveEnd(
    map: TwoGisMapInstance,
    listener: (state: MapViewportState) => void
  ): () => void {
    const handler = (): void => {
      const center = map.getCenter()
      const zoom = map.getZoom()

      if (center && center.length >= 2 && Number.isFinite(zoom)) {
        const centerCoordinates: MapCoordinates = {
          latitude: center[1],
          longitude: center[0]
        }

        if (isValidCoordinates(centerCoordinates)) {
          listener({
            center: centerCoordinates,
            zoom,
            bounds: this.readBounds(map)
          })
        }
      }
    }

    map.on('moveend', handler)
    return () => map.off('moveend', handler)
  }

  /** Subscribes to zoomend events / Подписывается на изменение масштаба */
  protected bindZoomChange(
    map: TwoGisMapInstance,
    listener: (zoom: number) => void
  ): () => void {
    const handler = (): void => {
      const zoom = map.getZoom()

      if (Number.isFinite(zoom)) {
        listener(zoom)
      }
    }

    map.on('zoomend', handler)
    return () => map.off('zoomend', handler)
  }

  /** Adds a circle overlay / Добавляет круг */
  protected createCircle(
    map: TwoGisMapInstance,
    id: string,
    center: MapCoordinates,
    radiusMeters: number,
    options: MapCircleOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const circle = new this.sdk.Circle(map, {
      coordinates: [center.longitude, center.latitude],
      radius: radiusMeters,
      color: options.fillColor ?? '#2563eb',
      strokeColor: options.strokeColor ?? '#2563eb',
      strokeWidth: options.strokeWeight ?? 2
    })

    return { id, remove: (): void => circle.destroy() }
  }

  /** Creates the native 2GIS MapGL instance / Создаёт экземпляр карты 2GIS MapGL */
  protected async createMap(
    element: HTMLElement,
    center: MapCoordinates,
    zoom: MapZoom
  ): Promise<TwoGisMapInstance> {
    const sdk = await this.loader.load()
    this.sdk = sdk

    const style = this.options.style?.trim()
    const language = this.loader.getLanguage().trim().split(/[-_]/)[0]?.toLowerCase() || 'ru'

    return new sdk.Map(element, {
      key: this.loader.getApiKey(),
      center: [center.longitude, center.latitude],
      zoom: resolveMapZoom(zoom),
      minZoom: this.options.minZoom,
      maxZoom: this.options.maxZoom,
      lang: language,
      interactive: this.options.interactive ?? true,
      zoomControl: this.options.controls?.zoom ?? true,
      ...(style && { style })
    })
  }

  /** Creates the 2GIS marker collection / Создаёт коллекцию меток 2GIS */
  protected createMarkers(map: TwoGisMapInstance): TwoGisMapMarkerCollection {
    return new TwoGisMapMarkerCollection(this.sdk as TwoGisSdk, map)
  }

  /** Adds a polygon overlay / Добавляет многоугольник */
  protected createPolygon(
    map: TwoGisMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolygonOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk || points.length < 3) {
      return undefined
    }

    const ring = points.map(point => [point.longitude, point.latitude] as const)
    const first = ring[0]
    const last = ring[ring.length - 1]

    if (first[0] !== last[0] || first[1] !== last[1]) {
      ring.push(first)
    }

    const polygon = new this.sdk.Polygon(map, {
      coordinates: [ring],
      color: options.fillColor ?? '#2563eb',
      strokeColor: options.strokeColor ?? '#2563eb',
      strokeWidth: options.strokeWeight ?? 2
    })

    return { id, remove: (): void => polygon.destroy() }
  }

  /** Adds a polyline overlay / Добавляет линию */
  protected createPolyline(
    map: TwoGisMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolylineOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk || points.length < 2) {
      return undefined
    }

    const polyline = new this.sdk.Polyline(map, {
      coordinates: points.map(point => [point.longitude, point.latitude]),
      color: options.color ?? '#2563eb',
      width: options.weight ?? 3
    })

    return { id, remove: (): void => polyline.destroy() }
  }

  /** Destroys the 2GIS map instance / Освобождает ресурсы карты 2GIS */
  protected destroyMap(map: TwoGisMapInstance): void {
    this.sdk = undefined
    map.destroy()
  }

  /** Reads visible map bounds defensively / Читает текущие границы области с защитой от неинициализированного состояния */
  protected readBounds(map: TwoGisMapInstance): MapBounds | undefined {
    const bounds = map.getBounds()

    if (
      !bounds?.northEast
      || !bounds.southWest
      || bounds.northEast.length < 2
      || bounds.southWest.length < 2
    ) {
      return undefined
    }

    const northeast: MapCoordinates = {
      longitude: bounds.northEast[0],
      latitude: bounds.northEast[1]
    }
    const southwest: MapCoordinates = {
      longitude: bounds.southWest[0],
      latitude: bounds.southWest[1]
    }

    if (!isValidCoordinates(northeast) || !isValidCoordinates(southwest)) {
      return undefined
    }

    return { northeast, southwest }
  }
}
