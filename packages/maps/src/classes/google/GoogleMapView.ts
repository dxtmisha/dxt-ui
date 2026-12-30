/// <reference types="google.maps" />

import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapViewAbstract } from '../abstract/MapViewAbstract'
import { GoogleMapMarkerCollection } from './GoogleMapMarkerCollection'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import { resolveMapZoom } from '../../functions/resolveMapZoom'
import type { GoogleMapMarker } from './GoogleMapMarker'
import type { GoogleMapLoader } from './GoogleMapLoader'
import type { GoogleMapViewOptions } from '../../types/googleMapsTypes'
import {
  MapZoomLevel,
  type MapBounds,
  type MapCircleOptions,
  type MapCoordinates,
  type MapOverlayHandle,
  type MapPadding,
  type MapPolygonOptions,
  type MapPolylineOptions,
  type MapType,
  type MapViewportState,
  type MapZoom
} from '../../types/mapsTypes'

/** Google zoom presets by semantic level / Масштаб Google по уровню детализации */
const GOOGLE_ZOOM_SCALE: Record<MapZoomLevel, number> = {
  [MapZoomLevel.world]: 1,
  [MapZoomLevel.continent]: 3,
  [MapZoomLevel.country]: 5,
  [MapZoomLevel.region]: 8,
  [MapZoomLevel.city]: 11,
  [MapZoomLevel.district]: 13,
  [MapZoomLevel.street]: 15,
  [MapZoomLevel.building]: 18
}

/**
 * Google Maps view rendered into a DOM element. The container element requires a non-zero height.
 *
 * Карта Google внутри DOM-элемента. Контейнеру нужна ненулевая высота.
 */
export class GoogleMapView extends MapViewAbstract<google.maps.Map, GoogleMapMarker> {
  /** Map ID from Google Cloud Console / Map ID из Google Cloud Console */
  private readonly mapId: string

  /** Cached maps library constructors / Кеш конструкторов библиотеки maps */
  private mapsLibrary?: google.maps.MapsLibrary

  /**
   * Constructor
   * @param loader Google Maps loader / загрузчик Google Maps
   * @param element container DOM element / DOM-контейнер карты
   * @param options Google map view options / параметры карты Google
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoogleMapLoader,
    element: HTMLElement | undefined,
    options: GoogleMapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
    this.mapId = options.mapId
  }

  /** Returns Google zoom preset mapping / Возвращает таблицу масштабов Google */
  protected getZoomScale(): Record<MapZoomLevel, number> {
    return GOOGLE_ZOOM_SCALE
  }

  /** Moves the Google map center / Перемещает центр карты Google */
  protected updateCenter(map: google.maps.Map, center: MapCoordinates): void {
    map.setCenter({ lat: center.latitude, lng: center.longitude })
  }

  /** Changes the Google map type / Изменяет тип карты Google */
  protected updateMapType(map: google.maps.Map, mapType: MapType): void {
    map.setMapTypeId(mapType)
  }

  /** Changes the Google map zoom / Изменяет масштаб карты Google */
  protected updateZoom(map: google.maps.Map, zoom: MapZoom): void {
    map.setZoom(resolveMapZoom(zoom, GOOGLE_ZOOM_SCALE))
  }

  /** Fits viewport to bounds / Подстраивает область просмотра под границы */
  protected applyFitBounds(
    map: google.maps.Map,
    bounds: MapBounds,
    padding: Required<MapPadding>
  ): void {
    map.fitBounds(
      {
        north: bounds.northeast.latitude,
        east: bounds.northeast.longitude,
        south: bounds.southwest.latitude,
        west: bounds.southwest.longitude
      },
      padding
    )
  }

  /** Smoothly pans to center and optionally updates zoom / Плавно смещает камеру к центру с изменением масштаба */
  protected applyFlyTo(map: google.maps.Map, center: MapCoordinates, zoom?: MapZoom): void {
    map.panTo({ lat: center.latitude, lng: center.longitude })

    if (zoom !== undefined) {
      map.setZoom(resolveMapZoom(zoom, GOOGLE_ZOOM_SCALE))
    }
  }

  /** Smoothly pans to center / Плавно смещает карту к центру */
  protected applyPanTo(map: google.maps.Map, center: MapCoordinates): void {
    map.panTo({ lat: center.latitude, lng: center.longitude })
  }

  /** Subscribes to clicks on the map / Подписывается на клики по карте */
  protected bindClick(
    map: google.maps.Map,
    listener: (coordinates: MapCoordinates) => void
  ): () => void {
    const subscription = map.addListener('click', (event: google.maps.MapMouseEvent) => {
      if (event.latLng) {
        listener({ latitude: event.latLng.lat(), longitude: event.latLng.lng() })
      }
    })

    return () => subscription.remove()
  }

  /** Subscribes to idle events after viewport movement / Подписывается на событие завершения перемещения */
  protected bindMoveEnd(
    map: google.maps.Map,
    listener: (state: MapViewportState) => void
  ): () => void {
    const subscription = map.addListener('idle', () => {
      const center = map.getCenter()
      const zoom = map.getZoom()

      if (center && zoom !== undefined) {
        listener({
          center: { latitude: center.lat(), longitude: center.lng() },
          zoom,
          bounds: this.readBounds(map)
        })
      }
    })

    return () => subscription.remove()
  }

  /** Subscribes to zoom_changed events / Подписывается на изменение масштаба */
  protected bindZoomChange(
    map: google.maps.Map,
    listener: (zoom: number) => void
  ): () => void {
    const subscription = map.addListener('zoom_changed', () => {
      const zoom = map.getZoom()

      if (zoom !== undefined) {
        listener(zoom)
      }
    })

    return () => subscription.remove()
  }

