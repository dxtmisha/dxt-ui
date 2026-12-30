import type { MapMarkerAbstract } from './MapMarkerAbstract'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'

/**
 * Collection of all markers attached to a single map, keyed by stable string identifiers.
 *
 * Набор всех меток одной карты с доступом по постоянным строковым идентификаторам.
 */
export abstract class MapMarkerCollectionAbstract<
  MapInstance,
  Item extends MapMarkerAbstract<MapInstance, unknown>
> {
  /** Markers indexed by identifier / Метки по идентификаторам */
  private readonly markers = new Map<string, Item>()

  /** Auto-increment sequence for generated IDs / Счётчик для автогенерации идентификаторов */
  private nextSequence = 1

  /**
   * Constructor
   * @param map provider map instance / экземпляр карты провайдера
   */
  constructor(
    protected readonly map: MapInstance
  ) {
  }

  /**
   * Checks whether a marker with the given identifier exists.
   *
   * Проверяет наличие метки с указанным идентификатором.
   * @param id marker identifier / идентификатор метки
   */
  has(id: string): boolean {
    return this.markers.has(id)
  }

  /**
   * Returns a marker by identifier.
   *
   * Возвращает метку по идентификатору.
   * @param id marker identifier / идентификатор метки
   */
  get(id: string): Item | undefined {
    return this.markers.get(id)
  }

  /**
   * Returns all markers in insertion order.
   *
   * Возвращает все метки в порядке добавления.
   */
  getAll(): Item[] {
    return Array.from(this.markers.values())
  }

  /**
   * Returns positions of all markers currently in the collection.
   *
   * Возвращает координаты всех меток в коллекции.
   */
  getPositions(): MapCoordinates[] {
    return this.getAll().map(item => item.getPosition())
  }

  /**
   * Returns the total number of markers.
   *
   * Возвращает количество меток.
   */
  getSize(): number {
    return this.markers.size
  }

  /**
   * Adds a marker to the map. Replaces an existing marker if the same explicit `options.id` is provided.
   *
   * Добавляет метку на карту. Заменяет существующую метку при совпадении явного `options.id`.
   * @param position marker coordinates / координаты метки
   * @param options marker options / параметры метки
   * @returns marker identifier if created / идентификатор метки, если создана
   */
  async add(position: MapCoordinates, options: MapMarkerOptions = {}): Promise<string | undefined> {
    const id = options.id ?? `marker-${this.nextSequence++}`
    const item = this.createItem(id, this.map, position, options)

    if (await item.create() === undefined) {
      return undefined
    }

    const previous = this.markers.get(id)

    if (previous) {
      previous.remove()
    }

    this.markers.set(id, item)
    return id
  }

  /**
   * Removes a marker by identifier.
   *
   * Удаляет метку по идентификатору.
   * @param id marker identifier / идентификатор метки
   */
  remove(id: string): this {
    this.markers.get(id)?.remove()
    this.markers.delete(id)
    return this
  }

  /**
   * Removes all markers from the collection and the map.
   *
   * Удаляет все метки из коллекции и с карты.
   */
  reset(): this {
    this.markers.forEach(item => item.remove())
    this.markers.clear()
    return this
  }

  /**
   * Creates a provider-specific marker instance.
   *
   * Создаёт экземпляр метки конкретного провайдера.
   * @param id marker identifier / идентификатор метки
   * @param map provider map instance / экземпляр карты провайдера
   * @param position marker position / позиция метки
   * @param options marker options / параметры метки
   */
  protected abstract createItem(
    id: string,
    map: MapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): Item
}
