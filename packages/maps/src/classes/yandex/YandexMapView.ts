import { isObjectNotArray, type ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapViewAbstract } from '../abstract/MapViewAbstract'
import { YandexMapMarkerCollection } from './YandexMapMarkerCollection'
import { createCirclePolygon } from '../../functions/createCirclePolygon'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import { resolveMapZoom } from '../../functions/resolveMapZoom'
import type { YandexMapLoader } from './YandexMapLoader'
import type { YandexMapMarker } from './YandexMapMarker'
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
import type { YandexMapInstance, YandexMapsSdk } from '../../types/yandexMapsTypes'

/**
 * Interactive Yandex Maps v3 view.
 *
 * Интерактивная карта Yandex Maps v3.
 */
export class YandexMapView extends MapViewAbstract<YandexMapInstance, YandexMapMarker> {
  /** Loaded Yandex Maps SDK / Загруженный SDK Yandex Maps */
  private sdk?: YandexMapsSdk

  /** Last reported zoom level used to suppress redundant zoom events on pan / Последний переданный масштаб для фильтрации событий при сдвиге */
  private lastReportedZoom?: number

  /** Click listener set / Подписчики кликов */
  private readonly yandexClickListeners = new Set<(coordinates: MapCoordinates) => void>()

  /** Move listener set / Подписчики перемещения */
  private readonly yandexMoveListeners = new Set<(state: MapViewportState) => void>()

  /** Zoom listener set / Подписчики изменения масштаба */
  private readonly yandexZoomListeners = new Set<(zoom: number) => void>()

  /**
   * Constructor
   * @param loader Yandex Maps loader / загрузчик Yandex Maps
   * @param element container element / DOM-контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: YandexMapLoader,
    element?: HTMLElement,
    options?: MapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
  }

  /** Moves the Yandex map center / Перемещает центр карты Yandex */
  protected updateCenter(map: YandexMapInstance, center: MapCoordinates): void {
    map.setLocation({ center: [center.longitude, center.latitude] })
  }

  /** Switches Yandex map theme/scheme when supported / Переключает тему карты */
  protected updateMapType(map: YandexMapInstance, _mapType: MapType): void {
    map.update({ theme: this.options.theme ?? 'light' })
  }

  /** Changes Yandex map zoom / Изменяет масштаб карты Yandex */
  protected updateZoom(map: YandexMapInstance, zoom: MapZoom): void {
    map.setLocation({ zoom: resolveMapZoom(zoom) })
  }

  /** Fits viewport to bounds / Подстраивает область просмотра под границы */
  protected applyFitBounds(
    map: YandexMapInstance,
    bounds: MapBounds,
    _padding: Required<MapPadding>
  ): void {
    map.setLocation({
      bounds: [
        [bounds.southwest.longitude, bounds.southwest.latitude],
        [bounds.northeast.longitude, bounds.northeast.latitude]
      ]
    })
  }

  /** Flies camera smoothly / Плавно переносит камеру */
  protected applyFlyTo(map: YandexMapInstance, center: MapCoordinates, zoom?: MapZoom): void {
    map.setLocation({
      center: [center.longitude, center.latitude],
      ...(zoom !== undefined && { zoom: resolveMapZoom(zoom) }),
      duration: 400
    })
  }

  /** Smoothly pans to center / Плавно перемещает камеру к центру */
  protected applyPanTo(map: YandexMapInstance, center: MapCoordinates): void {
    map.setLocation({
      center: [center.longitude, center.latitude],
      duration: 300
    })
  }

  /** Subscribes to clicks on the Yandex map / Подписывается на клики */
  protected bindClick(
    _map: YandexMapInstance,
    listener: (coordinates: MapCoordinates) => void
  ): () => void {
    this.yandexClickListeners.add(listener)
    return () => {
      this.yandexClickListeners.delete(listener)
    }
  }

  /** Subscribes to movement completion / Подписывается на завершение перемещения */
  protected bindMoveEnd(
    _map: YandexMapInstance,
    listener: (state: MapViewportState) => void
  ): () => void {
    this.yandexMoveListeners.add(listener)
    return () => {
      this.yandexMoveListeners.delete(listener)
    }
  }

  /** Subscribes to zoom changes / Подписывается на изменение масштаба */
  protected bindZoomChange(
    _map: YandexMapInstance,
    listener: (zoom: number) => void
  ): () => void {
    this.yandexZoomListeners.add(listener)
    return () => {
      this.yandexZoomListeners.delete(listener)
    }
  }

  /** Creates a circle overlay approximated as a `YMapFeature` polygon / Добавляет круг */
  protected createCircle(
    map: YandexMapInstance,
    id: string,
    center: MapCoordinates,
    radiusMeters: number,
    options: MapCircleOptions
  ): MapOverlayHandle | undefined {
    const ring = createCirclePolygon(center, radiusMeters)
    return this.createPolygon(map, id, ring, options)
  }

