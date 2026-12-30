import { MapViewAbstract } from '../abstract/MapViewAbstract'
import { VectorMapMarkerCollection } from './VectorMapMarkerCollection'
import { createCirclePolygon } from '../../functions/createCirclePolygon'
import { resolveMapZoom } from '../../functions/resolveMapZoom'
import type { VectorMapMarker } from './VectorMapMarker'
import type {
  MapBounds,
  MapCircleOptions,
  MapCoordinates,
  MapOverlayHandle,
  MapPadding,
  MapPolygonOptions,
  MapPolylineOptions,
  MapTheme,
  MapType,
  MapViewportState,
  MapZoom
} from '../../types/mapsTypes'
import type { VectorMapEvent, VectorMapInstance, VectorMapSdk } from '../../types/vectorMapTypes'

/**
 * Abstract base map view shared by Mapbox GL, Goong JS and Vietmap GL providers.
 *
 * Абстрактный базовый класс карты для провайдеров Mapbox GL, Goong JS и Vietmap GL.
 */
export abstract class VectorMapViewAbstract extends MapViewAbstract<VectorMapInstance, VectorMapMarker> {
  /** Active SDK reference / Ссылка на загруженный SDK */
  private sdk?: VectorMapSdk

  /** Moves the Vector GL map center / Перемещает центр карты Vector GL */
  protected updateCenter(map: VectorMapInstance, center: MapCoordinates): void {
    map.setCenter([center.longitude, center.latitude])
  }

  /** Switches the style URL when the map type changes / Переключает стиль при смене типа карты */
  protected updateMapType(map: VectorMapInstance, mapType: MapType): void {
    map.setStyle(this.resolveStyleUrl(mapType, this.options.theme ?? 'light'))
  }

  /** Changes the Vector GL map zoom / Изменяет масштаб карты Vector GL */
  protected updateZoom(map: VectorMapInstance, zoom: MapZoom): void {
    map.setZoom(resolveMapZoom(zoom))
  }

  /** Fits the map viewport to bounds / Подстраивает область просмотра под границы */
  protected applyFitBounds(
    map: VectorMapInstance,
    bounds: MapBounds,
    padding: Required<MapPadding>
  ): void {
    map.fitBounds(
      [
        [bounds.southwest.longitude, bounds.southwest.latitude],
        [bounds.northeast.longitude, bounds.northeast.latitude]
      ],
      { padding }
    )
  }

  /** Flies the camera smoothly / Плавно переносит камеру */
  protected applyFlyTo(map: VectorMapInstance, center: MapCoordinates, zoom?: MapZoom): void {
    map.flyTo({
      center: [center.longitude, center.latitude],
      ...(zoom !== undefined && { zoom: resolveMapZoom(zoom) })
    })
  }

  /** Smoothly pans to center / Плавно перемещает камеру к центру */
  protected applyPanTo(map: VectorMapInstance, center: MapCoordinates): void {
    map.panTo([center.longitude, center.latitude])
  }

  /** Triggers resize recalculation / Пересчитывает размеры карты */
  protected applyResize(map: VectorMapInstance): void {
    map.resize()
  }

  /** Subscribes to click events / Подписывается на клики по карте */
  protected bindClick(
    map: VectorMapInstance,
    listener: (coordinates: MapCoordinates) => void
  ): () => void {
    const handler = (event: VectorMapEvent): void => {
      if (event.lngLat) {
        listener({ latitude: event.lngLat.lat, longitude: event.lngLat.lng })
      }
    }

    map.on('click', handler)
    return () => map.off('click', handler)
  }

  /** Subscribes to moveend events / Подписывается на завершение перемещения */
  protected bindMoveEnd(
    map: VectorMapInstance,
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
    map: VectorMapInstance,
    listener: (zoom: number) => void
  ): () => void {
    const handler = (): void => {
      listener(map.getZoom())
    }

    map.on('zoomend', handler)
    return () => map.off('zoomend', handler)
  }

  /** Adds a circle overlay using a geodesic polygon GeoJSON layer / Добавляет круг в виде GeoJSON-многоугольника */
  protected createCircle(
    map: VectorMapInstance,
    id: string,
    center: MapCoordinates,
    radiusMeters: number,
    options: MapCircleOptions
  ): MapOverlayHandle | undefined {
    const ring = createCirclePolygon(center, radiusMeters)
    return this.createGeoJsonPolygon(map, id, 'circle', ring, options)
  }

  /** Creates the native Vector GL map instance / Создаёт нативный экземпляр Vector GL карты */
  protected async createMap(
    element: HTMLElement,
    center: MapCoordinates,
    zoom: MapZoom
  ): Promise<VectorMapInstance> {
    const sdk = await this.loadSdk()
    this.sdk = sdk

    const style = this.options.style ?? this.resolveStyleUrl(this.mapType, this.options.theme ?? 'light')
    const map = new sdk.Map({
      container: element,
      style,
      center: [center.longitude, center.latitude],
      zoom: resolveMapZoom(zoom),
      minZoom: this.options.minZoom,
      maxZoom: this.options.maxZoom,
      interactive: this.options.interactive ?? true
    })

    const controls = this.options.controls

    if (controls?.zoom !== false && sdk.NavigationControl) {
      map.addControl(new sdk.NavigationControl(), 'top-right')
    }

    if (controls?.fullscreen && sdk.FullscreenControl) {
      map.addControl(new sdk.FullscreenControl(), 'top-right')
    }

    if (controls?.scale && sdk.ScaleControl) {
      map.addControl(new sdk.ScaleControl(), 'bottom-left')
    }

    return map
  }

  /** Creates the Vector GL marker collection / Создаёт коллекцию меток Vector GL */
  protected createMarkers(map: VectorMapInstance): VectorMapMarkerCollection {
    return new VectorMapMarkerCollection(this.sdk as VectorMapSdk, map)
  }

