import {
  ErrorCenter,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { requestBrowserCoordinates } from '../functions/requestBrowserCoordinates'
import type { PlaceAbstract } from './PlaceAbstract'
import type { MapsCoordinates } from '../types/mapsTypes'

/**
 * Current location of the user from the browser and the place located there.
 * Successful results are cached, failures are requested again.
 *
 * Текущее местоположение пользователя из браузера и место по нему.
 * Успешные результаты кешируются, неудачные запрашиваются повторно.
 */
export abstract class CurrentLocationAbstract<T, Place extends PlaceAbstract<T>> {
  /** Cached coordinates / Координаты в кеше */
  private coordinates?: MapsCoordinates

  /** Cached place / Место в кеше */
  private place?: Place

  /**
   * Constructor
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
  }

  /**
   * Returns the coordinates of the user.
   *
   * Возвращает координаты пользователя.
   * @returns coordinates, if the browser provides them / координаты, если браузер их отдаёт
   */
  async getCoordinates(): Promise<MapsCoordinates | undefined> {
    this.coordinates ??= await requestBrowserCoordinates(this.errorCenter)
    return this.coordinates
  }

  /**
   * Returns the place where the user is.
   *
   * Возвращает место, где находится пользователь.
   * @returns place, if it is found / место, если найдено
   */
  async getPlace(): Promise<Place | undefined> {
    if (!this.place) {
      const coordinates = await this.getCoordinates()

      if (coordinates) {
        const place = await this.fetchPlace(coordinates)

        if (place.is()) {
          this.place = place
        }
      }
    }

    return this.place
  }

  /**
   * Clears the cache.
   *
   * Очищает кеш.
   */
  reset(): this {
    this.coordinates = undefined
    this.place = undefined

    return this
  }

  /**
   * Requests the place at the coordinates from the provider.
   *
   * Запрашивает у провайдера место по координатам.
   * @param coordinates point / точка
   * @returns found place / найденное место
   */
  protected abstract fetchPlace(coordinates: MapsCoordinates): Promise<Place>
}
