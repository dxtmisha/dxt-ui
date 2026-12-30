import { getCurrentInstance, shallowRef, type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { MapProvideInclude } from '../../classes/Map/MapProvideInclude'
import { TextInclude } from '../../classes/TextInclude'
import type { InputPlaceSelectEvent } from '../InputPlace'
import { MapControlsInclude } from '../MapControls'
import { MapControlScaleInclude } from '../MapControlScale'
import { MapControlSearchInclude } from '../MapControlSearch'
import { ProgressInclude } from '../Progress'
import { SkeletonInclude } from '../Skeleton'

import { MapEngine } from './MapEngine'
import { MapMarkersManager } from './MapMarkersManager'
import { MapOverlaysManager } from './MapOverlaysManager'

import type { AriaList } from '../../types/ariaTypes'
import type { MapContext, MapSlotData } from '../../types/mapTypes'
import type { MapPropsBasic } from './props'
import type {
  MapComponents,
  MapEmits,
  MapExpose,
  MapSlots
} from './types'

/**
 * Map dependency constructors type.
 *
 * Тип конструкторов зависимостей Map.
 */
export type MapConstructors = {
  /** Auto-rendered custom controls toolbar include constructor / Конструктор панели управления картой */
  controls: typeof MapControlsInclude
  /** Interactive map lifecycle engine constructor / Конструктор движка жизненного цикла карты */
  engine: typeof MapEngine
  /** Marker collection synchronizer constructor / Конструктор синхронизатора меток */
  markers: typeof MapMarkersManager
  /** Geometric overlay synchronizer constructor / Конструктор синхронизатора геометрических слоёв */
  overlays: typeof MapOverlaysManager
  /** Vue MapContext provider constructor / Конструктор провайдера контекста карты Vue */
  provide: typeof MapProvideInclude
  /** Auto-rendered scale bar control include constructor / Конструктор линейки масштаба карты */
  scaleControl: typeof MapControlScaleInclude
  /** Auto-rendered place search control include constructor / Конструктор поиска мест на карте */
  searchControl: typeof MapControlSearchInclude
  /** Skeleton loading include constructor / Конструктор подключения скелетона */
  skeleton: typeof SkeletonInclude
  /** Localized text resolver constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
}

/**
 * Master logic orchestrator for the modular interactive Map constructor (`Map`).
 * Mirrors `Chart` architecture: synchronously provides `MapContext` via Vue `provide/inject`
 * so modular `MapControls`, `MapControlZoom`, `MapControlGeolocation`, `MapControlMapType`,
 * `MapControlScale`, `MapMarker`, and `MapOverlay` constructors connect seamlessly while also
 * supporting zero-boilerplate declarative props mode.
 *
 * Главный оркестратор логики модульного конструктора интерактивной карты (`Map`).
 * Построен по аналогии с `Chart`: синхронно предоставляет `MapContext` через Vue `provide/inject`,
 * позволяя свободно комбинировать `MapControls`, `MapControlZoom`, `MapControlGeolocation`,
 * `MapControlMapType`, `MapControlScale`, `MapMarker` и `MapOverlay`, а также работать в декларативном режиме через props.
 */
export class Map extends DesignLogicAbstract<
  HTMLDivElement,
  MapComponents,
  MapEmits,
  MapSlots,
  MapPropsBasic,
  MapConstructors
> {
  /** Canvas DOM container element ref where provider MapView mounts / Ref DOM-контейнера для монтирования карты провайдера */
  readonly canvasElement = shallowRef<HTMLDivElement | undefined>()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MapConstructors> = {
    controls: {
      item: MapControlsInclude,
      canCreate: () => this.isAutoControlsShown() && Boolean(this.components?.is('mapControls')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          position: this.props.controlsPosition ?? 'topEnd',
          direction: this.props.controlsDirection ?? 'vertical',
          disabled: Boolean(this.props.disabled),
          showZoom: this.props.showZoom ?? true,
          showGeolocation: Boolean(this.props.showGeolocation),
          showMapType: Boolean(this.props.showMapType),
          showScale: false,
          showFullscreen: Boolean(this.props.showFullscreen),
          showFitMarkers: Boolean(this.props.showFitMarkers)
        })
      ]
    },
    engine: {
      item: MapEngine,
      parameters: () => [
        this.props,
        this.element,
        this.canvasElement,
        () => this.i('markers'),
        () => this.callInstance('overlays', item => item),
        this.emits
      ]
    },
    markers: {
      item: MapMarkersManager,
      parameters: () => [
        this.props,
        () => this.i('engine').mapView.value,
        this.emits
      ]
    },
    overlays: {
      item: MapOverlaysManager,
      canCreate: () => Boolean(
        this.props.polylines?.length
        || this.props.polygons?.length
        || this.props.circles?.length
      ),
      parameters: () => [
        this.props,
        () => this.i('engine').mapView.value
      ]
    },
    provide: {
      item: MapProvideInclude,
      parameters: () => [
        this.createContext()
      ]
    },
    scaleControl: {
      item: MapControlScaleInclude,
      canCreate: () => this.isAutoScaleShown() && Boolean(this.components?.is('mapControlScale')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    searchControl: {
      item: MapControlSearchInclude,
      canCreate: () => this.isAutoSearchShown() && Boolean(this.components?.is('mapControlSearch')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          disabled: Boolean(this.props.disabled),
          ...(this.props.searchPlaceholder !== undefined ? { placeholder: this.props.searchPlaceholder } : {}),
          onSelect: (event: InputPlaceSelectEvent) => {
            this.emits?.('searchSelect', event)
          }
        })
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classBackground']
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [
        this.props
      ]
    }
  }

  /**
   * Constructor for Map.
   * Synchronously instantiates `provide` during setup so descendant controls/markers/overlays
   * receive `MapContext` via `inject`, and starts the `engine` lifecycle controller.
   *
   * Конструктор для Map.
   * Синхронно инициализирует `provide` во время setup, чтобы дочерние контролы/метки/слои
   * получили `MapContext` через `inject`, и запускает контроллер жизненного цикла `engine`.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MapPropsBasic>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<MapComponents, MapPropsBasic>,
    slots?: MapSlots,
    emits?: ConstrEmit<MapEmits>,
    constructors?: Partial<MapConstructors>
  ) {
    super(props, element, naming, components, slots, emits, constructors)

    if (getCurrentInstance()) {
      this.i('provide')
    }

    this.i('engine')
  }

  /**
   * ARIA attributes for the root map region.
   *
   * ARIA-атрибуты для корневой области карты.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('region'),
      ...AriaStaticInclude.label(isFilled(this.props.ariaLabel) ? this.props.ariaLabel : this.i('text').map),
      ...AriaStaticInclude.busy(this.isLoading()),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
    }
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria,
      tabindex: this.props.disabled ? -1 : (this.props.tabindex ?? 0)
    }
  }

  /**
   * Internal dynamic CSS classes not declared in `properties.json`.
   *
   * Внутренние динамические CSS-классы, не описанные в `properties.json`.
   * @returns dynamic classes map / карта динамических классов
   */
  get classes(): ConstrClassObject {
    const engine = this.i('engine')
    const skeletonClasses = this.callInstance('skeleton', item => item.classes)

    return {
      [this.naming.getStatusClass('ready')]: engine.isReady.value,
      [this.naming.getStatusClass('loading')]: this.isLoading(),
      [this.naming.getStatusClass('error')]: this.isError(),
      [this.naming.getStatusClass('empty')]: this.isEmpty(),
      [this.naming.getStatusClass('fullscreen')]: engine.isFullscreen.value,
      [this.naming.getStatusClass('skeleton')]: this.isSkeletonActive(),
      ...(skeletonClasses ?? {})
    }
  }

  /**
   * Public exposed API returned by `MapDesign.initExpose()`.
   *
   * Публичный экспортируемый API, возвращаемый `MapDesign.initExpose()`.
   * @returns exposed object / экспортируемый объект
   */
  get expose(): MapExpose {
    const engine = this.i('engine')

    return {
      status: engine.status,
      isReady: engine.isReady,
      center: engine.center,
      zoom: engine.zoom,
      mapType: engine.mapType,
      bounds: engine.bounds,
      isFullscreen: engine.isFullscreen,
      isLocating: engine.isLocating,
      mapView: engine.mapView,
      getMapView: () => engine.mapView.value,
      zoomIn: engine.zoomIn,
      zoomOut: engine.zoomOut,
      setZoom: engine.setZoom,
      setCenter: engine.setCenter,
      setMapType: engine.setMapType,
      flyTo: engine.flyTo,
      panTo: engine.panTo,
      fitBounds: engine.fitBounds,
      fitMarkers: engine.fitMarkers,
      resize: engine.resize,
      toggleFullscreen: engine.toggleFullscreen,
      locateUser: engine.locateUser,
      reload: engine.reload
    }
  }

  /**
   * Retry button bindings rendered inside the default error state.
   *
   * Привязки кнопки повтора в стандартном состоянии ошибки.
   * @returns button bindings / привязки кнопки
   */
  get retryButtonBinds(): ConstrBind {
    return {
      type: 'button',
      label: this.i('text').retry,
      disabled: Boolean(this.props.disabled),
      onClick: () => {
        if (this.props.disabled) {
          return
        }

        void this.i('engine').reload()
      }
    }
  }

  /**
   * Unified reactive state and action bag passed to slots.
   *
   * Единый объект состояния и действий, передаваемый в слоты.
   * @returns slot data object / объект данных слотов
   */
  get slotData(): MapSlotData {
    const engine = this.i('engine')

    return {
      status: engine.status.value,
      isReady: engine.isReady.value,
      isLoading: this.isLoading(),
      isError: this.isError(),
      isEmpty: this.isEmpty(),
      isFullscreen: engine.isFullscreen.value,
      isLocating: engine.isLocating.value,
      center: engine.center.value,
      zoom: engine.zoom.value,
      minZoom: engine.getMinZoom(),
      maxZoom: engine.getMaxZoom(),
      mapType: engine.mapType.value,
      theme: this.props.theme,
      bounds: engine.bounds.value,
      error: engine.errorData.value,
      mapView: engine.mapView.value,
      zoomIn: engine.zoomIn,
      zoomOut: engine.zoomOut,
      setZoom: engine.setZoom,
      setCenter: engine.setCenter,
      setMapType: engine.setMapType,
      flyTo: engine.flyTo,
      panTo: engine.panTo,
      fitBounds: engine.fitBounds,
      fitMarkers: engine.fitMarkers,
      toggleFullscreen: engine.toggleFullscreen,
      locateUser: engine.locateUser,
      reload: engine.reload
    }
  }

  /**
   * Checks whether built-in auto `MapControls` toolbar should be rendered.
   *
   * Проверяет, нужно ли автоматически рендерить встроенную панель `MapControls`.
   * @returns true if auto controls should render / true, если нужно рендерить встроенную панель
   */
  isAutoControlsShown(): boolean {
    return (
      this.props.controlsMode !== 'native'
      && this.props.showControls !== false
      && !this.slots?.controls
      && !this.isError()
      && !this.isEmpty()
    )
  }

  /**
   * Checks whether built-in auto `MapControlScale` should be rendered.
   *
   * Проверяет, нужно ли автоматически рендерить линейку масштаба `MapControlScale`.
   * @returns true if auto scale should render / true, если нужно рендерить линейку масштаба
   */
  isAutoScaleShown(): boolean {
    return (
      this.props.controlsMode !== 'native'
      && Boolean(this.props.showScale)
      && !this.slots?.controls
      && !this.isError()
      && !this.isEmpty()
    )
  }

  /**
   * Checks whether built-in auto `MapControlSearch` should be rendered.
   *
   * Проверяет, нужно ли автоматически рендерить контрол поиска мест `MapControlSearch`.
   * @returns true if auto search control should render / true, если нужно рендерить поиск на карте
   */
  isAutoSearchShown(): boolean {
    return (
      this.props.controlsMode !== 'native'
      && Boolean(this.props.showSearch)
      && !this.slots?.controls
      && !this.isError()
      && !this.isEmpty()
    )
  }

  /**
   * Checks whether map has no location source configured.
   *
   * Проверяет, отсутствуют ли координаты и метки на карте.
   * @returns true if empty / true, если пусто
   */
  isEmpty(): boolean {
    return !this.i('engine').hasLocationSource()
  }

  /**
   * Checks whether error state is active.
   *
   * Проверяет, активно ли состояние ошибки.
   * @returns true if error / true, если ошибка
   */
  isError(): boolean {
    return Boolean(this.props.error) || this.i('engine').status.value === 'error'
  }

  /**
   * Checks whether loading state is active.
   *
   * Проверяет, активно ли состояние загрузки.
   * @returns true if loading / true, если идёт загрузка
   */
  isLoading(): boolean {
    return ProgressInclude.is(this.props) || this.i('engine').status.value === 'loading'
  }

  /**
   * Checks whether map content should render (defers until client mount when `clientOnly` is true).
   *
   * Проверяет, должно ли рендериться содержимое карты (откладывается до монтирования на клиенте при `clientOnly: true`).
   * @returns true if map should render / true, если карта должна рендериться
   */
  isRender(): boolean {
    return !this.props.clientOnly || this.isMounted.value
  }

  /**
   * Checks whether skeleton loading state is active.
   *
   * Проверяет, активен ли режим скелетона.
   * @returns true if skeleton active / true, если скелетон активен
   */
  isSkeletonActive(): boolean {
    return Boolean(this.props.isSkeleton) || this.callInstanceBoolean('skeleton', item => item.isSkeleton())
  }

  /**
   * Returns localized empty state text fallback.
   *
   * Возвращает локализованный текст пустого состояния.
   * @returns empty state text / текст пустого состояния
   */
  getEmptyText(): string {
    return this.i('text').mapEmpty ?? ''
  }

  /**
   * Returns readable error text fallback.
   *
   * Возвращает текст ошибки с локализованным значением по умолчанию.
   * @returns error message string / текст ошибки
   */
  getErrorText(): string {
    if (isFilled(this.props.errorMessage)) {
      return this.props.errorMessage
    }

    const engineMessage = this.i('engine').errorData.value?.message

    if (isFilled(engineMessage)) {
      return engineMessage
    }

    return this.i('text').mapError ?? ''
  }

  /**
   * Creates the lazy `MapContext` adapter provided to descendant controls, markers, and overlays.
   *
   * Создаёт ленивый адаптер `MapContext`, передаваемый дочерним контролам, меткам и слоям.
   * @returns MapContext implementation / реализация MapContext
   */
  protected createContext(): MapContext {
    return {
      isReady: () => this.i('engine').isReady.value,
      isDisabled: () => Boolean(this.props.disabled),
      isFullscreen: () => this.i('engine').isFullscreen.value,
      isLocating: () => this.i('engine').isLocating.value,
      hasMarkers: () => this.i('markers').hasMarkers(),
      getCenter: () => this.i('engine').center.value,
      getZoom: () => this.i('engine').zoom.value,
      getMinZoom: () => this.i('engine').getMinZoom(),
      getMaxZoom: () => this.i('engine').getMaxZoom(),
      getMapType: () => this.i('engine').mapType.value,
      getBounds: () => this.i('engine').bounds.value,
      getProvider: () => this.props.provider,
      getProviderCountryCode: () => this.props.providerCountryCode,
      getMapView: () => this.i('engine').mapView.value,
      zoomIn: step => this.i('engine').zoomIn(step),
      zoomOut: step => this.i('engine').zoomOut(step),
      setZoom: zoom => this.i('engine').setZoom(zoom),
      setCenter: center => this.i('engine').setCenter(center),
      setMapType: mapType => this.i('engine').setMapType(mapType),
      flyTo: (center, zoom) => this.i('engine').flyTo(center, zoom),
      panTo: center => this.i('engine').panTo(center),
      fitBounds: (target, padding) => this.i('engine').fitBounds(target, padding),
      fitMarkers: padding => this.i('engine').fitMarkers(padding),
      toggleFullscreen: () => this.i('engine').toggleFullscreen(),
      locateUser: (options, resolvePlace, moveMap, zoom) =>
        this.i('engine').locateUser(options, resolvePlace, moveMap, zoom),
      registerMarker: (id, marker) => this.i('markers').register(id, marker),
      unregisterMarker: (id) => {
        if (this.hasInstance('markers')) {
          this.i('markers').unregister(id)
        }
      },
      registerOverlay: overlay => this.i('overlays').register(overlay),
      unregisterOverlay: (id) => {
        if (this.hasInstance('overlays')) {
          this.i('overlays').unregister(id)
        }
      }
    }
  }
}
