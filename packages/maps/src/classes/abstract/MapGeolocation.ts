import {
  ErrorCenter,
  isDomRuntime,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { requestBrowserCoordinates } from '../../functions/requestBrowserCoordinates'
import type { PlaceAbstract } from './PlaceAbstract'
import type { MapCoordinates, MapGeolocationOptions, PlaceReverseGeocodeOptions } from '../../types/mapsTypes'

/** Minimal places service contract required by `MapGeolocation` / Минимальный контракт сервиса мест для `MapGeolocation` */
export interface MapGeolocationPlacesService<Place> {
  /** Finds the place located at the provided coordinates / Возвращает место по координатам */
  reverseGeocode: (
    coordinates: MapCoordinates,
    options?: PlaceReverseGeocodeOptions
  ) => Promise<Place>
}

/**
 * Provider-independent browser geolocation helper with caching, in-flight deduplication and position watching.
 * Works with any `PlacesServiceAbstract` implementation.
 *
 * Независимый от провайдера класс геолокации браузера с кешированием, дедупликацией запросов и отслеживанием позиции.
 * Работает с любой реализацией `PlacesServiceAbstract`.
 */
export class MapGeolocation<RawPlace, Place extends PlaceAbstract<RawPlace>> {
  /** Cached coordinates / Координаты в кеше */
  private coordinates?: MapCoordinates

  /** Cached resolved place / Найденное место в кеше */
  private place?: Place

  /** In-flight coordinates lookup / Текущий запрос координат */
  private coordinatesPromise?: Promise<MapCoordinates | undefined>

  /** In-flight place lookup / Текущий запрос места */
  private placePromise?: Promise<Place | undefined>

  /** Active browser watch ID / Идентификатор активной подписки watchPosition */
  private watchId?: number

  /** Revision counter preventing stale async lookups from repopulating cache after reset / Счётчик ревизий */
  private revision = 0

  /**
   * Constructor
   * @param placesService optional places service for reverse geocoding / необязательный сервис мест для обратного геокодирования
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly placesService?: MapGeolocationPlacesService<Place>,
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
  }

  /**
   * Checks whether browser geolocation API is available in the current runtime.
   *
   * Проверяет доступность Geolocation API в текущем окружении.
   */
  isSupported(): boolean {
    return isDomRuntime() && Boolean(navigator.geolocation)
  }

  /**
   * Returns the current user coordinates. Concurrent calls share one browser request.
   *
   * Возвращает текущие координаты пользователя. Параллельные вызовы используют один запрос.
   * @param options geolocation options / параметры геолокации
   */
  async getCoordinates(options: MapGeolocationOptions = {}): Promise<MapCoordinates | undefined> {
    if (!options.force && this.coordinates !== undefined) {
      return this.coordinates
    }

    if (!this.coordinatesPromise || options.force) {
      const currentRevision = this.revision
      const positionOptions: PositionOptions = {
        enableHighAccuracy: options.enableHighAccuracy,
        timeout: options.timeout,
        maximumAge: options.maximumAge
      }
      const promise = requestBrowserCoordinates(this.errorCenter, positionOptions)
        .then((result) => {
          if (result !== undefined && currentRevision === this.revision) {
            this.coordinates = result
          }

          return result
        })
        .finally(() => {
          if (this.coordinatesPromise === promise) {
            this.coordinatesPromise = undefined
          }
        })

      this.coordinatesPromise = promise
    }

    return this.coordinatesPromise
  }

  /**
   * Returns the resolved place at the user's current position.
   * Requires a `PlacesServiceAbstract` instance passed to the constructor.
   *
   * Возвращает место по текущей позиции пользователя.
   * Требует переданного в конструктор экземпляра `PlacesServiceAbstract`.
   * @param options geolocation options / параметры геолокации
   */
  async getPlace(options: MapGeolocationOptions = {}): Promise<Place | undefined> {
    if (!this.placesService) {
      return undefined
    }

    if (!options.force && this.place !== undefined) {
      return this.place
    }

    if (!this.placePromise || options.force) {
      const currentRevision = this.revision
      const promise = this.loadPlace(options, currentRevision)
        .finally(() => {
          if (this.placePromise === promise) {
            this.placePromise = undefined
          }
        })

      this.placePromise = promise
    }

    return this.placePromise
  }

  /**
   * Clears cached coordinates, place data, and stops any active watch subscription.
   *
   * Очищает кешированные координаты, данные места и останавливает отслеживание.
   */
  reset(): this {
    this.revision++
    this.clearWatch()
    this.coordinates = undefined
    this.place = undefined
    this.coordinatesPromise = undefined
    this.placePromise = undefined
    return this
  }

  /**
   * Stops an active `watchPosition` subscription.
   *
   * Останавливает активное отслеживание `watchPosition`.
   */
  clearWatch(): this {
    if (this.watchId !== undefined && this.isSupported()) {
      navigator.geolocation.clearWatch(this.watchId)
    }

    this.watchId = undefined
    return this
  }

  /**
   * Subscribes to live user position updates via `navigator.geolocation.watchPosition`.
   * Invalidates cached `place` whenever coordinates change.
   *
   * Подписывается на обновления позиции пользователя через `navigator.geolocation.watchPosition`.
   * Инвалидирует кешированное место при смене координат.
   * @param listener receives updated coordinates / получает обновлённые координаты
   * @param options geolocation options / параметры геолокации
   * @returns unsubscribe function / функция отписки
   */
  watchPosition(
    listener: (coordinates: MapCoordinates) => void,
    options: MapGeolocationOptions = {}
  ): () => void {
    this.clearWatch()

    if (!this.isSupported()) {
      return () => {}
    }

    try {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const nextCoordinates: MapCoordinates = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          }
          this.coordinates = nextCoordinates
          this.place = undefined
          listener(nextCoordinates)
        },
        (error) => {
          this.errorCenter.on({ group: 'maps', code: 'geolocation', details: error })
        },
        {
          enableHighAccuracy: options.enableHighAccuracy,
          timeout: options.timeout,
          maximumAge: options.maximumAge
        }
      )

      this.watchId = watchId

      return () => {
        if (this.watchId === watchId) {
          this.clearWatch()
        }
      }
    } catch (error) {
      this.errorCenter.on({ group: 'maps', code: 'geolocation', details: error })
      return () => {}
    }
  }

  /** Resolves coordinates and reverse-geocodes them into a place / Получает координаты и выполняет обратное геокодирование */
  private async loadPlace(options: MapGeolocationOptions, revision: number): Promise<Place | undefined> {
    if (!this.placesService) {
      return undefined
    }

    const coordinates = await this.getCoordinates(options)

    if (!coordinates) {
      return undefined
    }

    const place = await this.placesService.reverseGeocode(coordinates)

    if (place.hasData()) {
      if (revision === this.revision) {
        this.place = place
      }

      return place
    }

    return undefined
  }
}
