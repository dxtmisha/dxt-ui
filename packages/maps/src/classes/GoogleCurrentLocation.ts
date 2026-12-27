/// <reference types="google.maps" />

import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { CurrentLocationAbstract } from './CurrentLocationAbstract'

import type { GooglePlace } from './GooglePlace'
import type { GooglePlacesService } from './GooglePlacesService'
import type { MapsCoordinates } from '../types/mapsTypes'

/**
 * Current location of the user and the Google place located there.
 * The place is found by reverse geocoding of the service, with its rules applied.
 *
 * Текущее местоположение пользователя и место Google по нему.
 * Место находится обратным геокодированием сервиса, с применением его правил.
 */
export class GoogleCurrentLocation extends CurrentLocationAbstract<google.maps.places.Place, GooglePlace> {
  /**
   * Constructor
   * @param service Google places service / сервис мест Google
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly service: GooglePlacesService,
    errorCenter?: ErrorCenterInstance
  ) {
    super(errorCenter)
  }

  /**
   * Requests the place at the coordinates from Google.
   *
   * Запрашивает у Google место по координатам.
   * @param coordinates point / точка
   * @returns found place / найденное место
   */
  protected fetchPlace(coordinates: MapsCoordinates): Promise<GooglePlace> {
    return this.service.reverseGeocode(coordinates)
  }
}
