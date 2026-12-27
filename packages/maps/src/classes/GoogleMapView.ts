/// <reference types="google.maps" />

import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapViewAbstract } from './MapViewAbstract'
import { GoogleMapMarkerCollection } from './GoogleMapMarkerCollection'

import type { GoogleMapMarker } from './GoogleMapMarker'
import type { GoogleMapsLoader } from './GoogleMapsLoader'
import { MapZoomLevel, type MapsCoordinates } from '../types/mapsTypes'
import type { GoogleMapViewOptions } from '../types/googleMapsTypes'

/** Google zoom by the level of detail / Масштаб Google по уровню детализации */
const GOOGLE_ZOOM: Record<MapZoomLevel, number> = {
  [MapZoomLevel.world]: 0,
  [MapZoomLevel.continent]: 2,
  [MapZoomLevel.country]: 4,
  [MapZoomLevel.region]: 8,
  [MapZoomLevel.city]: 10,
  [MapZoomLevel.street]: 12,
  [MapZoomLevel.building]: 16
}

/**
 * Google map in a DOM element. The element needs a height, otherwise the map is invisible.
 *
 * Карта Google внутри DOM-элемента. Элементу нужна высота, иначе карту не будет видно.
 */
export class GoogleMapView extends MapViewAbstract<google.maps.Map, GoogleMapMarker> {
  /** Map ID of Google Cloud Console / Map ID из Google Cloud Console */
  private readonly mapId: string

  /**
   * Constructor
   * @param loader Google Maps loader / загрузчик Google Maps
   * @param element container of the map / контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoogleMapsLoader,
    element: HTMLElement | undefined,
    options: GoogleMapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
    this.mapId = options.mapId
  }

  /**
   * Moves the Google map.
   *
   * Перемещает карту Google.
   * @param map map of Google / карта Google
   * @param center new center / новый центр
   */
  protected updateCenter(map: google.maps.Map, center: MapsCoordinates): void {
    map.setCenter({ lat: center.latitude, lng: center.longitude })
  }

  /**
   * Changes the zoom of the Google map.
   *
   * Изменяет масштаб карты Google.
   * @param map map of Google / карта Google
   * @param zoom new level / новый уровень
   */
  protected updateZoom(map: google.maps.Map, zoom: MapZoomLevel): void {
    map.setZoom(GOOGLE_ZOOM[zoom])
  }

  /**
   * Subscribes to clicks on the map.
   *
   * Подписывается на клики по карте.
   * @param map map of Google / карта Google
   * @param listener receives the clicked point / получает точку клика
   * @returns function that unsubscribes / функция отписки
   */
  protected bindClick(
    map: google.maps.Map,
    listener: (coordinates: MapsCoordinates) => void
  ): () => void {
    const subscription = map.addListener('click', (event: google.maps.MapMouseEvent) => {
      if (event.latLng) {
        listener({ latitude: event.latLng.lat(), longitude: event.latLng.lng() })
      }
    })

    return () => subscription.remove()
  }

  /**
   * Creates the Google map.
   *
   * Создаёт карту Google.
   * @param element container / контейнер
   * @param center center / центр
   * @param zoom zoom level / уровень масштаба
   * @returns map of Google / карта Google
   */
  protected async createMap(
    element: HTMLElement,
    center: MapsCoordinates,
    zoom: MapZoomLevel
  ): Promise<google.maps.Map> {
    const { Map: GoogleMap } = await this.loader.importLibrary('maps')

    return new GoogleMap(element, {
      center: { lat: center.latitude, lng: center.longitude },
      zoom: GOOGLE_ZOOM[zoom],
      mapId: this.mapId
    })
  }

  /**
   * Creates the marker collection of Google.
   *
   * Создаёт набор меток Google.
   * @param map map of Google / карта Google
   * @returns marker collection / набор меток
   */
  protected createMarkers(map: google.maps.Map): GoogleMapMarkerCollection {
    return new GoogleMapMarkerCollection(this.loader, map, this.errorCenter)
  }
}
