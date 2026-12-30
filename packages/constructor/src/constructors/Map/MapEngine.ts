import { ref, shallowRef, watch, type Ref } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  ErrorCenter,
  isDomRuntime
} from '@dxtmisha/functional'
import {
  type MapBounds,
  type MapControlsOptions,
  type MapCoordinates,
  type MapGeolocationOptions,
  type MapPadding,
  type MapType,
  type MapViewAny,
  type MapZoom,
  type PlaceAbstract,
  resolveMapZoom,
  useMapGeolocation,
  useMapView
} from '@dxtmisha/maps'

import { ModelInclude } from '../../classes/ModelInclude'
import { ResizeObserverInstance, type ResizeObserverBatchItem } from '../../classes/ResizeObserverInstance'
import type { MapErrorEvent, MapGeolocationContract, MapGeolocationEvent, MapStatus } from '../../types/mapTypes'
import type { MapMarkersManager } from './MapMarkersManager'
import type { MapOverlaysManager } from './MapOverlaysManager'

import type { MapPropsBasic } from './props'
import type { MapEmits } from './types'

/**
 * Interactive map lifecycle engine for the master Map constructor.
 * Manages MapView creation/mounting, viewport v-model synchronization (`center`, `zoom`, `mapType`),
 * ResizeObserver notifications, fullscreen mode, geolocation, and declarative/slot markers and overlays.
 *
 * Движок жизненного цикла интерактивной карты для главного конструктора Map.
 * Управляет созданием/монтированием MapView, синхронизацией v-model (`center`, `zoom`, `mapType`),
 * отслеживанием размеров через ResizeObserver, полноэкранным режимом, геолокацией и синхронизацией меток и слоёв.
 */
export class MapEngine extends DesignLifecycleAbstract {
  /** Current map lifecycle status / Текущий статус жизненного цикла карты */
  readonly status = ref<MapStatus>('idle')

  /** Whether the map view has finished initial rendering / Завершила ли карта первичную отрисовку */
  readonly isReady = ref<boolean>(false)

  /** Current map center coordinates / Текущие координаты центра карты */
  readonly center = ref<MapCoordinates | undefined>()

  /** Current numeric zoom level / Текущий числовой уровень масштаба */
  readonly zoom = ref<number>(12)

  /** Current base map layer type / Текущий тип базового слоя карты */
  readonly mapType = ref<MapType>('roadmap')

  /** Current visible geographic bounds / Текущие видимые географические границы */
  readonly bounds = ref<MapBounds | undefined>()

  /** Whether the map container is currently in fullscreen mode / Находится ли контейнер карты в полноэкранном режиме */
  readonly isFullscreen = ref<boolean>(false)

  /** Whether geolocation lookup is currently active / Выполняется ли сейчас определение геолокации */
  readonly isLocating = ref<boolean>(false)

  /** Active error payload when status is `'error'` / Данные ошибки при статусе `'error'` */
  readonly errorData = ref<MapErrorEvent | undefined>()

  /** Active map view instance / Активный экземпляр представления карты */
  readonly mapView = shallowRef<MapViewAny | undefined>()

  /** Center v-model emitter / Эмиттер v-model:center */
  protected readonly centerModel: ModelInclude<MapCoordinates | undefined>

  /** Zoom v-model emitter / Эмиттер v-model:zoom */
  protected readonly zoomModel: ModelInclude<MapZoom>

  /** MapType v-model emitter / Эмиттер v-model:mapType */
  protected readonly mapTypeModel: ModelInclude<MapType>

  /** Unsubscribe callbacks for active map view listeners / Функции отписки от событий активной карты */
  protected viewUnsubscribers: Array<() => void> = []

  /** Whether the active mapView was created internally (and should be destroyed on cleanup) / Создан ли активный mapView внутри (и подлежит ли уничтожению) */
  protected isOwnedView: boolean = false

  /** Monotonic counter invalidating stale async render calls / Монотонный счётчик для защиты от устаревших асинхронных рендеров */
  protected mountSequence: number = 0

  /** Flag indicating unmount / Флаг размонтирования */
  protected isDisposed: boolean = false

  /** Guard preventing watcher echo loops during internal viewport updates / Защита от эхо-циклов наблюдателей при внутренних обновлениях */
  protected isSyncingFromView: boolean = false

  /** Tracked resize targets for pooled ResizeObserverInstance / Набор элементов для общего ResizeObserverInstance */
  protected readonly observedElements = new Set<Element>()

