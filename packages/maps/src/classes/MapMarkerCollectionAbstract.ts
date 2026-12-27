import type { MapMarkerAbstract } from './MapMarkerAbstract'
import type { MapMarkerOptions, MapsCoordinates } from '../types/mapsTypes'

/**
 * All markers of one map, addressed by stable identifiers.
 *
 * Все метки одной карты, доступные по постоянным идентификаторам.
 */
export abstract class MapMarkerCollectionAbstract<
  MapInstance,
  Item extends MapMarkerAbstract<MapInstance, unknown>
> {
  /** Markers by identifier / Метки по идентификаторам */
  private readonly markers = new Map<number, Item>()

  /** Identifier of the next marker / Идентификатор следующей метки */
  private nextId = 0

  /**
   * Constructor
   * @param map map of the provider / карта провайдера
   */
  constructor(
    protected readonly map: MapInstance
  ) {
  }

  /**
   * Returns a marker.
   *
   * Возвращает метку.
   * @param id marker identifier / идентификатор метки
   */
  get(id: number): Item | undefined {
    return this.markers.get(id)
  }

  /**
   * Adds a marker to the map.
   *
   * Добавляет метку на карту.
   * @param position marker position / позиция метки
   * @param options marker options / параметры метки
   * @returns identifier, if the marker was created / идентификатор, если метка создана
   */
  async add(position: MapsCoordinates, options?: MapMarkerOptions): Promise<number | undefined> {
    const item = this.createItem(this.map, position, options)

    if (await item.create() === undefined) {
      return undefined
    }

    const id = this.nextId++
    this.markers.set(id, item)

    return id
  }

  /**
   * Removes a marker.
   *
   * Удаляет метку.
   * @param id marker identifier / идентификатор метки
   */
  remove(id: number): this {
    this.markers.get(id)?.remove()
    this.markers.delete(id)

    return this
  }

  /**
   * Removes all markers.
   *
   * Удаляет все метки.
   */
  reset(): this {
    this.markers.forEach(item => item.remove())
    this.markers.clear()

    return this
  }

  /**
   * Creates a marker of the provider class.
   *
   * Создаёт метку класса провайдера.
   * @param map map of the provider / карта провайдера
   * @param position marker position / позиция метки
   * @param options marker options / параметры метки
   */
  protected abstract createItem(
    map: MapInstance,
    position: MapsCoordinates,
    options?: MapMarkerOptions
  ): Item
}
