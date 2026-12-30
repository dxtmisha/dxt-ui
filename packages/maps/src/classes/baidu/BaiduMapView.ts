import { isDomRuntime, type ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapViewAbstract } from '../abstract/MapViewAbstract'
import { BaiduMapMarkerCollection } from './BaiduMapMarkerCollection'
import { resolveMapZoom } from '../../functions/resolveMapZoom'
import type { BaiduMapLoader } from './BaiduMapLoader'
import type { BaiduMapMarker } from './BaiduMapMarker'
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
  BaiduEvent,
  BaiduMapInstance,
  BaiduMapsSdk,
  BaiduPoint
} from '../../types/baiduMapsTypes'

/**
 * Interactive Baidu Maps (百度地图) JS API GL view.
 *
 * Интерактивная карта Baidu Maps (百度地图) JS API GL.
 */
export class BaiduMapView extends MapViewAbstract<BaiduMapInstance, BaiduMapMarker> {
  /** Loaded Baidu SDK / Загруженный SDK Baidu */
  private sdk?: BaiduMapsSdk

  /**
   * Constructor
   * @param loader Baidu loader / загрузчик Baidu
   * @param element container element / DOM-контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: BaiduMapLoader,
    element?: HTMLElement,
    options?: MapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
  }

  /** Moves the Baidu map center / Перемещает центр карты Baidu */
  protected updateCenter(map: BaiduMapInstance, center: MapCoordinates): void {
    if (!this.sdk) {
      return
    }

    const providerCenter = this.loader.toProviderCoordinates(center)
    map.setCenter(new this.sdk.Point(providerCenter.longitude, providerCenter.latitude))
  }

  /** Switches Baidu Maps GL base layer type / Переключает базовый слой Baidu Maps GL */
  protected updateMapType(map: BaiduMapInstance, mapType: MapType): void {
    map.setMapType(this.resolveNativeMapType(mapType))
  }

  /** Changes Baidu zoom level / Изменяет масштаб Baidu */
  protected updateZoom(map: BaiduMapInstance, zoom: MapZoom): void {
    map.setZoom(resolveMapZoom(zoom))
  }

  /** Fits viewport to bounds / Подстраивает область просмотра */
  protected applyFitBounds(
    map: BaiduMapInstance,
    bounds: MapBounds,
    padding: Required<MapPadding>
  ): void {
    if (!this.sdk) {
      return
    }

    const southwest = this.loader.toProviderCoordinates(bounds.southwest)
    const northeast = this.loader.toProviderCoordinates(bounds.northeast)
    map.setViewport(
      [
        new this.sdk.Point(southwest.longitude, southwest.latitude),
        new this.sdk.Point(northeast.longitude, northeast.latitude)
      ],
      { margins: [padding.top, padding.right, padding.bottom, padding.left] }
    )
  }

  /** Flies camera to target position / Плавно переносит камеру */
  protected applyFlyTo(map: BaiduMapInstance, center: MapCoordinates, zoom?: MapZoom): void {
    if (!this.sdk) {
      return
    }

    const providerCenter = this.loader.toProviderCoordinates(center)
    const point = new this.sdk.Point(providerCenter.longitude, providerCenter.latitude)

    if (zoom !== undefined) {
      map.centerAndZoom(point, resolveMapZoom(zoom))
    } else {
      map.panTo(point)
    }
  }

  /** Smoothly pans to center / Плавно перемещает карту */
  protected applyPanTo(map: BaiduMapInstance, center: MapCoordinates): void {
    if (!this.sdk) {
      return
    }

    const providerCenter = this.loader.toProviderCoordinates(center)
    map.panTo(new this.sdk.Point(providerCenter.longitude, providerCenter.latitude))
  }

  /** Recalculates Baidu map layout dimensions / Пересчитывает размеры карты Baidu */
  protected applyResize(map: BaiduMapInstance): void {
    if (map.resize) {
      map.resize()
    } else {
      map.checkResize?.()
    }
  }

  /** Subscribes to clicks on the Baidu map / Подписывается на клики */
  protected bindClick(
    map: BaiduMapInstance,
    listener: (coordinates: MapCoordinates) => void
  ): () => void {
    const handler = (event: BaiduEvent): void => {
      const point = event.latlng ?? event.point

      if (point) {
        listener(this.loader.fromProviderCoordinates({ latitude: point.lat, longitude: point.lng }))
      }
    }

    map.addEventListener('click', handler)
    return () => map.removeEventListener('click', handler)
  }

  /** Subscribes to moveend events / Подписывается на завершение перемещения */
  protected bindMoveEnd(
    map: BaiduMapInstance,
    listener: (state: MapViewportState) => void
  ): () => void {
    const handler = (): void => {
      const center = map.getCenter()

      if (!center) {
        return
      }

      listener({
        center: this.loader.fromProviderCoordinates({ latitude: center.lat, longitude: center.lng }),
        zoom: map.getZoom(),
        bounds: this.readBounds(map)
      })
    }

    map.addEventListener('moveend', handler)
    return () => map.removeEventListener('moveend', handler)
  }

  /** Subscribes to zoomend events / Подписывается на изменение масштаба */
  protected bindZoomChange(
    map: BaiduMapInstance,
    listener: (zoom: number) => void
  ): () => void {
    const handler = (): void => {
      listener(map.getZoom())
    }

    map.addEventListener('zoomend', handler)
    return () => map.removeEventListener('zoomend', handler)
  }

