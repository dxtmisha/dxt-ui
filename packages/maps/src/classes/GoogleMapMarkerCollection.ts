/// <reference types="google.maps" />

import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapMarkerCollectionAbstract } from './MapMarkerCollectionAbstract'
import { GoogleMapMarker } from './GoogleMapMarker'

import type { GoogleMapsLoader } from './GoogleMapsLoader'
import type { MapMarkerOptions, MapsCoordinates } from '../types/mapsTypes'

/**
 * All markers of one Google map.
 *
 * Все метки одной карты Google.
 */
export class GoogleMapMarkerCollection extends MapMarkerCollectionAbstract<google.maps.Map, GoogleMapMarker> {
  /**
   * Constructor
   * @param loader Google Maps loader / загрузчик Google Maps
   * @param map map of Google / карта Google
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoogleMapsLoader,
    map: google.maps.Map,
    protected readonly errorCenter?: ErrorCenterInstance
  ) {
    super(map)
  }

  /**
   * Creates a Google marker.
   *
   * Создаёт метку Google.
   * @param map map of Google / карта Google
   * @param position marker position / позиция метки
   * @param options marker options / параметры метки
   * @returns marker / метка
   */
  protected createItem(
    map: google.maps.Map,
    position: MapsCoordinates,
    options?: MapMarkerOptions
  ): GoogleMapMarker {
    return new GoogleMapMarker(this.loader, map, position, options, this.errorCenter)
  }
}
