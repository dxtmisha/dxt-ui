import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'

/**
 * Single marker on a map. The native provider marker is created lazily and synced on updates.
 *
 * Одна метка на карте. Нативная метка провайдера создаётся по требованию и синхронизируется при изменениях.
 */
export abstract class MapMarkerAbstract<MapInstance, NativeMarker> {
  /** Native marker instance of the provider / Нативный экземпляр метки провайдера */
  protected marker?: NativeMarker

  /** Immutable snapshot of initial options / Снимок исходных параметров метки */
  protected readonly options: MapMarkerOptions

  /** Current draggable flag / Текущий флаг перетаскивания */
  protected draggable: boolean

  /** Listeners triggered on marker click / Подписчики события клика по метке */
  private readonly clickListeners = new Set<() => void>()

  /** Listeners triggered when marker dragging finishes / Подписчики события окончания перетаскивания */
  private readonly dragEndListeners = new Set<(coordinates: MapCoordinates) => void>()

  /** In-flight creation promise / Текущий промис создания метки */
  private promise?: Promise<NativeMarker | undefined>

  /** Whether the marker was removed / Удалена ли метка */
  private isRemoved = false

  /**
   * Constructor
   * @param id stable marker identifier / постоянный идентификатор метки
   * @param map provider map instance / экземпляр карты провайдера
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   */
  constructor(
    protected readonly id: string,
    protected readonly map: MapInstance,
    protected position: MapCoordinates,
    options: MapMarkerOptions = {}
  ) {
    this.options = { ...options }
    this.draggable = Boolean(options.draggable)

    if (options.onClick) {
      this.clickListeners.add(options.onClick)
    }

    if (options.onDragEnd) {
      this.dragEndListeners.add(options.onDragEnd)
    }
  }

  /**
   * Checks whether the native marker is currently created on the map.
   *
   * Проверяет, создана ли нативная метка на карте.
   * @returns true if created / true, если создана
   */
  isCreated(): boolean {
    return this.marker !== undefined
  }

  /**
   * Returns the marker identifier.
   *
   * Возвращает идентификатор метки.
   * @returns marker identifier / идентификатор метки
   */
  getId(): string {
    return this.id
  }

  /**
   * Returns the native provider marker instance, if created.
   *
   * Возвращает нативный экземпляр метки провайдера, если он создан.
   * @returns native marker / нативная метка
   */
  getNativeMarker(): NativeMarker | undefined {
    return this.marker
  }

  /**
   * Returns a snapshot of marker options.
   *
   * Возвращает снимок параметров метки.
   * @returns marker options / параметры метки
   */
  getOptions(): MapMarkerOptions {
    return {
      ...this.options,
      draggable: this.draggable
    }
  }

  /**
   * Returns the current marker position.
   *
   * Возвращает текущую позицию метки.
   * @returns marker coordinates / координаты метки
   */
  getPosition(): MapCoordinates {
    return this.position
  }

  /**
   * Enables or disables dragging for the marker.
   *
   * Включает или отключает перетаскивание метки.
   * @param draggable whether draggable / разрешено ли перетаскивание
   */
  setDraggable(draggable: boolean): this {
    this.draggable = draggable

    if (this.marker !== undefined) {
      this.updateDraggable(this.marker, draggable)
    }

    return this
  }

  /**
   * Moves the marker to a new position.
   *
   * Перемещает метку в новую позицию.
   * @param position new coordinates / новые координаты
   */
  setPosition(position: MapCoordinates): this {
    this.position = position

    if (this.marker !== undefined) {
      this.updateMarker(this.marker, position)
    }

    return this
  }

  /**
   * Removes the marker from the map, even if creation is still pending.
   *
   * Удаляет метку с карты, даже если она ещё создаётся.
   */
  remove(): this {
    this.isRemoved = true
    this.promise = undefined
    this.clickListeners.clear()
    this.dragEndListeners.clear()

    if (this.marker !== undefined) {
      this.destroyMarker(this.marker)
      this.marker = undefined
    }

    return this
  }

  /**
   * Closes the marker popup or info window if open.
   *
   * Закрывает всплывающее окно метки, если оно открыто.
   */
  closePopup(): this {
    if (this.marker !== undefined) {
      this.hideMarkerPopup(this.marker)
    }

    return this
  }

