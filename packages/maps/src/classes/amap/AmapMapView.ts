import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapViewAbstract } from '../abstract/MapViewAbstract'
import { AmapMapMarkerCollection } from './AmapMapMarkerCollection'
import { resolveMapZoom } from '../../functions/resolveMapZoom'
import type { AmapMapLoader } from './AmapMapLoader'
import type { AmapMapMarker } from './AmapMapMarker'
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
  AmapEvent,
  AmapMapInstance,
  AmapOverlayInstance,
  AmapSdk
} from '../../types/amapTypes'

/**
 * Interactive AMap (Gaode / 高德地图) JS API 2.0 map view.
 *
 * Интерактивная карта AMap (Gaode / 高德地图) JS API 2.0.
 */
export class AmapMapView extends MapViewAbstract<AmapMapInstance, AmapMapMarker> {
  /** Loaded AMap SDK / Загруженный SDK AMap */
  private sdk?: AmapSdk

  /** Extra satellite/roadnet tile layers / Дополнительные слои спутника */
  private extraLayers: AmapOverlayInstance[] = []

  /**
   * Constructor
   * @param loader AMap loader / загрузчик AMap
   * @param element container element / DOM-контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: AmapMapLoader,
    element?: HTMLElement,
    options?: MapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
  }

  /** Moves the AMap center / Перемещает центр карты AMap */
  protected updateCenter(map: AmapMapInstance, center: MapCoordinates): void {
    const providerCenter = this.loader.toProviderCoordinates(center)
    map.setCenter([providerCenter.longitude, providerCenter.latitude])
  }

  /** Switches AMap base layer type / Переключает базовый слой AMap */
  protected updateMapType(map: AmapMapInstance, mapType: MapType): void {
    this.clearExtraLayers(map)

    if ((mapType === 'satellite' || mapType === 'hybrid') && this.sdk?.TileLayer?.Satellite) {
      const satellite = new this.sdk.TileLayer.Satellite()
      map.add(satellite)
      this.extraLayers.push(satellite)

      if (mapType === 'hybrid' && this.sdk.TileLayer.RoadNet) {
        const roadNet = new this.sdk.TileLayer.RoadNet()
        map.add(roadNet)
        this.extraLayers.push(roadNet)
      }
    }
  }

  /** Changes AMap zoom level / Изменяет масштаб AMap */
  protected updateZoom(map: AmapMapInstance, zoom: MapZoom): void {
    map.setZoom(resolveMapZoom(zoom))
  }

  /** Fits viewport to bounds / Подстраивает область просмотра */
  protected applyFitBounds(
    map: AmapMapInstance,
    bounds: MapBounds,
    padding: Required<MapPadding>
  ): void {
    const southwest = this.loader.toProviderCoordinates(bounds.southwest)
    const northeast = this.loader.toProviderCoordinates(bounds.northeast)
    const avoid = [padding.top, padding.bottom, padding.left, padding.right]

    if (map.setBounds && this.sdk?.Bounds) {
      map.setBounds(
        new this.sdk.Bounds(
          [southwest.longitude, southwest.latitude],
          [northeast.longitude, northeast.latitude]
        ),
        true,
        avoid
      )
      return
    }

    if (!this.sdk?.Polygon) {
      super.applyFitBounds(map, bounds, padding)
      return
    }

    const helper = new this.sdk.Polygon({
      path: [
        [southwest.longitude, southwest.latitude],
        [northeast.longitude, southwest.latitude],
        [northeast.longitude, northeast.latitude],
        [southwest.longitude, northeast.latitude]
      ]
    })

    try {
      map.setFitView([helper], true, avoid)
    } finally {
      helper.setMap(null)
    }
  }

  /** Flies camera to target position / Плавно переносит камеру */
  protected applyFlyTo(map: AmapMapInstance, center: MapCoordinates, zoom?: MapZoom): void {
    const providerCenter = this.loader.toProviderCoordinates(center)

    if (zoom !== undefined) {
      map.setZoomAndCenter(resolveMapZoom(zoom), [providerCenter.longitude, providerCenter.latitude])
    } else {
      map.panTo([providerCenter.longitude, providerCenter.latitude])
    }
  }

  /** Smoothly pans to center / Плавно перемещает карту */
  protected applyPanTo(map: AmapMapInstance, center: MapCoordinates): void {
    const providerCenter = this.loader.toProviderCoordinates(center)
    map.panTo([providerCenter.longitude, providerCenter.latitude])
  }

  /** Recalculates layout dimensions / Пересчитывает размеры */
  protected applyResize(map: AmapMapInstance): void {
    map.resize()
  }

  /** Subscribes to clicks on the AMap canvas / Подписывается на клики */
  protected bindClick(
    map: AmapMapInstance,
    listener: (coordinates: MapCoordinates) => void
  ): () => void {
    const handler = (event: AmapEvent): void => {
      if (event.lnglat) {
        listener(
          this.loader.fromProviderCoordinates({
            latitude: event.lnglat.getLat(),
            longitude: event.lnglat.getLng()
          })
        )
      }
    }

    map.on('click', handler)
    return () => map.off('click', handler)
  }

  /** Subscribes to moveend events / Подписывается на завершение перемещения */
  protected bindMoveEnd(
    map: AmapMapInstance,
    listener: (state: MapViewportState) => void
  ): () => void {
    const handler = (): void => {
      const center = map.getCenter()

      if (!center) {
        return
      }

      listener({
        center: this.loader.fromProviderCoordinates({
          latitude: center.getLat(),
          longitude: center.getLng()
        }),
        zoom: map.getZoom(),
        bounds: this.readBounds(map)
      })
    }

    map.on('moveend', handler)
    return () => map.off('moveend', handler)
  }

