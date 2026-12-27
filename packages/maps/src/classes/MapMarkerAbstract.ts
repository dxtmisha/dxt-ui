import type { MapMarkerOptions, MapsCoordinates } from '../types/mapsTypes'

/**
 * One marker on a map. The marker of the provider is created on demand.
 *
 * Одна метка на карте. Метка провайдера создаётся по требованию.
 */
export abstract class MapMarkerAbstract<MapInstance, Marker> {
  /** Marker of the provider / Метка провайдера */
  protected marker?: Marker

  /** Current creation promise / Текущий промис создания */
  private promise?: Promise<Marker | undefined>

  /** Whether the marker was removed / Удалена ли метка */
  private isRemoved = false

  /**
   * Constructor
   * @param map map of the provider / карта провайдера
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   */
  constructor(
    protected readonly map: MapInstance,
    protected position: MapsCoordinates,
    protected readonly options: MapMarkerOptions = {}
  ) {
  }

  /**
   * Current position.
   *
   * Текущая позиция.
   * @returns current position / текущая позиция
   */
  getPosition(): MapsCoordinates {
    return this.position
  }

  /**
   * Moves the marker.
   *
   * Перемещает метку.
   * @param position new position / новая позиция
   */
  setPosition(position: MapsCoordinates): this {
    this.position = position

    if (this.marker !== undefined) {
      this.updateMarker(this.marker, position)
    }

    return this
  }

  /**
   * Removes the marker from the map, even if it is still being created.
   *
   * Удаляет метку с карты, даже если она ещё создаётся.
   */
  remove(): this {
    this.isRemoved = true

    if (this.marker !== undefined) {
      this.destroyMarker(this.marker)
      this.marker = undefined
    }

    return this
  }

  /**
   * Creates the marker of the provider once.
   *
   * Однократно создаёт метку провайдера.
   * @returns marker of the provider / метка провайдера
   */
  async create(): Promise<Marker | undefined> {
    if (!this.promise) {
      this.promise = this.makeMarker()
        .catch((error: unknown) => {
          this.promise = undefined
          throw error
        })
    }

    return this.promise
  }

  /**
   * Moves the marker of the provider.
   *
   * Перемещает метку провайдера.
   * @param marker marker of the provider / метка провайдера
   * @param position position / позиция
   */
  protected abstract updateMarker(marker: Marker, position: MapsCoordinates): void

  /**
   * Creates the marker of the provider.
   *
   * Создаёт метку провайдера.
   * @param map map of the provider / карта провайдера
   * @param position position / позиция
   * @param options marker options / параметры метки
   */
  protected abstract createMarker(
    map: MapInstance,
    position: MapsCoordinates,
    options: MapMarkerOptions
  ): Promise<Marker | undefined>

  /**
   * Removes the marker of the provider.
   *
   * Удаляет метку провайдера.
   * @param marker marker of the provider / метка провайдера
   */
  protected abstract destroyMarker(marker: Marker): void

  /**
   * Creates the marker and syncs it with the changes made meanwhile.
   *
   * Создаёт метку и учитывает изменения, сделанные за это время.
   */
  private async makeMarker(): Promise<Marker | undefined> {
    const position = this.position
    const marker = await this.createMarker(this.map, position, this.options)

    if (marker === undefined) {
      return undefined
    }

    if (this.isRemoved) {
      this.destroyMarker(marker)
      return undefined
    }

    this.marker = marker

    if (position !== this.position) {
      this.updateMarker(marker, this.position)
    }

    return marker
  }
}