  /** Adds a polygon overlay via GeoJSON source and layers / Добавляет многоугольник через GeoJSON */
  protected createPolygon(
    map: VectorMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolygonOptions
  ): MapOverlayHandle | undefined {
    const closedPoints = [...points]
    const first = points[0]
    const last = points[points.length - 1]

    if (first.latitude !== last.latitude || first.longitude !== last.longitude) {
      closedPoints.push(first)
    }

    return this.createGeoJsonPolygon(map, id, 'polygon', closedPoints, options)
  }

  /** Adds a polyline overlay via GeoJSON source and line layer / Добавляет линию через GeoJSON */
  protected createPolyline(
    map: VectorMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolylineOptions
  ): MapOverlayHandle | undefined {
    const sourceId = `dxt-polyline-source-${id}`
    const layerId = `dxt-polyline-layer-${id}`
    let isRemoved = false

    const mount = (): void => {
      if (isRemoved) {
        return
      }

      if (!map.getSource(sourceId)) {
        map.addSource(sourceId, {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'LineString',
              coordinates: points.map(point => [point.longitude, point.latitude])
            }
          }
        })
      }

      if (!map.getLayer(layerId)) {
        map.addLayer({
          id: layerId,
          type: 'line',
          source: sourceId,
          paint: {
            'line-color': options.color ?? '#2563eb',
            'line-width': options.weight ?? 3,
            'line-opacity': options.opacity ?? 0.9,
            ...(options.dashed && { 'line-dasharray': [2, 2] })
          }
        })
      }
    }

    const handleLoad = (): void => {
      map.off('load', handleLoad)
      map.off('style.load', handleLoad)
      mount()
    }

    if (map.isStyleLoaded()) {
      mount()
    } else {
      map.on('load', handleLoad)
      map.on('style.load', handleLoad)
    }

    return {
      id,
      remove: (): void => {
        isRemoved = true
        map.off('load', handleLoad)
        map.off('style.load', handleLoad)

        if (!map.isStyleLoaded()) {
          return
        }

        if (map.getLayer(layerId)) {
          map.removeLayer(layerId)
        }

        if (map.getSource(sourceId)) {
          map.removeSource(sourceId)
        }
      }
    }
  }

  /** Destroys the Vector GL map instance / Удаляет экземпляр карты Vector GL */
  protected destroyMap(map: VectorMapInstance): void {
    this.sdk = undefined
    map.remove()
  }

  /**
   * Returns the active Vector GL SDK once loaded.
   *
   * Возвращает загруженный Vector GL SDK.
   */
  protected abstract loadSdk(): Promise<VectorMapSdk>

  /** Reads visible map bounds / Читает текущие границы области */
  protected readBounds(map: VectorMapInstance): MapBounds | undefined {
    const bounds = map.getBounds()
    const northeast = bounds.getNorthEast()
    const southwest = bounds.getSouthWest()

    return {
      northeast: { latitude: northeast.lat, longitude: northeast.lng },
      southwest: { latitude: southwest.lat, longitude: southwest.lng }
    }
  }

  /**
   * Resolves the style URL corresponding to map type and theme.
   *
   * Возвращает URL стиля для заданного типа и темы карты.
   */
  protected abstract resolveStyleUrl(mapType: MapType, theme: MapTheme): string

  /** Mounts a filled and stroked GeoJSON polygon layer / Монтирует GeoJSON-слой многоугольника */
  private createGeoJsonPolygon(
    map: VectorMapInstance,
    id: string,
    kind: 'polygon' | 'circle',
    ring: readonly MapCoordinates[],
    options: MapPolygonOptions | MapCircleOptions
  ): MapOverlayHandle {
    const sourceId = `dxt-${kind}-source-${id}`
    const fillLayerId = `dxt-${kind}-fill-${id}`
    const lineLayerId = `dxt-${kind}-line-${id}`
    let isRemoved = false

    const mount = (): void => {
      if (isRemoved) {
        return
      }

      if (!map.getSource(sourceId)) {
        map.addSource(sourceId, {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'Polygon',
              coordinates: [ring.map(point => [point.longitude, point.latitude])]
            }
          }
        })
      }

      if (!map.getLayer(fillLayerId)) {
        map.addLayer({
          id: fillLayerId,
          type: 'fill',
          source: sourceId,
          paint: {
            'fill-color': options.fillColor ?? '#2563eb',
            'fill-opacity': options.fillOpacity ?? 0.2
          }
        })
      }

      if (!map.getLayer(lineLayerId)) {
        map.addLayer({
          id: lineLayerId,
          type: 'line',
          source: sourceId,
          paint: {
            'line-color': options.strokeColor ?? '#2563eb',
            'line-width': options.strokeWeight ?? 2,
            'line-opacity': options.strokeOpacity ?? 0.9
          }
        })
      }
    }

    const handleLoad = (): void => {
      map.off('load', handleLoad)
      map.off('style.load', handleLoad)
      mount()
    }

    if (map.isStyleLoaded()) {
      mount()
    } else {
      map.on('load', handleLoad)
      map.on('style.load', handleLoad)
    }

    return {
      id,
      remove: (): void => {
        isRemoved = true
        map.off('load', handleLoad)
        map.off('style.load', handleLoad)

        if (!map.isStyleLoaded()) {
          return
        }

        if (map.getLayer(lineLayerId)) {
          map.removeLayer(lineLayerId)
        }

        if (map.getLayer(fillLayerId)) {
          map.removeLayer(fillLayerId)
        }

        if (map.getSource(sourceId)) {
          map.removeSource(sourceId)
        }
      }
    }
  }
}