  /** Subscribes to zoomend events / Подписывается на изменение масштаба */
  protected bindZoomChange(
    map: AmapMapInstance,
    listener: (zoom: number) => void
  ): () => void {
    const handler = (): void => {
      listener(map.getZoom())
    }

    map.on('zoomend', handler)
    return () => map.off('zoomend', handler)
  }

  /** Draws a circle overlay / Рисует круг */
  protected createCircle(
    map: AmapMapInstance,
    id: string,
    center: MapCoordinates,
    radiusMeters: number,
    options: MapCircleOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const providerCenter = this.loader.toProviderCoordinates(center)
    const circle = new this.sdk.Circle({
      center: [providerCenter.longitude, providerCenter.latitude],
      radius: radiusMeters,
      strokeColor: options.strokeColor ?? '#2563eb',
      strokeWeight: options.strokeWeight ?? 2,
      strokeOpacity: options.strokeOpacity ?? 0.9,
      fillColor: options.fillColor ?? '#2563eb',
      fillOpacity: options.fillOpacity ?? 0.2
    })
    map.add(circle)

    return { id, remove: (): void => circle.setMap(null) }
  }

  /** Creates the native AMap instance / Создаёт карту AMap */
  protected async createMap(
    element: HTMLElement,
    center: MapCoordinates,
    zoom: MapZoom
  ): Promise<AmapMapInstance> {
    const sdk = await this.loader.load()
    this.sdk = sdk

    const providerCenter = this.loader.toProviderCoordinates(center)
    const interactive = this.options.interactive ?? true
    const style = this.options.style?.trim()
      || (this.options.theme === 'dark' ? 'amap://styles/dark' : 'amap://styles/normal')

    const map = new sdk.Map(element, {
      center: [providerCenter.longitude, providerCenter.latitude],
      zoom: resolveMapZoom(zoom),
      zooms: [this.options.minZoom ?? 2, this.options.maxZoom ?? 20],
      dragEnable: interactive,
      zoomEnable: interactive,
      doubleClickZoom: interactive,
      lang: this.loader.getLanguage().trim().toLowerCase().startsWith('zh') ? 'zh_cn' : 'en',
      mapStyle: style
    })

    if (this.mapType === 'satellite' || this.mapType === 'hybrid') {
      this.updateMapType(map, this.mapType)
    }

    return map
  }

  /** Creates the AMap marker collection / Создаёт коллекцию меток AMap */
  protected createMarkers(map: AmapMapInstance): AmapMapMarkerCollection {
    return new AmapMapMarkerCollection(this.loader, this.sdk as AmapSdk, map)
  }

  /** Draws a polygon overlay / Рисует многоугольник */
  protected createPolygon(
    map: AmapMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolygonOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const polygon = new this.sdk.Polygon({
      path: this.toProviderPath(points),
      strokeColor: options.strokeColor ?? '#2563eb',
      strokeWeight: options.strokeWeight ?? 2,
      strokeOpacity: options.strokeOpacity ?? 0.9,
      fillColor: options.fillColor ?? '#2563eb',
      fillOpacity: options.fillOpacity ?? 0.2
    })
    map.add(polygon)

    return { id, remove: (): void => polygon.setMap(null) }
  }

  /** Draws a polyline overlay / Рисует линию */
  protected createPolyline(
    map: AmapMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolylineOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const polyline = new this.sdk.Polyline({
      path: this.toProviderPath(points),
      strokeColor: options.color ?? '#2563eb',
      strokeWeight: options.weight ?? 3,
      strokeOpacity: options.opacity ?? 0.9,
      strokeStyle: options.dashed ? 'dashed' : 'solid'
    })
    map.add(polyline)

    return { id, remove: (): void => polyline.setMap(null) }
  }

  /** Destroys the AMap instance / Освобождает ресурсы карты AMap */
  protected destroyMap(map: AmapMapInstance): void {
    this.clearExtraLayers(map)
    this.sdk = undefined
    map.destroy()
  }

  /** Reads visible map bounds / Читает текущие границы области */
  protected readBounds(map: AmapMapInstance): MapBounds | undefined {
    const bounds = map.getBounds()

    if (!bounds) {
      return undefined
    }

    const northeast = bounds.getNorthEast()
    const southwest = bounds.getSouthWest()

    if (!northeast || !southwest) {
      return undefined
    }

    return {
      northeast: this.loader.fromProviderCoordinates({
        latitude: northeast.getLat(),
        longitude: northeast.getLng()
      }),
      southwest: this.loader.fromProviderCoordinates({
        latitude: southwest.getLat(),
        longitude: southwest.getLng()
      })
    }
  }

  /** Removes and clears active satellite/roadnet tile layers / Удаляет и очищает дополнительные тайловые слои */
  private clearExtraLayers(map: AmapMapInstance): void {
    for (const layer of this.extraLayers) {
      map.remove(layer)
    }

    this.extraLayers = []
  }

  /** Converts a sequence of public coordinates into AMap `[longitude, latitude]` tuples / Преобразует массив координат в путь AMap */
  private toProviderPath(points: readonly MapCoordinates[]): [number, number][] {
    return points.map((point) => {
      const providerPoint = this.loader.toProviderCoordinates(point)
      return [providerPoint.longitude, providerPoint.latitude]
    })
  }
}