  /** Pooled ResizeObserver batch subscriber / Подписчик пакетного ResizeObserver */
  protected readonly resizeSubscriber: ResizeObserverBatchItem = {
    measure: () => Boolean(this.mapView.value?.isReady()),
    apply: () => {
      this.mapView.value?.resize()
    }
  }

  /**
   * Constructor for MapEngine.
   *
   * Конструктор для MapEngine.
   * @param props map component properties / свойства компонента карты
   * @param rootElement root component element ref / ссылка на корневой элемент компонента
   * @param canvasElement map canvas mount target ref / ссылка на контейнер монтирования карты
   * @param markers marker manager getter / геттер менеджера меток
   * @param overlays overlay manager getter / геттер менеджера слоёв
   * @param emits event emitter / эмиттер событий
   */
  constructor(
    protected readonly props: Readonly<MapPropsBasic>,
    protected readonly rootElement: Ref<HTMLDivElement | undefined>,
    protected readonly canvasElement: Ref<HTMLDivElement | undefined>,
    protected readonly markers: () => MapMarkersManager | undefined,
    protected readonly overlays: () => MapOverlaysManager | undefined,
    protected readonly emits?: ConstrEmit<MapEmits>
  ) {
    super()

    this.centerModel = new ModelInclude<MapCoordinates | undefined>('center', emits)
    this.zoomModel = new ModelInclude<MapZoom>('zoom', emits)
    this.mapTypeModel = new ModelInclude<MapType>('mapType', emits)

    this.center.value = this.resolveInitialCenter()
    this.zoom.value = this.clampZoom(resolveMapZoom(this.props.zoom ?? this.props.modelZoom ?? 12))
    this.mapType.value = this.props.mapType ?? this.props.modelMapType ?? 'roadmap'
  }

  /**
   * Checks whether map has initial coordinates, markers, or an external map view.
   *
   * Проверяет, заданы ли координаты, метки или внешний экземпляр карты.
   * @returns true if map has coordinates or external view / true, если есть данные для отображения
   */
  hasLocationSource(): boolean {
    return Boolean(
      this.props.mapView
      || this.isValidCoordinates(this.center.value)
      || this.isValidCoordinates(this.props.center)
      || this.isValidCoordinates(this.props.modelCenter)
      || this.markers()?.hasMarkers()
    )
  }

  /**
   * Returns minimum allowed zoom level.
   *
   * Возвращает минимально допустимый уровень масштаба.
   * @returns minimum zoom / минимальный масштаб
   */
  getMinZoom(): number {
    return this.props.minZoom !== undefined && Number.isFinite(this.props.minZoom)
      ? this.props.minZoom
      : 0
  }

  /**
   * Returns maximum allowed zoom level.
   *
   * Возвращает максимально допустимый уровень масштаба.
   * @returns maximum zoom / максимальный масштаб
   */
  getMaxZoom(): number {
    return this.props.maxZoom !== undefined && Number.isFinite(this.props.maxZoom)
      ? this.props.maxZoom
      : 20
  }

  /**
   * Sets map center coordinates and updates v-model.
   *
   * Устанавливает координаты центра карты и обновляет v-model.
   * @param nextCenter target coordinates / целевые координаты
   */
  readonly setCenter = (nextCenter: MapCoordinates): void => {
    if (!this.isValidCoordinates(nextCenter)) {
      return
    }

    this.center.value = nextCenter
    this.mapView.value?.setCenter(nextCenter)
    this.centerModel.emit(nextCenter)
  }

  /**
   * Changes the base map layer type and emits model/change events.
   *
   * Изменяет тип базового слоя карты и эмитирует события модели/изменения.
   * @param nextMapType target layer type / целевой тип слоя
   */
  readonly setMapType = (nextMapType: MapType): void => {
    this.mapType.value = nextMapType
    this.mapView.value?.setMapType(nextMapType)
    this.mapTypeModel.emit(nextMapType)
    this.emits?.('mapTypeChange', nextMapType)
  }

  /**
   * Sets map zoom level clamped within `[minZoom, maxZoom]` and updates v-model.
   *
   * Устанавливает уровень масштаба в пределах `[minZoom, maxZoom]` и обновляет v-model.
   * @param nextZoom target zoom / целевой масштаб
   */
  readonly setZoom = (nextZoom: MapZoom): void => {
    const clamped = this.clampZoom(resolveMapZoom(nextZoom))
    this.zoom.value = clamped
    this.mapView.value?.setZoom(clamped)
    this.zoomModel.emit(clamped)
    this.emits?.('zoomChange', clamped)
  }