  /** Draws a native Google Maps circle overlay / Рисует круг Google Maps */
  protected createCircle(
    map: google.maps.Map,
    id: string,
    center: MapCoordinates,
    radiusMeters: number,
    options: MapCircleOptions
  ): MapOverlayHandle | undefined {
    if (!this.mapsLibrary) {
      return undefined
    }

    const circle = new this.mapsLibrary.Circle({
      map,
      center: { lat: center.latitude, lng: center.longitude },
      radius: radiusMeters,
      strokeColor: options.strokeColor ?? '#2563eb',
      strokeWeight: options.strokeWeight ?? 2,
      strokeOpacity: options.strokeOpacity ?? 0.9,
      fillColor: options.fillColor ?? '#2563eb',
      fillOpacity: options.fillOpacity ?? 0.2
    })

    return {
      id,
      remove: (): void => circle.setMap(null)
    }
  }

  /** Creates the native Google Map instance / Создаёт экземпляр Google Map */
  protected async createMap(
    element: HTMLElement,
    center: MapCoordinates,
    zoom: MapZoom
  ): Promise<google.maps.Map> {
    const mapsLibrary = await this.loader.importLibrary('maps')
    this.mapsLibrary = mapsLibrary
    const controls = this.options.controls
    const interactive = this.options.interactive ?? true

    return new mapsLibrary.Map(element, {
      center: { lat: center.latitude, lng: center.longitude },
      zoom: resolveMapZoom(zoom, GOOGLE_ZOOM_SCALE),
      minZoom: this.options.minZoom,
      maxZoom: this.options.maxZoom,
      mapTypeId: this.mapType,
      mapId: this.mapId,
      ...(this.options.theme && {
        colorScheme: this.options.theme === 'dark' ? 'DARK' : 'LIGHT'
      }),
      gestureHandling: interactive ? 'auto' : 'none',
      ...(!interactive && { keyboardShortcuts: false }),
      zoomControl: controls?.zoom ?? true,
      fullscreenControl: controls?.fullscreen ?? false,
      scaleControl: controls?.scale ?? false,
      mapTypeControl: controls?.mapType ?? false
    })
  }

  /** Creates the Google marker collection / Создаёт коллекцию меток Google */
  protected createMarkers(map: google.maps.Map): GoogleMapMarkerCollection {
    return new GoogleMapMarkerCollection(this.loader, map, this.errorCenter)
  }

  /** Draws a native Google Maps polygon overlay / Рисует многоугольник Google Maps */
  protected createPolygon(
    map: google.maps.Map,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolygonOptions
  ): MapOverlayHandle | undefined {
    if (!this.mapsLibrary) {
      return undefined
    }

    const polygon = new this.mapsLibrary.Polygon({
      map,
      paths: points.map(point => ({ lat: point.latitude, lng: point.longitude })),
      strokeColor: options.strokeColor ?? '#2563eb',
      strokeWeight: options.strokeWeight ?? 2,
      strokeOpacity: options.strokeOpacity ?? 0.9,
      fillColor: options.fillColor ?? '#2563eb',
      fillOpacity: options.fillOpacity ?? 0.2
    })

    return {
      id,
      remove: (): void => polygon.setMap(null)
    }
  }

  /** Draws a native Google Maps polyline overlay / Рисует линию Google Maps */
  protected createPolyline(
    map: google.maps.Map,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolylineOptions
  ): MapOverlayHandle | undefined {
    if (!this.mapsLibrary) {
      return undefined
    }

    const strokeColor = options.color ?? '#2563eb'
    const strokeWeight = options.weight ?? 3
    const strokeOpacity = options.opacity ?? 0.9
    const safeWeight = Number.isFinite(strokeWeight) && strokeWeight > 0 ? strokeWeight : 3
    const dashScale = Math.min(6, Math.max(2, safeWeight))
    const dashRepeat = `${Math.max(12, Math.round(safeWeight * 5))}px`

    const polyline = new this.mapsLibrary.Polyline({
      map,
      path: points.map(point => ({ lat: point.latitude, lng: point.longitude })),
      strokeColor,
      strokeWeight,
      strokeOpacity: options.dashed ? 0 : strokeOpacity,
      ...(options.dashed && {
        icons: [
          {
            icon: {
              path: 'M 0,-1 0,1',
              strokeColor,
              strokeOpacity,
              strokeWeight,
              scale: dashScale
            },
            offset: '0',
            repeat: dashRepeat
          }
        ]
      })
    })

    return {
      id,
      remove: (): void => polyline.setMap(null)
    }
  }

  /** Releases cached Google Maps library reference / Освобождает кешированную ссылку на библиотеку Google Maps */
  protected destroyMap(_map: google.maps.Map): void {
    this.mapsLibrary = undefined
  }

  /** Reads visible Google map bounds / Читает видимые границы карты Google */
  protected readBounds(map: google.maps.Map): MapBounds | undefined {
    const bounds = map.getBounds()

    if (!bounds) {
      return undefined
    }

    const viewportNorthEast = bounds.getNorthEast()
    const viewportSouthWest = bounds.getSouthWest()
    const northeast: MapCoordinates = {
      latitude: viewportNorthEast.lat(),
      longitude: viewportNorthEast.lng()
    }
    const southwest: MapCoordinates = {
      latitude: viewportSouthWest.lat(),
      longitude: viewportSouthWest.lng()
    }

    return isValidCoordinates(northeast) && isValidCoordinates(southwest)
      ? { northeast, southwest }
      : undefined
  }
}