  /** Draws a circle overlay / Рисует круг */
  protected createCircle(
    map: BaiduMapInstance,
    id: string,
    center: MapCoordinates,
    radiusMeters: number,
    options: MapCircleOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const providerCenter = this.loader.toProviderCoordinates(center)
    const overlay = new this.sdk.Circle(
      new this.sdk.Point(providerCenter.longitude, providerCenter.latitude),
      radiusMeters,
      {
        strokeColor: options.strokeColor ?? '#2563eb',
        strokeWeight: options.strokeWeight ?? 2,
        strokeOpacity: options.strokeOpacity ?? 0.9,
        fillColor: options.fillColor ?? '#2563eb',
        fillOpacity: options.fillOpacity ?? 0.2
      }
    )
    map.addOverlay(overlay)

    return { id, remove: (): void => map.removeOverlay(overlay) }
  }

  /** Creates the native Baidu Maps GL instance / Создаёт карту Baidu Maps GL */
  protected async createMap(
    element: HTMLElement,
    center: MapCoordinates,
    zoom: MapZoom
  ): Promise<BaiduMapInstance> {
    const sdk = await this.loader.load()
    this.sdk = sdk

    const providerCenter = this.loader.toProviderCoordinates(center)
    const map = new sdk.Map(element, {
      ...(this.options.minZoom !== undefined && { minZoom: this.options.minZoom }),
      ...(this.options.maxZoom !== undefined && { maxZoom: this.options.maxZoom })
    })
    map.centerAndZoom(
      new sdk.Point(providerCenter.longitude, providerCenter.latitude),
      resolveMapZoom(zoom)
    )

    const interactive = this.options.interactive ?? true
    map.enableScrollWheelZoom(interactive)

    if (interactive) {
      map.enableDragging()
    } else {
      map.disableDragging()
      map.disableDoubleClickZoom()
    }

    if (this.mapType !== 'roadmap') {
      this.updateMapType(map, this.mapType)
    }

    const customStyle = this.options.style?.trim()

    if (customStyle && map.setMapStyleV2) {
      map.setMapStyleV2({ styleId: customStyle })
    }

    if (this.options.controls?.zoom && sdk.ZoomControl) {
      map.addControl(new sdk.ZoomControl())
    }

    if (this.options.controls?.scale && sdk.ScaleControl) {
      map.addControl(new sdk.ScaleControl())
    }

    return map
  }

  /** Creates the Baidu marker collection / Создаёт коллекцию меток Baidu */
  protected createMarkers(map: BaiduMapInstance): BaiduMapMarkerCollection {
    return new BaiduMapMarkerCollection(this.loader, this.sdk as BaiduMapsSdk, map)
  }

  /** Draws a polygon overlay / Рисует многоугольник */
  protected createPolygon(
    map: BaiduMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolygonOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const baiduPoints = this.toProviderPoints(this.sdk, points)
    const overlay = new this.sdk.Polygon(baiduPoints, {
      strokeColor: options.strokeColor ?? '#2563eb',
      strokeWeight: options.strokeWeight ?? 2,
      strokeOpacity: options.strokeOpacity ?? 0.9,
      fillColor: options.fillColor ?? '#2563eb',
      fillOpacity: options.fillOpacity ?? 0.2
    })
    map.addOverlay(overlay)

    return { id, remove: (): void => map.removeOverlay(overlay) }
  }

  /** Draws a polyline overlay / Рисует линию */
  protected createPolyline(
    map: BaiduMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolylineOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const baiduPoints = this.toProviderPoints(this.sdk, points)
    const overlay = new this.sdk.Polyline(baiduPoints, {
      strokeColor: options.color ?? '#2563eb',
      strokeWeight: options.weight ?? 3,
      strokeOpacity: options.opacity ?? 0.9,
      strokeStyle: options.dashed ? 'dashed' : 'solid'
    })
    map.addOverlay(overlay)

    return { id, remove: (): void => map.removeOverlay(overlay) }
  }

  /** Releases Baidu Maps GL instance resources and clears SDK reference / Освобождает ресурсы карты Baidu и очищает ссылку на SDK */
  protected destroyMap(map: BaiduMapInstance): void {
    map.closeInfoWindow()
    map.destroy?.()
    this.sdk = undefined
  }

  /** Reads visible map bounds / Читает текущие границы области */
  protected readBounds(map: BaiduMapInstance): MapBounds | undefined {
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
        latitude: northeast.lat,
        longitude: northeast.lng
      }),
      southwest: this.loader.fromProviderCoordinates({
        latitude: southwest.lat,
        longitude: southwest.lng
      })
    }
  }

  /** Resolves the Baidu Maps GL map type identifier / Преобразует тип карты в константу Baidu Maps GL */
  private resolveNativeMapType(mapType: MapType): unknown {
    const windowRecord = isDomRuntime()
      ? (window as unknown as Record<string, unknown>)
      : undefined

    if (mapType === 'satellite') {
      return windowRecord?.BMAP_SATELLITE_MAP ?? windowRecord?.BMAP_EARTH_MAP ?? 'B_SATELLITE_MAP'
    }

    if (mapType === 'hybrid') {
      return windowRecord?.BMAP_EARTH_MAP ?? windowRecord?.BMAP_SATELLITE_MAP ?? 'B_EARTH_MAP'
    }

    return windowRecord?.BMAP_NORMAL_MAP ?? 'B_NORMAL_MAP'
  }

  /** Converts public coordinates into Baidu BD-09 Point objects / Преобразует массив координат в точки Baidu */
  private toProviderPoints(sdk: BaiduMapsSdk, points: readonly MapCoordinates[]): BaiduPoint[] {
    return points.map((point) => {
      const converted = this.loader.toProviderCoordinates(point)
      return new sdk.Point(converted.longitude, converted.latitude)
    })
  }
}
