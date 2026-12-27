import { ErrorCenter, type ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { requestBrowserCoordinates } from '../functions/requestBrowserCoordinates'
import { MapZoomLevel, type MapMarkerOptions, type MapsCoordinates, type MapViewOptions } from '../types/mapsTypes'
import type { MapMarkerAbstract } from './MapMarkerAbstract'
import type { MapMarkerCollectionAbstract } from './MapMarkerCollectionAbstract'

/**
 * Map rendered into a DOM element with a main marker at its center.
 * The class does not watch the element, pass a new one to `setElement`.
 *
 * Карта внутри DOM-элемента с основной меткой в центре.
 * Класс не следит за элементом, новый элемент передаётся в `setElement`.
 */
export abstract class MapViewAbstract<
  MapInstance,
  Marker extends MapMarkerAbstract<MapInstance, unknown>
> {
  /** Map of the provider / Карта провайдера */
  protected map?: MapInstance

  /** Markers of the map / Метки карты */
  protected markers?: MapMarkerCollectionAbstract<MapInstance, Marker>

  /** Center of the map / Центр карты */
  protected center?: MapsCoordinates

  /** Zoom level / Масштаб */
  protected zoom: MapZoomLevel

  /** Identifier of the main marker / Идентификатор основной метки */
  private mainMarkerId?: number

  /** Current rendering promise / Текущий промис отрисовки */
  private promise?: Promise<void>

  /** Removes the click listener / Снимает обработчик клика */
  private unbindClick?: () => void

  /** Number of the current map, changes on every destroy / Номер текущей карты, меняется при каждом удалении */
  private revision = 0

  /**
   * Constructor
   * @param element container of the map / контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected element?: HTMLElement,
    protected readonly options: MapViewOptions = {},
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
    this.center = options.center
    this.zoom = options.zoom ?? MapZoomLevel.city
  }

  /**
   * Checks whether the map is created.
   *
   * Проверяет, создана ли карта.
   */
  isReady(): boolean {
    return this.map !== undefined
  }

  /**
   * Center of the map.
   *
   * Центр карты.
   * @returns center of the map / центр карты
   */
  getCenter(): MapsCoordinates | undefined {
    return this.center
  }

  /**
   * Container of the map.
   *
   * Контейнер карты.
   * @returns container of the map / контейнер карты
   */
  getElement(): HTMLElement | undefined {
    return this.element
  }

  /**
   * Zoom level.
   *
   * Масштаб.
   * @returns zoom level / масштаб
   */
  getZoom(): MapZoomLevel {
    return this.zoom
  }

  /**
   * Moves the map and the main marker.
   *
   * Перемещает карту и основную метку.
   * @param center new center / новый центр
   */
  setCenter(center: MapsCoordinates): this {
    this.center = center

    if (this.map !== undefined) {
      this.updateCenter(this.map, center)
    }

    this.moveMainMarker(center)

    return this
  }

  /**
   * Moves the map into another container and renders it again.
   *
   * Переносит карту в другой контейнер и отрисовывает заново.
   * @param element new container / новый контейнер
   */
  async setElement(element?: HTMLElement): Promise<void> {
    if (element !== this.element) {
      this.destroy()
      this.element = element
      await this.render()
    }
  }

  /**
   * Changes the zoom level.
   *
   * Изменяет масштаб.
   * @param zoom new level / новый уровень
   */
  setZoom(zoom: MapZoomLevel): this {
    this.zoom = zoom

    if (this.map !== undefined) {
      this.updateZoom(this.map, zoom)
    }

    return this
  }

  /**
   * Adds a marker to the map.
   *
   * Добавляет метку на карту.
   * @param position marker position / позиция метки
   * @param options marker options / параметры метки
   * @returns identifier, if the map is ready / идентификатор, если карта готова
   */
  async addMarker(position: MapsCoordinates, options?: MapMarkerOptions): Promise<number | undefined> {
    return this.markers?.add(position, options)
  }

  /**
   * Removes a marker.
   *
   * Удаляет метку.
   * @param id marker identifier / идентификатор метки
   */
  removeMarker(id: number): this {
    this.markers?.remove(id)
    return this
  }

  /**
   * Removes the map with its markers and listeners.
   *
   * Удаляет карту вместе с метками и обработчиками.
   */
  destroy(): this {
    this.revision++
    this.promise = undefined
    this.unbindClick?.()
    this.unbindClick = undefined
    this.markers?.reset()
    this.markers = undefined
    this.mainMarkerId = undefined

    if (this.map !== undefined) {
      this.map = undefined
      this.element?.replaceChildren()
    }

    return this
  }

  /**
   * Creates the map in the container. Does nothing without a container or if the map exists.
   * A failure is reported to ErrorCenter, check the result with `isReady`.
   *
   * Создаёт карту в контейнере. Без контейнера или при готовой карте ничего не делает.
   * Ошибка передаётся в ErrorCenter, результат проверяется через `isReady`.
   */
  async render(): Promise<void> {
    if (!this.element || this.map !== undefined) {
      return
    }

    if (!this.promise) {
      const promise = this.makeMap(this.element, this.revision)
        .catch((error: unknown) => {
          this.errorCenter.on({ group: 'maps', code: 'render', details: error })
        })
        .finally(() => {
          if (this.promise === promise) {
            this.promise = undefined
          }
        })
      this.promise = promise
    }

    return this.promise
  }

  /**
   * Returns the center used if none is set: the location of the user, otherwise the zero point.
   * The browser asks the user for permission, pass `center` in the options to avoid it.
   *
   * Возвращает центр, если он не задан: местоположение пользователя, иначе нулевую точку.
   * Браузер спрашивает разрешение у пользователя, чтобы этого избежать, передайте `center` в параметрах.
   * @returns default center / центр по умолчанию
   */
  protected async getDefaultCenter(): Promise<MapsCoordinates> {
    return await requestBrowserCoordinates(this.errorCenter) ?? { latitude: 0, longitude: 0 }
  }

  /**
   * Moves the map of the provider.
   *
   * Перемещает карту провайдера.
   * @param map map of the provider / карта провайдера
   * @param center center / центр
   */
  protected abstract updateCenter(map: MapInstance, center: MapsCoordinates): void

  /**
   * Changes the zoom of the provider map.
   *
   * Изменяет масштаб карты провайдера.
   * @param map map of the provider / карта провайдера
   * @param zoom zoom level / уровень масштаба
   */
  protected abstract updateZoom(map: MapInstance, zoom: MapZoomLevel): void

  /**
   * Subscribes to clicks on the map.
   *
   * Подписывается на клики по карте.
   * @param map map of the provider / карта провайдера
   * @param listener receives the clicked point / получает точку клика
   * @returns function that unsubscribes / функция отписки
   */
  protected abstract bindClick(
    map: MapInstance,
    listener: (coordinates: MapsCoordinates) => void
  ): () => void

  /**
   * Creates the map of the provider.
   *
   * Создаёт карту провайдера.
   * @param element container / контейнер
   * @param center center / центр
   * @param zoom zoom level / уровень масштаба
   * @returns map of the provider / карта провайдера
   */
  protected abstract createMap(
    element: HTMLElement,
    center: MapsCoordinates,
    zoom: MapZoomLevel
  ): Promise<MapInstance>

  /**
   * Creates the marker collection of the provider.
   *
   * Создаёт набор меток провайдера.
   * @param map map of the provider / карта провайдера
   * @returns marker collection / набор меток
   */
  protected abstract createMarkers(map: MapInstance): MapMarkerCollectionAbstract<MapInstance, Marker>

  /**
   * Creates the map, the main marker and the click listener.
   * The result is dropped if the map was destroyed meanwhile.
   *
   * Создаёт карту, основную метку и обработчик клика.
   * Результат отбрасывается, если за это время карту удалили.
   * @param element container / контейнер
   * @param revision number of the map at the start / номер карты на момент запуска
   */
  private async makeMap(element: HTMLElement, revision: number): Promise<void> {
    const center = this.center ?? await this.getDefaultCenter()

    if (revision !== this.revision) {
      return
    }

    this.center ??= center
    const map = await this.createMap(element, this.center, this.zoom)

    if (revision !== this.revision) {
      return
    }

    this.map = map
    this.markers = this.createMarkers(map)

    if (this.options.moveMarkerOnClick ?? true) {
      this.unbindClick = this.bindClick(map, coordinates => this.moveMainMarker(coordinates))
    }

    const markerCenter = this.center
    const id = await this.markers?.add(markerCenter)

    if (revision === this.revision) {
      this.mainMarkerId = id

      // The center could change while the marker was being created
      if (this.center !== markerCenter) {
        this.moveMainMarker(this.center)
      }
    }
  }

  /**
   * Moves the main marker.
   *
   * Перемещает основную метку.
   * @param position new position / новая позиция
   */
  private moveMainMarker(position: MapsCoordinates): void {
    if (this.mainMarkerId !== undefined) {
      this.markers?.get(this.mainMarkerId)?.setPosition(position)
    }
  }
}