  /**
   * Creates the native provider marker once.
   *
   * Однократно создаёт нативную метку провайдера.
   * @returns native marker instance / нативный экземпляр метки
   */
  async create(): Promise<NativeMarker | undefined> {
    if (this.isRemoved) {
      return undefined
    }

    if (!this.promise) {
      const currentPromise = this.makeMarker()
        .catch((error: unknown) => {
          if (this.promise === currentPromise) {
            this.promise = undefined
          }

          throw error
        })
      this.promise = currentPromise
    }

    return this.promise
  }

  /**
   * Subscribes to marker clicks.
   *
   * Подписывается на клик по метке.
   * @param listener click callback / обработчик клика
   * @returns unsubscribe function / функция отписки
   */
  onClick(listener: () => void): () => void {
    this.clickListeners.add(listener)
    return () => {
      this.clickListeners.delete(listener)
    }
  }

  /**
   * Subscribes to marker drag end events.
   *
   * Подписывается на завершение перетаскивания метки.
   * @param listener receives the new coordinates / получает новые координаты
   * @returns unsubscribe function / функция отписки
   */
  onDragEnd(listener: (coordinates: MapCoordinates) => void): () => void {
    this.dragEndListeners.add(listener)
    return () => {
      this.dragEndListeners.delete(listener)
    }
  }

  /**
   * Opens the marker popup or info window if available.
   *
   * Открывает всплывающее окно метки, если оно доступно.
   */
  openPopup(): this {
    if (this.marker !== undefined) {
      this.showMarkerPopup(this.marker)
    }

    return this
  }

  /**
   * Updates draggable state on the native marker.
   *
   * Обновляет состояние перетаскивания нативной метки.
   * @param _marker native marker / нативная метка
   * @param _draggable new draggable flag / новое значение флага
   */
  protected updateDraggable(_marker: NativeMarker, _draggable: boolean): void {
    // Providers supporting runtime draggable updates override this method
  }

  /** Moves the native provider marker / Перемещает нативную метку провайдера */
  protected abstract updateMarker(marker: NativeMarker, position: MapCoordinates): void

  /** Creates the native provider marker / Создаёт нативную метку провайдера */
  protected abstract createMarker(
    map: MapInstance,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<NativeMarker | undefined>

  /** Destroys the native provider marker and cleans up listeners / Удаляет нативную метку и её слушатели */
  protected abstract destroyMarker(marker: NativeMarker): void

  /**
   * Notifies click listeners registered on this marker.
   *
   * Оповещает подписчиков клика по метке.
   */
  protected emitClick(): void {
    for (const listener of [...this.clickListeners]) {
      listener()
    }
  }

  /**
   * Updates position and notifies drag end listeners.
   *
   * Обновляет позицию и оповещает подписчиков завершения перетаскивания.
   * @param coordinates final coordinates / итоговые координаты
   */
  protected emitDragEnd(coordinates: MapCoordinates): void {
    this.position = coordinates

    for (const listener of [...this.dragEndListeners]) {
      listener(coordinates)
    }
  }

  /**
   * Hides the popup of the native marker.
   *
   * Скрывает всплывающее окно нативной метки.
   */
  protected hideMarkerPopup(_marker: NativeMarker): void {
    // Providers supporting popups override this method
  }

  /**
   * Shows the popup of the native marker.
   *
   * Показывает всплывающее окно нативной метки.
   */
  protected showMarkerPopup(_marker: NativeMarker): void {
    // Providers supporting popups override this method
  }

  /**
   * Instantiates the native marker and synchronizes any changes applied during creation.
   *
   * Создаёт нативную метку и применяет изменения, выполненные во время загрузки.
   */
  private async makeMarker(): Promise<NativeMarker | undefined> {
    const initialPosition = this.position
    const initialDraggable = this.draggable
    const marker = await this.createMarker(this.map, initialPosition, this.getOptions())

    if (marker === undefined) {
      return undefined
    }

    if (this.isRemoved) {
      this.destroyMarker(marker)
      return undefined
    }

    this.marker = marker

    if (initialPosition !== this.position) {
      this.updateMarker(marker, this.position)
    }

    if (initialDraggable !== this.draggable) {
      this.updateDraggable(marker, this.draggable)
    }

    return marker
  }
}
