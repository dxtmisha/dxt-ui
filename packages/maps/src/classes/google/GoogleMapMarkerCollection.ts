/// <reference types="google.maps" />

import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapMarkerCollectionAbstract } from '../abstract/MapMarkerCollectionAbstract'
import { GoogleMapMarker } from './GoogleMapMarker'
import type { GoogleMapLoader } from './GoogleMapLoader'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'

/**
 * Collection of all markers attached to a Google map.
 *
 * Коллекция всех меток одной карты Google.
 */
export class GoogleMapMarkerCollection extends MapMarkerCollectionAbstract<google.maps.Map, GoogleMapMarker> {
  /**
   * Constructor
   * @param loader Google Maps loader / загрузчик Google Maps
   * @param map Google map instance / экземпляр карты Google
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoogleMapLoader,
    map: google.maps.Map,
    protected readonly errorCenter?: ErrorCenterInstance
  ) {
    super(map)
  }

  /** Creates a Google marker instance / Создаёт метку Google */
  protected createItem(
    id: string,
    map: google.maps.Map,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): GoogleMapMarker {
    return new GoogleMapMarker(this.loader, id, map, position, options, this.errorCenter)
  }
}