  /**
   * Adjusts viewport to enclose bounds or a list of coordinates.
   *
   * Подстраивает область просмотра под границы или список координат.
   * @param target bounds or coordinate points / границы или список координат
   * @param padding optional viewport padding / необязательный отступ
   */
  readonly fitBounds = (
    target: MapBounds | readonly MapCoordinates[],
    padding?: MapPadding | number
  ): void => {
    this.mapView.value?.fitBounds(target, padding)
  }

  /**
   * Adjusts viewport to show all active markers.
   *
   * Подстраивает область просмотра под все активные метки.
   * @param padding optional viewport padding / необязательный отступ
   */
  readonly fitMarkers = (padding?: MapPadding | number): void => {
    this.mapView.value?.fitMarkers(padding)
  }

  /**
   * Smoothly flies map camera to target coordinates and optional zoom.
   *
   * Плавно переносит камеру к координатам и необязательному масштабу.
   * @param nextCenter target coordinates / целевые координаты
   * @param nextZoom optional zoom level / необязательный масштаб
   */
  readonly flyTo = (nextCenter: MapCoordinates, nextZoom?: MapZoom): void => {
    if (!this.isValidCoordinates(nextCenter)) {
      return
    }

    this.center.value = nextCenter
    this.centerModel.emit(nextCenter)

    if (nextZoom !== undefined) {
      const clamped = this.clampZoom(resolveMapZoom(nextZoom))
      this.zoom.value = clamped
      this.zoomModel.emit(clamped)
      this.mapView.value?.flyTo(nextCenter, clamped)
      return
    }

    this.mapView.value?.flyTo(nextCenter)
  }

  /**
   * Locates current user position, optionally reverse-geocoding and flying the map to it.
   *
   * Определяет текущее местоположение пользователя, опционально выполняя обратное геокодирование и перелёт карты.
   * @param options geolocation options / параметры геолокации
   * @param resolvePlace whether to reverse geocode coordinates / выполнять ли обратное геокодирование
   * @param moveMap whether to fly map to located coordinates / перемещать ли карту к результату
   * @param zoom optional zoom level / необязательный масштаб
   * @returns geolocation event payload or undefined / данные события геолокации или undefined
   */
  readonly locateUser = async (
    options?: MapGeolocationOptions,
    resolvePlace: boolean = false,
    moveMap: boolean = true,
    zoom?: MapZoom
  ): Promise<MapGeolocationEvent | undefined> => {
    if (this.isLocating.value || this.props.disabled || this.isDisposed) {
      return undefined
    }

    this.isLocating.value = true

    try {
      const geolocation = this.resolveGeolocation(resolvePlace)

      if (!geolocation) {
        return undefined
      }

      let payload: MapGeolocationEvent | undefined

      if (resolvePlace) {
        const place = await geolocation.getPlace(options) as PlaceAbstract<unknown> | undefined

        if (this.isDisposed) {
          return undefined
        }

        if (place && place.hasData()) {
          const data = place.toJSON()
          const coordinates = data.coordinates ?? await geolocation.getCoordinates(options)

          if (this.isDisposed) {
            return undefined
          }

          if (coordinates) {
            payload = {
              coordinates,
              place,
              data: data.coordinates ? data : { ...data, coordinates }
            }
          }
        }
      }

      if (!payload) {
        const coordinates = await geolocation.getCoordinates(options)

        if (this.isDisposed || !coordinates) {
          return undefined
        }

        payload = { coordinates }
      }

      if (moveMap) {
        this.flyTo(payload.coordinates, zoom)
      }

      this.emits?.('locate', payload)
      return payload
    } catch (error) {
      if (!this.isDisposed) {
        const errorEvent: MapErrorEvent = {
          message: error instanceof Error ? error.message : String(error),
          error
        }

        ErrorCenter.on({
          group: 'maps',
          code: 'mapGeolocation',
          details: error
        })
        this.emits?.('error', errorEvent)
      }

      return undefined
    } finally {
      if (!this.isDisposed) {
        this.isLocating.value = false
      }
    }
  }

