import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapViewAbstract } from '../abstract/MapViewAbstract'
import { TwoGisMapMarkerCollection } from './TwoGisMapMarkerCollection'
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
      if (event.lngLat) {
        listener({ latitude: event.lngLat[1], longitude: event.lngLat[0] })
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
      listener({
        center: { latitude: center[1], longitude: center[0] },
        zoom: map.getZoom(),
        bounds: this.readBounds(map)
      })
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
      listener(map.getZoom())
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

    return new sdk.Map(element, {
      key: this.loader.getApiKey(),
      center: [center.longitude, center.latitude],
      zoom: resolveMapZoom(zoom),
      minZoom: this.options.minZoom,
      maxZoom: this.options.maxZoom,
      lang: this.loader.getLanguage(),
      interactive: this.options.interactive ?? true,
      zoomControl: this.options.controls?.zoom ?? true,
      ...(this.options.style && { style: this.options.style })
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
    if (!this.sdk) {
      return undefined
    }

    const polygon = new this.sdk.Polygon(map, {
      coordinates: [points.map(point => [point.longitude, point.latitude])],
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
    if (!this.sdk) {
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
    map.destroy()
  }

  /** Reads visible map bounds / Читает текущие границы области */
  protected readBounds(map: TwoGisMapInstance): MapBounds | undefined {
    const bounds = map.getBounds()
    return {
      northeast: { longitude: bounds.northEast[0], latitude: bounds.northEast[1] },
      southwest: { longitude: bounds.southWest[0], latitude: bounds.southWest[1] }
    }
  }
}
