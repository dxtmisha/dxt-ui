/// <reference types="google.maps" />

import { ErrorCenter, type ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlaceRulesAbstract } from './PlaceRulesAbstract'
import { GooglePlace } from './GooglePlace'
import { fetchGooglePlace } from '../functions/fetchGooglePlace'

import type { GoogleMapsLoader } from './GoogleMapsLoader'
import type { MapsCoordinates, PlaceRuleSet } from '../types/mapsTypes'

/** Language in which the rule conditions are written / Язык, на котором записаны условия правил */
const NEUTRAL_LANGUAGE = 'en'

/**
 * Place rules for Google: conditions are checked against English data,
 * polygons are checked with the geometry library.
 *
 * Правила мест для Google: условия проверяются по данным на английском,
 * многоугольники — библиотекой geometry.
 */
export class GooglePlaceRules extends PlaceRulesAbstract<google.maps.places.Place, GooglePlace> {
  /**
   * Constructor
   * @param loader Google Maps loader / загрузчик Google Maps
   * @param ruleSets rules by the country of the user / правила по странам пользователя
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoogleMapsLoader,
    ruleSets?: readonly PlaceRuleSet<GooglePlace>[],
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
    super(ruleSets)
  }

  /**
   * Checks whether a point is inside a polygon.
   *
   * Проверяет, находится ли точка в многоугольнике.
   * @param coordinates point / точка
   * @param polygon vertices of the polygon / вершины многоугольника
   */
  protected async isInPolygon(
    coordinates: MapsCoordinates,
    polygon: readonly MapsCoordinates[]
  ): Promise<boolean> {
    try {
      const { LatLng } = await this.loader.importLibrary('core')
      const { Polygon } = await this.loader.importLibrary('maps')
      const { poly } = await this.loader.importLibrary('geometry')

      return poly.containsLocation(
        new LatLng(coordinates.latitude, coordinates.longitude),
        new Polygon({
          paths: polygon.map(point => ({ lat: point.latitude, lng: point.longitude }))
        })
      )
    } catch (error) {
      this.errorCenter.on({ group: 'maps', code: 'polygon', details: error })
    }

    return false
  }

  /**
   * Requests the place in English. Returns the original place if it fails.
   *
   * Запрашивает место на английском. При неудаче возвращает исходное.
   * @param place original place / исходное место
   */
  protected async getNeutralPlace(place: GooglePlace): Promise<GooglePlace> {
    const id = place.getId()

    if (id) {
      try {
        const { Place } = await this.loader.importLibrary('places')
        const neutralPlace = await fetchGooglePlace(
          new Place({ id, requestedLanguage: NEUTRAL_LANGUAGE })
        )

        return new GooglePlace(neutralPlace, NEUTRAL_LANGUAGE)
      } catch (error) {
        this.errorCenter.on({ group: 'maps', code: 'neutralPlace', details: error })
      }
    }

    return place
  }
}