  /**
   * Mounts map view, attaches ResizeObserver, fullscreen listener, and reactive prop watchers.
   *
   * Монтирует карту, подключает ResizeObserver, слушатель полноэкранного режима и наблюдатели пропсов.
   */
  override readonly onMounted = (): void => {
    this.isDisposed = false
    this.syncResizeObserver()

    if (isDomRuntime()) {
      document.addEventListener('fullscreenchange', this.onFullscreenChange)
    }

    void this.mountView()

    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.canvasElement.value,
        (nextElement, previousElement) => {
          this.syncResizeObserver()

          if (!nextElement) {
            return
          }

          if (this.mapView.value && nextElement !== previousElement) {
            void this.reload()
          } else if (!this.mapView.value && this.status.value !== 'loading' && this.hasLocationSource()) {
            void this.mountView()
          }
        }
      )
    )
    this.registerWatch(
      watch(
        () => [
          this.props.center?.latitude,
          this.props.center?.longitude,
          this.props.modelCenter?.latitude,
          this.props.modelCenter?.longitude
        ] as const,
        () => {
          if (this.isSyncingFromView) {
            return
          }

          const nextCenter = this.props.center ?? this.props.modelCenter

          if (
            this.isValidCoordinates(nextCenter)
            && (
              nextCenter.latitude !== this.center.value?.latitude
              || nextCenter.longitude !== this.center.value?.longitude
            )
          ) {
            this.center.value = nextCenter
            this.mapView.value?.setCenter(nextCenter)

            if (!this.mapView.value && this.status.value !== 'loading' && this.canvasElement.value) {
              void this.mountView()
            }
          }
        }
      )
    )
    this.registerWatch(
      watch(
        () => [this.props.zoom, this.props.modelZoom] as const,
        ([zoomProp, modelZoomProp]) => {
          if (this.isSyncingFromView) {
            return
          }

          const incomingZoom = zoomProp ?? modelZoomProp

          if (incomingZoom !== undefined) {
            const numericZoom = this.clampZoom(resolveMapZoom(incomingZoom))

            if (numericZoom !== this.zoom.value) {
              this.zoom.value = numericZoom
              this.mapView.value?.setZoom(numericZoom)
            }
          }
        }
      )
    )
    this.registerWatch(
      watch(
        () => [this.props.mapType, this.props.modelMapType] as const,
        ([mapTypeProp, modelMapTypeProp]) => {
          const nextMapType = mapTypeProp ?? modelMapTypeProp

          if (nextMapType && nextMapType !== this.mapType.value) {
            this.mapType.value = nextMapType
            this.mapView.value?.setMapType(nextMapType)
          }
        }
      )
    )
    this.registerWatch(
      watch(
        () => this.markers()?.count.value,
        () => {
          if (
            !this.mapView.value
            && this.status.value !== 'loading'
            && this.canvasElement.value
            && this.hasLocationSource()
          ) {
            void this.mountView()
          }
        }
      )
    )
    this.registerWatch(
      watch(
        () => this.props.markers,
        () => {
          void this.markers()?.sync()
        },
        { deep: true }
      )
    )
    this.registerWatch(
      watch(
        () => [this.props.polylines, this.props.polygons, this.props.circles],
        () => {
          this.overlays()?.sync()
        },
        { deep: true }
      )
    )
    this.registerWatch(
      watch(
        () => [
          this.props.mapView,
          this.props.provider,
          this.props.providerCountryCode,
          this.props.mapId,
          this.props.theme,
          this.props.mapStyle,
          this.props.controlsMode
        ],
        () => {
          void this.reload()
        }
      )
    )
  }

  /**
   * Destroys owned map view, unsubscribes observers/listeners, and releases model helpers on unmount.
   *
   * Уничтожает экземпляр карты, отключает наблюдатели/слушатели и освобождает ресурсы при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.isDisposed = true
    this.isFullscreen.value = false
    ResizeObserverInstance.getInstance().unobserveAll(this.observedElements, this.resizeSubscriber)

    if (isDomRuntime()) {
      document.removeEventListener('fullscreenchange', this.onFullscreenChange)
    }

    this.destroyView()
    this.centerModel.destroy()
    this.zoomModel.destroy()
    this.mapTypeModel.destroy()
  }

  /**
   * Smoothly pans the map to target coordinates.
   *
   * Плавно смещает карту к целевым координатам.
   * @param nextCenter target coordinates / целевые координаты
   */
  readonly panTo = (nextCenter: MapCoordinates): void => {
    if (!this.isValidCoordinates(nextCenter)) {
      return
    }

    this.center.value = nextCenter
    this.centerModel.emit(nextCenter)
    this.mapView.value?.panTo(nextCenter)
  }

  /**
   * Tears down and re-initializes the map view instance.
   *
   * Пересоздаёт и повторно отрисовывает экземпляр карты.
   */
  readonly reload = async (): Promise<void> => {
    this.destroyView()
    await this.mountView()
  }

  /**
   * Notifies the map view that container dimensions changed.
   *
   * Уведомляет карту об изменении размеров контейнера.
   */
  readonly resize = (): void => {
    this.mapView.value?.resize()
  }

  /**
   * Toggles fullscreen display on the root map container.
   *
   * Переключает полноэкранный режим на корневом контейнере карты.
   */
  readonly toggleFullscreen = async (): Promise<void> => {
    if (!isDomRuntime() || this.isDisposed) {
      return
    }

    try {
      if (this.isFullscreen.value) {
        if (
          document.fullscreenElement === this.rootElement.value
          && document.exitFullscreen
        ) {
          await document.exitFullscreen()
        } else {
          this.setFullscreenState(false)
        }
      } else {
        const element = this.rootElement.value

        if (element && element.requestFullscreen) {
          await element.requestFullscreen()
        } else {
          this.setFullscreenState(true)
        }
      }
    } catch (error) {
      ErrorCenter.on({
        group: 'maps',
        code: 'mapFullscreen',
        details: error
      })
    }
  }

  /**
   * Increases zoom level by the specified step.
   *
   * Увеличивает масштаб на указанный шаг.
   * @param step zoom increment step / шаг увеличения
   */
  readonly zoomIn = (step: number = 1): void => {
    const safeStep = Number.isFinite(step) && step > 0 ? step : 1
    const nextZoom = this.clampZoom(this.zoom.value + safeStep)

    if (nextZoom === this.zoom.value) {
      return
    }

    if (this.mapView.value?.isReady()) {
      this.mapView.value.zoomIn(safeStep)
    }

    this.zoom.value = nextZoom
    this.zoomModel.emit(nextZoom)
    this.emits?.('zoomChange', nextZoom)
  }

  /**
   * Decreases zoom level by the specified step.
   *
   * Уменьшает масштаб на указанный шаг.
   * @param step zoom decrement step / шаг уменьшения
   */
  readonly zoomOut = (step: number = 1): void => {
    const safeStep = Number.isFinite(step) && step > 0 ? step : 1
    const nextZoom = this.clampZoom(this.zoom.value - safeStep)

    if (nextZoom === this.zoom.value) {
      return
    }

    if (this.mapView.value?.isReady()) {
      this.mapView.value.zoomOut(safeStep)
    }

    this.zoom.value = nextZoom
    this.zoomModel.emit(nextZoom)
    this.emits?.('zoomChange', nextZoom)
  }

  /**
   * Validates that a coordinate pair has finite numeric latitude and longitude.
   *
   * Проверяет, что пара координат содержит конечные числа широты и долготы.
   * @param coordinates coordinate pair to validate / проверяемые координаты
   * @returns true if coordinates are finite / true, если координаты конечны
   */
  protected isValidCoordinates(coordinates?: MapCoordinates): coordinates is MapCoordinates {
    return coordinates !== undefined
      && Number.isFinite(coordinates.latitude)
      && Number.isFinite(coordinates.longitude)
  }

  /**
   * Updates fullscreen ref and emits `fullscreenChange` when state changes.
   *
   * Обновляет состояние полноэкранного режима и эмитирует `fullscreenChange`.
   * @param nextState fullscreen boolean / флаг полноэкранного режима
   */
  protected setFullscreenState(nextState: boolean): void {
    if (this.isFullscreen.value !== nextState) {
      this.isFullscreen.value = nextState
      this.emits?.('fullscreenChange', nextState)
      this.mapView.value?.resize()
    }
  }

  /**
   * Attaches click, moveEnd, and zoomChange event listeners to the active map view.
   *
   * Подписывается на события click, moveEnd и zoomChange активного экземпляра карты.
   * @param view active map view / активный экземпляр карты
   */
  protected attachViewListeners(view: MapViewAny): void {
    this.detachViewListeners()

    this.viewUnsubscribers.push(
      view.onClick((event) => {
        this.emits?.('click', event)
      }),
      view.onMoveEnd((viewport) => {
        this.isSyncingFromView = true

        try {
          this.center.value = viewport.center
          if (Number.isFinite(viewport.zoom)) {
            this.zoom.value = viewport.zoom
          }
          this.bounds.value = viewport.bounds
          this.centerModel.emit(viewport.center)
          if (Number.isFinite(viewport.zoom)) {
            this.zoomModel.emit(viewport.zoom)
          }
        } finally {
          this.isSyncingFromView = false
        }

        this.emits?.('moveEnd', viewport)
      }),
      view.onZoomChange((nextZoom) => {
        if (!Number.isFinite(nextZoom)) {
          return
        }

        this.isSyncingFromView = true

        try {
          this.zoom.value = nextZoom
          this.zoomModel.emit(nextZoom)
        } finally {
          this.isSyncingFromView = false
        }

        this.emits?.('zoomChange', nextZoom)
      })
    )
  }

  /**
   * Clamps numeric zoom level within `[minZoom, maxZoom]`.
   *
   * Ограничивает числовой масштаб пределами `[minZoom, maxZoom]`.
   * @param value numeric zoom / числовой масштаб
   * @returns clamped zoom / ограниченный масштаб
   */
  protected clampZoom(value: number): number {
    const rawMin = this.getMinZoom()
    const rawMax = this.getMaxZoom()
    const min = Math.min(rawMin, rawMax)
    const max = Math.max(rawMin, rawMax)

    return Math.min(max, Math.max(min, value))
  }

  /**
   * Resolves explicit `props.mapView` or creates an owned instance via `useMapView`.
   *
   * Возвращает переданный `props.mapView` или создаёт собственный экземпляр через `useMapView`.
   * @param container DOM canvas container / DOM-контейнер карты
   * @returns view handle and ownership flag / экземпляр карты и флаг владения
   */
  protected createOrResolveView(container: HTMLDivElement): { view?: MapViewAny, owned: boolean } {
    if (this.props.mapView) {
      return {
        view: this.props.mapView,
        owned: false
      }
    }

    const controls: MapControlsOptions = this.props.controlsMode === 'native'
      ? (this.props.nativeControls ?? {})
      : {
          zoom: false,
          fullscreen: false,
          scale: false,
          mapType: false,
          ...(this.props.nativeControls ?? {})
        }

    const view = useMapView(container, {
      provider: this.props.provider,
      countryCode: this.props.providerCountryCode,
      mapId: this.props.mapId,
      center: this.center.value,
      zoom: this.zoom.value,
      minZoom: this.props.minZoom,
      maxZoom: this.props.maxZoom,
      mapType: this.mapType.value,
      theme: this.props.theme,
      style: this.props.mapStyle,
      interactive: this.props.interactive,
      controls,
      showMainMarker: this.props.showMainMarker,
      moveMarkerOnClick: this.props.moveMarkerOnClick
    })

    return {
      view,
      owned: true
    }
  }

  /**
   * Cleans up managed markers/overlays, listeners, and destroys owned map views.
   *
   * Очищает управляемые метки/слои, слушатели и уничтожает собственные экземпляры карты.
   */
  protected destroyView(): void {
    this.mountSequence += 1
    this.detachViewListeners()
    this.markers()?.clearRendered()
    this.overlays()?.clearRendered()

    if (this.mapView.value && this.isOwnedView) {
      this.mapView.value.destroy()
    }

    this.mapView.value = undefined
    this.isOwnedView = false
    this.isReady.value = false
    this.bounds.value = undefined
    this.errorData.value = undefined
    this.status.value = 'idle'
  }

  /**
   * Detaches all active map view listeners.
   *
   * Отписывается от всех слушателей событий карты.
   */
  protected detachViewListeners(): void {
    for (const unsubscribe of this.viewUnsubscribers) {
      unsubscribe()
    }

    this.viewUnsubscribers = []
  }

  /**
   * Resolves and renders the map view inside `canvasElement`.
   *
   * Создаёт и отрисовывает экземпляр карты внутри `canvasElement`.
   */
  protected async mountView(): Promise<void> {
    if (this.isDisposed || !isDomRuntime()) {
      return
    }

    const container = this.canvasElement.value

    if (!container || !this.hasLocationSource()) {
      return
    }

    if (!this.center.value) {
      this.center.value = this.markers()?.getFirstCoordinates()
    }

    const initialCenter = this.center.value
    const sequence = ++this.mountSequence
    this.status.value = 'loading'
    this.isReady.value = false
    this.errorData.value = undefined

    let createdView: MapViewAny | undefined
    let owned = false

    try {
      const resolved = this.createOrResolveView(container)
      createdView = resolved.view
      owned = resolved.owned

      if (!createdView) {
        this.status.value = 'idle'
        return
      }

      if (!owned && createdView.getElement() !== container) {
        await createdView.setElement(container)
      }

      if (!createdView.isReady()) {
        await createdView.render()
      }

      if (this.isDisposed || sequence !== this.mountSequence) {
        if (owned) {
          createdView.destroy()
        }
        return
      }

      if (!createdView.isReady()) {
        if (owned) {
          createdView.destroy()
        }

        const errorEvent: MapErrorEvent = {
          message: ''
        }

        this.status.value = 'error'
        this.isReady.value = false
        this.errorData.value = errorEvent
        this.emits?.('error', errorEvent)
        return
      }

      this.mapView.value = createdView
      this.isOwnedView = owned
      this.attachViewListeners(createdView)

      if (owned && this.center.value && this.center.value !== initialCenter) {
        createdView.setCenter(this.center.value)
      } else {
        const viewCenter = createdView.getCenter()
        if (viewCenter) {
          this.center.value = viewCenter
        }
      }

      const viewZoom = createdView.getZoomNumber()
      if (Number.isFinite(viewZoom)) {
        this.zoom.value = viewZoom
      }

      this.mapType.value = createdView.getMapType()
      this.bounds.value = createdView.getBounds()
      this.isReady.value = true
      this.status.value = 'ready'

      await this.markers()?.sync()
      this.overlays()?.sync()

      if (this.isDisposed || sequence !== this.mountSequence) {
        return
      }

      this.emits?.('ready', createdView)
    } catch (error) {
      if (owned && createdView && this.mapView.value !== createdView) {
        createdView.destroy()
      }

      if (this.isDisposed || sequence !== this.mountSequence) {
        return
      }

      const errorEvent: MapErrorEvent = {
        message: error instanceof Error ? error.message : String(error),
        error
      }

      this.status.value = 'error'
      this.isReady.value = false
      this.errorData.value = errorEvent

      ErrorCenter.on({
        group: 'maps',
        code: 'mapRender',
        details: error
      })
      this.emits?.('error', errorEvent)
    }
  }

  /**
   * Native `fullscreenchange` document listener.
   *
   * Нативный слушатель события `fullscreenchange` документа.
   */
  protected readonly onFullscreenChange = (): void => {
    if (!isDomRuntime() || this.isDisposed) {
      return
    }

    const active = document.fullscreenElement !== null && document.fullscreenElement === this.rootElement.value
    this.setFullscreenState(active)
  }

  /**
   * Resolves geolocation service instance for `locateUser`.
   *
   * Разрешает экземпляр сервиса геолокации для `locateUser`.
   * @param withPlacesService whether to attach places service for reverse geocoding / подключать ли сервис мест
   * @returns geolocation instance or undefined / экземпляр геолокации или undefined
   */
  protected resolveGeolocation(withPlacesService: boolean): MapGeolocationContract | undefined {
    if (this.props.geolocation) {
      return this.props.geolocation
    }

    return useMapGeolocation({
      provider: this.props.provider,
      countryCode: this.props.providerCountryCode,
      withPlacesService
    })
  }

  /**
   * Resolves initial map center coordinates from props or first marker.
   *
   * Определяет начальный центр карты из пропсов или первой метки.
   * @returns initial center coordinates or undefined / начальные координаты или undefined
   */
  protected resolveInitialCenter(): MapCoordinates | undefined {
    const candidate = this.props.center
      ?? this.props.modelCenter
      ?? this.props.markers?.[0]?.coordinates

    return this.isValidCoordinates(candidate) ? candidate : undefined
  }

  /**
   * Synchronizes ResizeObserver registration with the current `canvasElement`.
   *
   * Синхронизирует наблюдение ResizeObserver с текущим `canvasElement`.
   */
  protected syncResizeObserver(): void {
    const nextTargets = new Set<Element>()

    if (this.canvasElement.value) {
      nextTargets.add(this.canvasElement.value)
    }

    ResizeObserverInstance.getInstance().sync(
      this.observedElements,
      nextTargets,
      this.resizeSubscriber
    )
  }
}
