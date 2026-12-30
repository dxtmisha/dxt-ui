import type { MapMarkerAbstract } from './MapMarkerAbstract'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'

/**
 * Collection of all markers attached to a single map, keyed by stable string identifiers.
 * Guards against race conditions when `remove()` or `reset()` is called while a marker is still being created.
 *
 * Набор всех меток одной карты с доступом по постоянным строковым идентификаторам.
 * Защищён от гонок, когда `remove()` или `reset()` вызываются во время асинхронного создания метки.
 */
export abstract class MapMarkerCollectionAbstract<
  MapInstance,
  Item extends MapMarkerAbstract<MapInstance, unknown>
> {
  /** Active markers indexed by identifier / Активные метки по идентификаторам */
  private readonly markers = new Map<string, Item>()

  /** Markers currently being created asynchronously / Метки в процессе асинхронного создания */
  private readonly pending = new Map<string, Item>()

  /** Auto-increment sequence for generated IDs / Счётчик для автогенерации идентификаторов */
  private nextSequence = 1

  /** Revision incremented on reset to cancel stale pending additions / Счётчик ревизий для отмены устаревших добавлений */
  private revision = 0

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
    const currentRevision = this.revision
    const previousPending = this.pending.get(id)

    if (previousPending) {
      previousPending.remove()
    }

    const item = this.createItem(id, this.map, position, options)
    this.pending.set(id, item)

    let created: unknown

    try {
      created = await item.create()
    } finally {
      if (this.pending.get(id) === item) {
        this.pending.delete(id)
      }
    }

    if (created === undefined) {
      return undefined
    }

    if (currentRevision !== this.revision) {
      item.remove()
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
   * Removes a marker by identifier, cancelling it even if creation is still pending.
   *
   * Удаляет метку по идентификатору, отменяя её даже на этапе создания.
   * @param id marker identifier / идентификатор метки
   */
  remove(id: string): this {
    const pendingItem = this.pending.get(id)

    if (pendingItem) {
      pendingItem.remove()
      this.pending.delete(id)
    }

    this.markers.get(id)?.remove()
    this.markers.delete(id)
    return this
  }

  /**
   * Removes all markers (including pending ones) from the collection and the map.
   *
   * Удаляет все метки (включая создающиеся) из коллекции и с карты.
   */
  reset(): this {
    this.revision++
    this.pending.forEach(item => item.remove())
    this.pending.clear()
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