  /** Creates the native Yandex Maps v3 instance / Создаёт экземпляр Yandex Maps v3 */
  protected async createMap(
    element: HTMLElement,
    center: MapCoordinates,
    zoom: MapZoom
  ): Promise<YandexMapInstance> {
    const sdk = await this.loader.load()
    this.sdk = sdk

    const initialZoom = resolveMapZoom(zoom)
    const map = new sdk.YMap(element, {
      location: {
        center: [center.longitude, center.latitude],
        zoom: initialZoom
      },
      theme: this.options.theme ?? 'light',
      zoomRange: {
        min: this.options.minZoom ?? 0,
        max: this.options.maxZoom ?? 21
      },
      behaviors: (this.options.interactive ?? true)
        ? ['drag', 'scrollZoom', 'pinchZoom', 'dblClick']
        : []
    })

    this.lastReportedZoom = Number.isFinite(map.zoom) ? map.zoom : initialZoom

    map.addChild(new sdk.YMapDefaultSchemeLayer())
    map.addChild(new sdk.YMapDefaultFeaturesLayer())

    const listener = new sdk.YMapListener({
      onClick: (target: unknown, event?: { coordinates?: readonly [number, number] }): void => {
        if (isObjectNotArray(target) && target.type === 'marker') {
          return
        }

        if (event?.coordinates && event.coordinates.length >= 2) {
          const coordinates: MapCoordinates = {
            latitude: event.coordinates[1],
            longitude: event.coordinates[0]
          }

          if (isValidCoordinates(coordinates)) {
            for (const callback of [...this.yandexClickListeners]) {
              callback(coordinates)
            }
          }
        }
      },
      onActionEnd: (): void => {
        const currentCenter = map.center
        const currentZoom = map.zoom

        if (currentCenter && currentCenter.length >= 2 && Number.isFinite(currentZoom)) {
          const centerCoordinates: MapCoordinates = {
            latitude: currentCenter[1],
            longitude: currentCenter[0]
          }

          if (isValidCoordinates(centerCoordinates)) {
            const state: MapViewportState = {
              center: centerCoordinates,
              zoom: currentZoom,
              bounds: this.readBounds(map)
            }

            for (const callback of [...this.yandexMoveListeners]) {
              callback(state)
            }
          }
        }

        if (Number.isFinite(currentZoom) && currentZoom !== this.lastReportedZoom) {
          this.lastReportedZoom = currentZoom

          for (const callback of [...this.yandexZoomListeners]) {
            callback(currentZoom)
          }
        }
      }
    })
    map.addChild(listener)

    return map
  }

  /** Creates the Yandex marker collection / Создаёт коллекцию меток Yandex */
  protected createMarkers(map: YandexMapInstance): YandexMapMarkerCollection {
    return new YandexMapMarkerCollection(this.sdk as YandexMapsSdk, map)
  }

  /** Creates a polygon `YMapFeature` / Добавляет многоугольник */
  protected createPolygon(
    map: YandexMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolygonOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk || points.length < 3) {
      return undefined
    }

    const closed = points.map(point => [point.longitude, point.latitude] as const)
    const first = closed[0]
    const last = closed[closed.length - 1]

    if (first[0] !== last[0] || first[1] !== last[1]) {
      closed.push(first)
    }

    const feature = new this.sdk.YMapFeature({
      id,
      geometry: {
        type: 'Polygon',
        coordinates: [closed]
      },
      style: {
        fill: options.fillColor ?? '#2563eb',
        fillOpacity: options.fillOpacity ?? 0.2,
        stroke: [{
          color: options.strokeColor ?? '#2563eb',
          width: options.strokeWeight ?? 2,
          opacity: options.strokeOpacity ?? 0.9
        }]
      }
    })

    map.addChild(feature)
    return {
      id,
      remove: (): void => map.removeChild(feature)
    }
  }

  /** Creates a polyline `YMapFeature` / Добавляет линию */
  protected createPolyline(
    map: YandexMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolylineOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk || points.length < 2) {
      return undefined
    }

    const feature = new this.sdk.YMapFeature({
      id,
      geometry: {
        type: 'LineString',
        coordinates: points.map(point => [point.longitude, point.latitude])
      },
      style: {
        stroke: [{
          color: options.color ?? '#2563eb',
          width: options.weight ?? 3,
          opacity: options.opacity ?? 0.9,
          ...(options.dashed && { dash: [6, 6] })
        }]
      }
    })

    map.addChild(feature)
    return {
      id,
      remove: (): void => map.removeChild(feature)
    }
  }

  /** Destroys Yandex map instance / Освобождает ресурсы карты Yandex */
  protected destroyMap(map: YandexMapInstance): void {
    this.sdk = undefined
    this.lastReportedZoom = undefined
    this.yandexClickListeners.clear()
    this.yandexMoveListeners.clear()
    this.yandexZoomListeners.clear()
    map.destroy()
  }

  /** Reads visible Yandex map bounds normalized into southwest/northeast corners / Читает текущие границы области */
  protected readBounds(map: YandexMapInstance): MapBounds | undefined {
    if (!map.bounds || map.bounds.length < 2) {
      return undefined
    }

    const first = map.bounds[0]
    const second = map.bounds[1]

    if (!first || !second || first.length < 2 || second.length < 2) {
      return undefined
    }

    const southwest: MapCoordinates = {
      latitude: Math.min(first[1], second[1]),
      longitude: Math.min(first[0], second[0])
    }
    const northeast: MapCoordinates = {
      latitude: Math.max(first[1], second[1]),
      longitude: Math.max(first[0], second[0])
    }

    if (!isValidCoordinates(southwest) || !isValidCoordinates(northeast)) {
      return undefined
    }

    return { northeast, southwest }
  }
}
