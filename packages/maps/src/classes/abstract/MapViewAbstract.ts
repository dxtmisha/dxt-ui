import {
  ErrorCenter,
  ErrorCenterError,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { calculateBounds } from '../../functions/calculateBounds'
import { getBoundsCenter } from '../../functions/getBoundsCenter'
import { requestBrowserCoordinates } from '../../functions/requestBrowserCoordinates'
import { resolveMapZoom } from '../../functions/resolveMapZoom'
import {
  MapZoomLevel,
  type MapBounds,
  type MapCircleOptions,
  type MapClickEvent,
  type MapCoordinates,
  type MapMarkerOptions,
  type MapOverlayHandle,
  type MapPadding,
  type MapPolygonOptions,
  type MapPolylineOptions,
  type MapType,
  type MapViewOptions,
  type MapViewportState,
  type MapZoom
} from '../../types/mapsTypes'
import type { MapMarkerAbstract } from './MapMarkerAbstract'
import type { MapMarkerCollectionAbstract } from './MapMarkerCollectionAbstract'

/** Default padding in pixels used by fitBounds / Отступ по умолчанию для fitBounds в пикселях */
const DEFAULT_FIT_PADDING = 40

/**
 * Provider-independent interactive map rendered into a DOM element.
 * Supports camera movement, markers, overlays (polylines, polygons, circles), events and lifecycle cleanup.
 *
 * Независимая от провайдера интерактивная карта внутри DOM-элемента.
 * Поддерживает управление камерой, метки, слои (линии, многоугольники, круги), события и корректную очистку.
 */
export abstract class MapViewAbstract<
  MapInstance,
  Marker extends MapMarkerAbstract<MapInstance, unknown>
> {
  /** Native map instance / Нативный экземпляр карты провайдера */
  protected map?: MapInstance

  /** Marker collection / Коллекция меток */
  protected markers?: MapMarkerCollectionAbstract<MapInstance, Marker>

  /** Current map center / Текущий центр карты */
  protected center?: MapCoordinates

  /** Current zoom level (preset or numeric) / Текущий масштаб (пресет или число) */
  protected zoom: MapZoom

  /** Current base layer type / Текущий тип базового слоя */
  protected mapType: MapType

  /** Identifier of the main center marker / Идентификатор основной метки */
  private mainMarkerId?: string

  /** Active polylines by ID / Активные линии по ID */
  private readonly polylines = new Map<string, MapOverlayHandle>()

  /** Active polygons by ID / Активные многоугольники по ID */
  private readonly polygons = new Map<string, MapOverlayHandle>()

  /** Active circles by ID / Активные круги по ID */
  private readonly circles = new Map<string, MapOverlayHandle>()

  /** Click subscribers / Подписчики кликов */
  private readonly clickListeners = new Set<(event: MapClickEvent) => void>()

  /** Move-end subscribers / Подписчики завершения перемещения */
  private readonly moveEndListeners = new Set<(state: MapViewportState) => void>()

  /** Zoom-change subscribers / Подписчики изменения масштаба */
  private readonly zoomChangeListeners = new Set<(zoom: number) => void>()

  /** Native listener teardown callbacks / Функции отписки от нативных событий */
  private readonly nativeUnsubscribes: (() => void)[] = []

  /** In-flight render promise / Текущий промис отрисовки */
  private promise?: Promise<void>

  /** Revision counter preventing stale async renders after destroy / Счётчик ревизий для защиты от гонок после destroy */
  private revision = 0

  /** Sequence counter for generated overlay IDs / Счётчик идентификаторов слоёв */
  private nextOverlaySequence = 1

  /**
   * Constructor
   * @param element container element / DOM-контейнер карты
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
    this.mapType = options.mapType ?? 'roadmap'
  }

  /**
   * Checks whether the map is rendered and ready for operations.
   *
   * Проверяет, создана ли карта и готова ли к работе.
   */
  isReady(): boolean {
    return this.map !== undefined
  }

  /**
   * Returns the visible bounding box if available from the provider.
   *
   * Возвращает видимые границы области, если они доступны у провайдера.
   */
  getBounds(): MapBounds | undefined {
    return this.map !== undefined ? this.readBounds(this.map) : undefined
  }

  /**
   * Returns the current center coordinates.
   *
   * Возвращает текущие координаты центра.
   */
  getCenter(): MapCoordinates | undefined {
    return this.center
  }

  /**
   * Returns the container DOM element.
   *
   * Возвращает DOM-контейнер карты.
   */
  getElement(): HTMLElement | undefined {
    return this.element
  }

  /**
   * Returns the main center marker if created.
   *
   * Возвращает основную метку в центре, если она создана.
   */
  getMainMarker(): Marker | undefined {
    return this.mainMarkerId !== undefined ? this.markers?.get(this.mainMarkerId) : undefined
  }

  /**
   * Returns the native provider map instance.
   *
   * Возвращает нативный экземпляр карты провайдера.
   */
  getMap(): MapInstance | undefined {
    return this.map
  }

  /**
   * Returns the current base map layer type.
   *
   * Возвращает текущий тип базового слоя карты.
   */
  getMapType(): MapType {
    return this.mapType
  }

  /**
   * Returns a marker by identifier.
   *
   * Возвращает метку по идентификатору.
   * @param id marker identifier / идентификатор метки
   */
  getMarker(id: string): Marker | undefined {
    return this.markers?.get(id)
  }

  /**
   * Returns all markers currently attached to the map.
   *
   * Возвращает все метки на карте.
   */
  getMarkers(): Marker[] {
    return this.markers?.getAll() ?? []
  }

  /**
   * Returns the current zoom level (preset or numeric).
   *
   * Возвращает текущий масштаб (пресет или число).
   */
  getZoom(): MapZoom {
    return this.zoom
  }

  /**
   * Returns the current numeric zoom level.
   *
   * Возвращает текущий числовой уровень масштаба.
   */
  getZoomNumber(): number {
    return resolveMapZoom(this.zoom, this.getZoomScale())
  }

  /**
   * Sets the map center and moves the main marker.
   *
   * Устанавливает центр карты и перемещает основную метку.
   * @param center new center coordinates / новые координаты центра
   */
  setCenter(center: MapCoordinates): this {
    this.center = center

    if (this.map !== undefined) {
      this.updateCenter(this.map, center)
    }

    this.moveMainMarker(center)
    return this
  }

  /**
   * Moves the map into a different container element and re-renders it.
   *
   * Переносит карту в другой DOM-контейнер и перерисовывает её.
   * @param element new container element / новый контейнер
   */
  async setElement(element?: HTMLElement): Promise<void> {
    if (element !== this.element) {
      this.destroy()
      this.element = element
      await this.render()
    }
  }

  /**
   * Changes the base map layer type.
   *
   * Изменяет тип базового слоя карты.
   * @param mapType new base layer type / новый тип слоя
   */
  setMapType(mapType: MapType): this {
    this.mapType = mapType

    if (this.map !== undefined) {
      this.updateMapType(this.map, mapType)
    }

    return this
  }

  /**
   * Changes the zoom level.
   *
   * Изменяет уровень масштаба.
   * @param zoom semantic preset or numeric value / пресет или числовое значение
   */
  setZoom(zoom: MapZoom): this {
    this.zoom = zoom

    if (this.map !== undefined) {
      this.updateZoom(this.map, zoom)
    }

    return this
  }

  /**
   * Draws a circle overlay on the map.
   *
   * Рисует круг на карте.
   * @param center circle center / центр круга
   * @param radiusMeters positive radius in meters / положительный радиус в метрах
   * @param options circle styling options / параметры стиля круга
   * @returns overlay handle or undefined if the map is not ready or radius is invalid / дескриптор слоя или undefined
   */
  addCircle(
    center: MapCoordinates,
    radiusMeters: number,
    options: MapCircleOptions = {}
  ): MapOverlayHandle | undefined {
    if (this.map === undefined || !Number.isFinite(radiusMeters) || radiusMeters <= 0) {
      return undefined
    }

    const id = options.id ?? `circle-${this.nextOverlaySequence++}`
    this.removeCircle(id)

    const handle = this.createCircle(this.map, id, center, radiusMeters, options)

    if (handle) {
      this.circles.set(id, handle)
    }

    return handle
  }

  /**
   * Adds a marker to the map.
   *
   * Добавляет метку на карту.
   * @param position marker coordinates / координаты метки
   * @param options marker options / параметры метки
   * @returns marker identifier if created / идентификатор метки, если создана
   */
  async addMarker(position: MapCoordinates, options?: MapMarkerOptions): Promise<string | undefined> {
    return this.markers?.add(position, options)
  }

  /**
   * Draws a polygon overlay on the map.
   *
   * Рисует многоугольник на карте.
   * @param points polygon vertices / вершины многоугольника
   * @param options polygon styling options / параметры стиля многоугольника
   * @returns overlay handle or undefined if the map is not ready / дескриптор слоя или undefined
   */
  addPolygon(
    points: readonly MapCoordinates[],
    options: MapPolygonOptions = {}
  ): MapOverlayHandle | undefined {
    if (this.map === undefined || points.length < 3) {
      return undefined
    }

    const id = options.id ?? `polygon-${this.nextOverlaySequence++}`
    this.removePolygon(id)

    const handle = this.createPolygon(this.map, id, points, options)

    if (handle) {
      this.polygons.set(id, handle)
    }

    return handle
  }

  /**
   * Draws a polyline overlay on the map.
   *
   * Рисует линию на карте.
   * @param points ordered line points / упорядоченные точки линии
   * @param options polyline styling options / параметры стиля линии
   * @returns overlay handle or undefined if the map is not ready / дескриптор слоя или undefined
   */
  addPolyline(
    points: readonly MapCoordinates[],
    options: MapPolylineOptions = {}
  ): MapOverlayHandle | undefined {
    if (this.map === undefined || points.length < 2) {
      return undefined
    }

    const id = options.id ?? `polyline-${this.nextOverlaySequence++}`
    this.removePolyline(id)

    const handle = this.createPolyline(this.map, id, points, options)

    if (handle) {
      this.polylines.set(id, handle)
    }

    return handle
  }

  /**
   * Removes a circle overlay by identifier.
   *
   * Удаляет круг по идентификатору.
   * @param id circle identifier / идентификатор круга
   */
  removeCircle(id: string): this {
    this.circles.get(id)?.remove()
    this.circles.delete(id)
    return this
  }

  /**
   * Removes a marker by identifier. Clears the main marker reference when matched.
   *
   * Удаляет метку по идентификатору. Очищает ссылку на основную метку при совпадении.
   * @param id marker identifier / идентификатор метки
   */
  removeMarker(id: string): this {
    this.markers?.remove(id)

    if (this.mainMarkerId === id) {
      this.mainMarkerId = undefined
    }

    return this
  }

  /**
   * Removes a polygon overlay by identifier.
   *
   * Удаляет многоугольник по идентификатору.
   * @param id polygon identifier / идентификатор многоугольника
   */
  removePolygon(id: string): this {
    this.polygons.get(id)?.remove()
    this.polygons.delete(id)
    return this
  }

  /**
   * Removes a polyline overlay by identifier.
   *
   * Удаляет линию по идентификатору.
   * @param id polyline identifier / идентификатор линии
   */
  removePolyline(id: string): this {
    this.polylines.get(id)?.remove()
    this.polylines.delete(id)
    return this
  }

  /**
   * Updates the position or draggable state of an existing marker.
   *
   * Обновляет позицию или перетаскиваемость существующей метки.
   * @param id marker identifier / идентификатор метки
   * @param changes fields to update / изменяемые поля
   */
  updateMarker(
    id: string,
    changes: {
      readonly position?: MapCoordinates
      readonly draggable?: boolean
    }
  ): this {
    const marker = this.markers?.get(id)

    if (!marker) {
      return this
    }

    if (changes.position !== undefined) {
      marker.setPosition(changes.position)

      if (id === this.mainMarkerId) {
        this.center = changes.position
      }
    }

    if (changes.draggable !== undefined) {
      marker.setDraggable(changes.draggable)
    }

    return this
  }

  /** Removes all circles from the map / Удаляет все круги с карты */
  clearCircles(): this {
    this.circles.forEach(handle => handle.remove())
    this.circles.clear()
    return this
  }

  /**
   * Removes all markers except the main marker by default.
   *
   * Удаляет все метки (по умолчанию сохраняет основную метку).
   * @param includeMain also remove the main marker / удалить также основную метку
   */
  clearMarkers(includeMain = false): this {
    if (!this.markers) {
      return this
    }

    if (includeMain || this.mainMarkerId === undefined) {
      this.markers.reset()
      this.mainMarkerId = undefined
      return this
    }

    const mainId = this.mainMarkerId
    for (const marker of this.markers.getAll()) {
      if (marker.getId() !== mainId) {
        this.markers.remove(marker.getId())
      }
    }

    return this
  }

  /** Removes all polygons from the map / Удаляет все многоугольники с карты */
  clearPolygons(): this {
    this.polygons.forEach(handle => handle.remove())
    this.polygons.clear()
    return this
  }

  /** Removes all polylines from the map / Удаляет все линии с карты */
  clearPolylines(): this {
    this.polylines.forEach(handle => handle.remove())
    this.polylines.clear()
    return this
  }

  /**
   * Destroys the map instance, all markers, overlays and native event subscriptions.
   *
   * Удаляет карту, все метки, слои и подписки на нативные события.
   */
  destroy(): this {
    this.revision++
    this.promise = undefined

    for (const unsubscribe of this.nativeUnsubscribes) {
      unsubscribe()
    }
    this.nativeUnsubscribes.length = 0

    this.clearPolylines()
    this.clearPolygons()
    this.clearCircles()

    this.markers?.reset()
    this.markers = undefined
    this.mainMarkerId = undefined

    if (this.map !== undefined) {
      const activeMap = this.map
      this.map = undefined
      this.destroyMap(activeMap)
      this.element?.replaceChildren()
    }

    return this
  }

  /**
   * Adjusts the viewport to enclose a bounding box or list of coordinates.
   *
   * Подстраивает область просмотра под границы или список точек.
   * @param target bounding box or array of coordinates / границы или список координат
   * @param padding optional pixel padding / необязательные отступы в пикселях
   */
  fitBounds(target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number): this {
    if (this.map === undefined) {
      return this
    }

    const bounds = Array.isArray(target) ? calculateBounds(target) : (target as MapBounds)

    if (!bounds) {
      return this
    }

    this.applyFitBounds(this.map, bounds, this.normalizePadding(padding))
    return this
  }

  /**
   * Adjusts the viewport to show all markers currently placed on the map.
   *
   * Подстраивает область просмотра так, чтобы были видны все метки на карте.
   * @param padding optional pixel padding / необязательные отступы в пикселях
   */
  fitMarkers(padding?: MapPadding | number): this {
    const positions = this.markers?.getPositions() ?? []

    if (positions.length === 1) {
      this.setCenter(positions[0])
      return this
    }

    return this.fitBounds(positions, padding)
  }

  /**
   * Smoothly flies the camera to a new center and optional zoom level.
   *
   * Плавно переносит камеру в новый центр с необязательным изменением масштаба.
   * @param center destination coordinates / целевые координаты
   * @param zoom optional zoom level / необязательный масштаб
   */
  flyTo(center: MapCoordinates, zoom?: MapZoom): this {
    this.center = center

    if (zoom !== undefined) {
      this.zoom = zoom
    }

    if (this.map !== undefined) {
      this.applyFlyTo(this.map, center, zoom)
    }

    return this
  }

  /**
   * Subscribes to clicks on the map canvas.
   *
   * Подписывается на клики по карте.
   * @param listener click listener / обработчик клика
   * @returns unsubscribe function / функция отписки
   */
  onClick(listener: (event: MapClickEvent) => void): () => void {
    this.clickListeners.add(listener)
    return () => {
      this.clickListeners.delete(listener)
    }
  }

  /**
   * Subscribes to viewport movement completion events.
   *
   * Подписывается на завершение перемещения или изменения области просмотра.
   * @param listener receives the viewport state snapshot / получает состояние области просмотра
   * @returns unsubscribe function / функция отписки
   */
  onMoveEnd(listener: (state: MapViewportState) => void): () => void {
    this.moveEndListeners.add(listener)
    return () => {
      this.moveEndListeners.delete(listener)
    }
  }

  /**
   * Subscribes to zoom level changes.
   *
   * Подписывается на изменение уровня масштаба.
   * @param listener receives the numeric zoom / получает числовой масштаб
   * @returns unsubscribe function / функция отписки
   */
  onZoomChange(listener: (zoom: number) => void): () => void {
    this.zoomChangeListeners.add(listener)
    return () => {
      this.zoomChangeListeners.delete(listener)
    }
  }

  /**
   * Smoothly pans the map to the given center coordinates.
   *
   * Плавно смещает карту к указанным координатам.
   * @param center destination coordinates / целевые координаты
   */
  panTo(center: MapCoordinates): this {
    this.center = center

    if (this.map !== undefined) {
      this.applyPanTo(this.map, center)
    }

    return this
  }

  /**
   * Creates the map inside the container element. Safe to call repeatedly.
   * Errors are reported to ErrorCenter; check outcome with `isReady()`.
   *
   * Создаёт карту внутри контейнера. Безопасно вызывать повторно.
   * Ошибки отправляются в ErrorCenter; результат проверяется через `isReady()`.
   */
  async render(): Promise<void> {
    if (!this.element || this.map !== undefined) {
      return
    }

    if (!this.promise) {
      const promise = this.makeMap(this.element, this.revision)
        .catch((error: unknown) => {
          if (!(error instanceof ErrorCenterError)) {
            this.errorCenter.on({ group: 'maps', code: 'render', details: error })
          }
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
   * Notifies the provider map that its container dimensions changed.
   *
   * Уведомляет карту провайдера об изменении размеров контейнера.
   */
  resize(): this {
    if (this.map !== undefined) {
      this.applyResize(this.map)
    }

    return this
  }

  /**
   * Increases the zoom level by the given step respecting configured maxZoom.
   *
   * Увеличивает масштаб на указанный шаг с учётом настроенного maxZoom.
   * @param step zoom increment / шаг увеличения
   */
  zoomIn(step = 1): this {
    const safeStep = Number.isFinite(step) ? Math.max(0, step) : 1
    const maxZoom = this.options.maxZoom ?? 22
    const nextZoom = Math.min(maxZoom, this.getZoomNumber() + safeStep)
    return this.setZoom(nextZoom)
  }

  /**
   * Decreases the zoom level by the given step respecting configured minZoom.
   *
   * Уменьшает масштаб на указанный шаг с учётом настроенного minZoom.
   * @param step zoom decrement / шаг уменьшения
   */
  zoomOut(step = 1): this {
    const safeStep = Number.isFinite(step) ? Math.max(0, step) : 1
    const minZoom = this.options.minZoom ?? 0
    const nextZoom = Math.max(minZoom, this.getZoomNumber() - safeStep)
    return this.setZoom(nextZoom)
  }

  /**
   * Resolves the initial center when none is specified: user geolocation or `{ latitude: 0, longitude: 0 }`.
   *
   * Возвращает начальный центр по умолчанию: геопозиция пользователя или нулевая точка.
   */
  protected async getDefaultCenter(): Promise<MapCoordinates> {
    return await requestBrowserCoordinates(this.errorCenter) ?? { latitude: 0, longitude: 0 }
  }

  /**
   * Returns provider-specific zoom scale mapping if different from standard Web Mercator.
   *
   * Возвращает таблицу масштабов провайдера, если она отличается от стандартной Web Mercator.
   */
  protected getZoomScale(): Record<MapZoomLevel, number> | undefined {
    return undefined
  }

  /** Moves the provider map center / Перемещает центр карты провайдера */
  protected abstract updateCenter(map: MapInstance, center: MapCoordinates): void

  /**
   * Updates the base map layer type on the provider map.
   *
   * Обновляет тип базового слоя на карте провайдера.
   */
  protected updateMapType(_map: MapInstance, _mapType: MapType): void {
    // Providers supporting runtime map type switching override this method
  }

  /** Changes the provider map zoom / Изменяет масштаб карты провайдера */
  protected abstract updateZoom(map: MapInstance, zoom: MapZoom): void

  /** Fits the provider map viewport to bounds / Подстраивает область просмотра карты провайдера */
  protected applyFitBounds(map: MapInstance, bounds: MapBounds, _padding: Required<MapPadding>): void {
    this.updateCenter(map, getBoundsCenter(bounds))
  }

  /** Flies the provider map to a target position / Плавно переносит камеру карты провайдера */
  protected applyFlyTo(map: MapInstance, center: MapCoordinates, zoom?: MapZoom): void {
    this.updateCenter(map, center)

    if (zoom !== undefined) {
      this.updateZoom(map, zoom)
    }
  }

  /** Smoothly pans the provider map / Плавно перемещает карту провайдера */
  protected applyPanTo(map: MapInstance, center: MapCoordinates): void {
    this.updateCenter(map, center)
  }

  /** Triggers a layout resize on the provider map / Пересчитывает размеры карты провайдера */
  protected applyResize(_map: MapInstance): void {
    // Providers needing explicit resize calls override this method
  }

  /** Subscribes to clicks on the provider map / Подписывается на клики по карте провайдера */
  protected abstract bindClick(
    map: MapInstance,
    listener: (coordinates: MapCoordinates) => void
  ): () => void

  /**
   * Subscribes to viewport move-end events on the provider map.
   *
   * Подписывается на завершение перемещения области просмотра карты провайдера.
   */
  protected bindMoveEnd(
    _map: MapInstance,
    _listener: (state: MapViewportState) => void
  ): () => void {
    return () => {}
  }

  /**
   * Subscribes to zoom changes on the provider map.
   *
   * Подписывается на изменение масштаба карты провайдера.
   */
  protected bindZoomChange(
    _map: MapInstance,
    _listener: (zoom: number) => void
  ): () => void {
    return () => {}
  }

  /** Creates a circle overlay on the provider map / Создаёт слой круга на карте провайдера */
  protected createCircle(
    _map: MapInstance,
    _id: string,
    _center: MapCoordinates,
    _radiusMeters: number,
    _options: MapCircleOptions
  ): MapOverlayHandle | undefined {
    return undefined
  }

  /** Creates the native provider map instance / Создаёт нативную карту провайдера */
  protected abstract createMap(
    element: HTMLElement,
    center: MapCoordinates,
    zoom: MapZoom
  ): Promise<MapInstance>

  /** Creates the marker collection for the provider map / Создаёт коллекцию меток провайдера */
  protected abstract createMarkers(map: MapInstance): MapMarkerCollectionAbstract<MapInstance, Marker>

  /** Creates a polygon overlay on the provider map / Создаёт слой многоугольника на карте провайдера */
  protected createPolygon(
    _map: MapInstance,
    _id: string,
    _points: readonly MapCoordinates[],
    _options: MapPolygonOptions
  ): MapOverlayHandle | undefined {
    return undefined
  }

  /** Creates a polyline overlay on the provider map / Создаёт слой линии на карте провайдера */
  protected createPolyline(
    _map: MapInstance,
    _id: string,
    _points: readonly MapCoordinates[],
    _options: MapPolylineOptions
  ): MapOverlayHandle | undefined {
    return undefined
  }

  /**
   * Destroys native resources held by the provider map instance.
   *
   * Освобождает нативные ресурсы экземпляра карты провайдера.
   */
  protected destroyMap(_map: MapInstance): void {
    // Providers with explicit destroy/remove methods override this hook
  }

  /**
   * Reads current bounding box from the provider map.
   *
   * Читает текущие границы области у карты провайдера.
   */
  protected readBounds(_map: MapInstance): MapBounds | undefined {
    return undefined
  }

  /**
   * Initializes the map, event listeners and optional main marker.
   * Aborts cleanly if `destroy()` ran while awaiting async initialization.
   *
   * Инициализирует карту, обработчики событий и основную метку.
   * Безопасно прерывается, если во время загрузки был вызван `destroy()`.
   */
  private async makeMap(element: HTMLElement, revision: number): Promise<void> {
    const resolvedCenter = this.center ?? await this.getDefaultCenter()

    if (revision !== this.revision) {
      return
    }

    this.center ??= resolvedCenter
    const map = await this.createMap(element, this.center, this.zoom)

    if (revision !== this.revision) {
      this.destroyMap(map)
      return
    }

    this.map = map
    this.markers = this.createMarkers(map)

    const shouldMoveOnClick = this.options.moveMarkerOnClick ?? true
    const shouldShowMainMarker = this.options.showMainMarker ?? shouldMoveOnClick

    this.nativeUnsubscribes.push(
      this.bindClick(map, (coordinates) => {
        if (shouldMoveOnClick) {
          this.moveMainMarker(coordinates)
        }

        for (const listener of [...this.clickListeners]) {
          listener({ coordinates })
        }
      }),
      this.bindMoveEnd(map, (state) => {
        this.center = state.center
        this.zoom = state.zoom

        for (const listener of [...this.moveEndListeners]) {
          listener(state)
        }
      }),
      this.bindZoomChange(map, (zoom) => {
        this.zoom = zoom

        for (const listener of [...this.zoomChangeListeners]) {
          listener(zoom)
        }
      })
    )

    if (!shouldShowMainMarker) {
      return
    }

    const markerCenter = this.center
    const id = await this.markers.add(markerCenter, { id: 'main' })

    if (revision === this.revision) {
      this.mainMarkerId = id

      if (this.center !== markerCenter) {
        this.moveMainMarker(this.center)
      }
    }
  }

  /** Moves the main marker if it exists / Перемещает основную метку, если она создана */
  private moveMainMarker(position: MapCoordinates): void {
    if (this.mainMarkerId !== undefined) {
      this.markers?.get(this.mainMarkerId)?.setPosition(position)
    }
  }

  /**
   * Normalizes padding into a complete non-negative four-sided object.
   *
   * Приводит отступы к полному объекту с неотрицательными числами по четырём сторонам.
   */
  private normalizePadding(padding?: MapPadding | number): Required<MapPadding> {
    const sanitize = (value: number | undefined): number => (
      value !== undefined && Number.isFinite(value) ? Math.max(0, value) : DEFAULT_FIT_PADDING
    )

    if (typeof padding === 'number') {
      const value = sanitize(padding)
      return { top: value, right: value, bottom: value, left: value }
    }

    return {
      top: sanitize(padding?.top),
      right: sanitize(padding?.right),
      bottom: sanitize(padding?.bottom),
      left: sanitize(padding?.left)
    }
  }
}
