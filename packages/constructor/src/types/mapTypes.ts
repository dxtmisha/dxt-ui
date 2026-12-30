import type { InjectionKey } from 'vue'
import type {
  MapBounds,
  MapCircleOptions,
  MapCoordinates,
  MapGeolocationOptions,
  MapMarkerIcon,
  MapPadding,
  MapPlaceData,
  MapPolygonOptions,
  MapPolylineOptions,
  MapProviderName,
  MapTheme,
  MapType,
  MapViewAny,
  MapZoom,
  PlaceAbstract
} from '@dxtmisha/maps'

/**
 * Corner placement of map control containers /
 * Угловое расположение контейнеров элементов управления картой
 */
export type MapControlPosition = 'topStart' | 'topEnd' | 'bottomStart' | 'bottomEnd'

/**
 * Layout direction of controls inside a MapControls bar /
 * Направление размещения элементов управления внутри панели MapControls
 */
export type MapControlDirection = 'vertical' | 'horizontal'

/**
 * Distance measurement system used by the map scale bar /
 * Система единиц измерения расстояния для линейки масштаба карты
 */
export type MapScaleUnit = 'metric' | 'imperial'

/**
 * Supported geometric overlay types rendered on the map /
 * Поддерживаемые типы геометрических слоёв на карте
 */
export type MapOverlayType = 'polyline' | 'polygon' | 'circle'

/**
 * Lifecycle status of the interactive map view /
 * Статус жизненного цикла интерактивной карты
 */
export type MapStatus = 'idle' | 'loading' | 'ready' | 'error'

/**
 * Controls rendering mode for Map ('custom' hides native provider chrome; 'native' preserves provider controls) /
 * Режим отображения элементов управления карты ('custom' скрывает нативные контролы провайдера; 'native' оставляет их)
 */
export type MapControlsMode = 'custom' | 'native'

/**
 * Declarative marker definition passed via props or registered by MapMarker /
 * Декларативное описание метки, передаваемое через props или регистрируемое через MapMarker
 */
export type MapMarkerItem = {
  /** Stable marker identifier / Постоянный идентификатор метки */
  readonly id?: string
  /** Geographic coordinates of the marker / Географические координаты метки */
  readonly coordinates: MapCoordinates
  /** Tooltip or accessible title / Подсказка или доступный заголовок */
  readonly title?: string
  /** Popup description text / Текст описания во всплывающем окне */
  readonly description?: string
  /** Short label rendered on the marker / Короткая подпись на метке */
  readonly label?: string
  /** Custom marker icon configuration / Параметры пользовательской иконки метки */
  readonly icon?: MapMarkerIcon
  /** Accent color of the default marker / Основной цвет метки по умолчанию */
  readonly color?: string
  /** Whether the marker can be dragged / Можно ли перетаскивать метку */
  readonly draggable?: boolean
  /** Stacking order / Порядок наложения */
  readonly zIndex?: number
  /** Whether to open the marker popup automatically / Открывать ли всплывающее окно метки автоматически */
  readonly openPopup?: boolean
  /** Click callback / Обработчик клика */
  readonly onClick?: () => void
  /** Drag end callback / Обработчик завершения перетаскивания */
  readonly onDragEnd?: (coordinates: MapCoordinates) => void
}

/**
 * Declarative polyline overlay definition /
 * Декларативное описание линейного слоя (полилинии)
 */
export type MapPolylineItem = MapPolylineOptions & {
  /** Ordered vertex coordinates / Упорядоченные координаты вершин */
  readonly points: readonly MapCoordinates[]
}

/**
 * Declarative polygon overlay definition /
 * Декларативное описание полигонального слоя
 */
export type MapPolygonItem = MapPolygonOptions & {
  /** Ordered ring vertex coordinates / Упорядоченные координаты вершин контура */
  readonly points: readonly MapCoordinates[]
}

/**
 * Declarative circle overlay definition /
 * Декларативное описание кругового слоя
 */
export type MapCircleItem = MapCircleOptions & {
  /** Center coordinates of the circle / Координаты центра круга */
  readonly center: MapCoordinates
  /** Circle radius in meters / Радиус круга в метрах */
  readonly radius: number
}

/**
 * Unified declarative overlay registration payload sent by MapOverlay to parent Map /
 * Унифицированные данные регистрации слоя, передаваемые MapOverlay в родительский Map
 */
export type MapOverlayItem
  = ({
    /** Overlay geometry type / Тип геометрии слоя */
    readonly type: 'polyline'
    /** Unique overlay identifier / Уникальный идентификатор слоя */
    readonly id: string
    /** Ordered vertex coordinates / Упорядоченные координаты вершин */
    readonly points: readonly MapCoordinates[]
  } & Omit<MapPolylineOptions, 'id'>)
  | ({
    /** Overlay geometry type / Тип геометрии слоя */
    readonly type: 'polygon'
    /** Unique overlay identifier / Уникальный идентификатор слоя */
    readonly id: string
    /** Ordered ring vertex coordinates / Упорядоченные координаты вершин контура */
    readonly points: readonly MapCoordinates[]
  } & Omit<MapPolygonOptions, 'id'>)
  | ({
    /** Overlay geometry type / Тип геометрии слоя */
    readonly type: 'circle'
    /** Unique overlay identifier / Уникальный идентификатор слоя */
    readonly id: string
    /** Center coordinates / Координаты центра */
    readonly center: MapCoordinates
    /** Circle radius in meters / Радиус круга в метрах */
    readonly radius: number
  } & Omit<MapCircleOptions, 'id'>)

/**
 * Event payload emitted when a map marker is clicked or dragged /
 * Данные события клика или перетаскивания метки карты
 */
export type MapMarkerEvent = {
  /** Marker identifier / Идентификатор метки */
  readonly id: string
  /** Current marker coordinates / Текущие координаты метки */
  readonly coordinates: MapCoordinates
  /** Source declarative marker definition if available / Исходное описание метки, если доступно */
  readonly marker?: MapMarkerItem
}

/**
 * Public structural geolocation service contract satisfied by `MapGeolocation` and custom implementations /
 * Публичный структурный контракт сервиса геолокации, совместимый с `MapGeolocation` и пользовательскими реализациями
 */
export type MapGeolocationContract = {
  /** Checks whether browser geolocation API is supported / Проверяет доступность Geolocation API */
  readonly isSupported?: () => boolean
  /** Returns current user coordinates / Возвращает текущие координаты пользователя */
  readonly getCoordinates: (options?: MapGeolocationOptions) => Promise<MapCoordinates | undefined>
  /** Returns reverse-geocoded place at user position / Возвращает место по текущей позиции пользователя */
  readonly getPlace: (options?: MapGeolocationOptions) => Promise<PlaceAbstract<unknown> | undefined>
}

/**
 * Event payload emitted when user geolocation succeeds /
 * Данные события успешного определения геолокации пользователя
 */
export type MapGeolocationEvent = {
  /** Resolved geographic coordinates / Определённые географические координаты */
  readonly coordinates: MapCoordinates
  /** Live place model returned by reverse geocoding when enabled / Модель места из обратного геокодирования при включённой опции */
  readonly place?: PlaceAbstract<unknown>
  /** Serializable place snapshot when reverse geocoding succeeded / Сериализуемый снимок данных о месте */
  readonly data?: MapPlaceData
}

/**
 * Error event payload emitted by map components /
 * Данные события ошибки компонентов карты
 */
export type MapErrorEvent = {
  /** Human-readable error message / Читаемое сообщение об ошибке */
  readonly message: string
  /** Original error object / Исходный объект ошибки */
  readonly error?: unknown
}

/**
 * Computed scale bar dimensions and formatted label /
 * Вычисленные размеры и отформатированная подпись линейки масштаба
 */
export type MapScaleBarResult = {
  /** Ground distance represented by the bar in meters / Реальное расстояние на местности в метрах */
  readonly meters: number
  /** Rendered width of the scale bar in pixels / Отображаемая ширина линейки в пикселях */
  readonly widthPixels: number
  /** Locale-formatted distance label / Локализованная подпись расстояния */
  readonly label: string
}

/**
 * Unified reactive state and imperative action bag passed to Map slots /
 * Единый объект реактивного состояния и действий, передаваемый в слоты Map
 */
export type MapSlotData = {
  /** Current lifecycle status / Текущий статус жизненного цикла */
  readonly status: MapStatus
  /** Whether the map view is ready / Готова ли карта к работе */
  readonly isReady: boolean
  /** Whether the map is currently loading / Загружается ли карта */
  readonly isLoading: boolean
  /** Whether the map is in error state / Находится ли карта в состоянии ошибки */
  readonly isError: boolean
  /** Whether map coordinates are absent / Отсутствуют ли координаты карты */
  readonly isEmpty: boolean
  /** Whether fullscreen mode is active / Активен ли полноэкранный режим */
  readonly isFullscreen: boolean
  /** Whether geolocation lookup is running / Выполняется ли определение геолокации */
  readonly isLocating: boolean
  /** Current center coordinates / Текущие координаты центра */
  readonly center?: MapCoordinates
  /** Current numeric zoom level / Текущий числовой масштаб */
  readonly zoom: number
  /** Minimum allowed zoom level / Минимальный масштаб */
  readonly minZoom: number
  /** Maximum allowed zoom level / Максимальный масштаб */
  readonly maxZoom: number
  /** Current base map layer type / Текущий тип базового слоя карты */
  readonly mapType: MapType
  /** Current visual theme / Текущая визуальная тема */
  readonly theme?: MapTheme
  /** Current visible bounds if available / Текущие видимые границы, если доступны */
  readonly bounds?: MapBounds
  /** Active error payload if failed / Данные ошибки при сбое */
  readonly error?: MapErrorEvent
  /** Underlying map view instance when ready / Экземпляр карты провайдера при готовности */
  readonly mapView?: MapViewAny
  /** Increases zoom level / Увеличивает масштаб */
  readonly zoomIn: (step?: number) => void
  /** Decreases zoom level / Уменьшает масштаб */
  readonly zoomOut: (step?: number) => void
  /** Sets zoom level / Устанавливает масштаб */
  readonly setZoom: (zoom: MapZoom) => void
  /** Sets center coordinates / Устанавливает центр карты */
  readonly setCenter: (center: MapCoordinates) => void
  /** Changes base layer type / Изменяет тип базового слоя */
  readonly setMapType: (mapType: MapType) => void
  /** Smoothly flies camera to target / Плавно переносит камеру к точке */
  readonly flyTo: (center: MapCoordinates, zoom?: MapZoom) => void
  /** Smoothly pans map to coordinates / Плавно смещает карту к координатам */
  readonly panTo: (center: MapCoordinates) => void
  /** Fits viewport to bounds or points / Подстраивает область просмотра под границы или точки */
  readonly fitBounds: (target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number) => void
  /** Fits viewport to all markers / Подстраивает область просмотра под все метки */
  readonly fitMarkers: (padding?: MapPadding | number) => void
  /** Toggles fullscreen mode / Переключает полноэкранный режим */
  readonly toggleFullscreen: () => Promise<void>
  /** Locates current user position and optionally moves map / Определяет текущее местоположение пользователя */
  readonly locateUser: (options?: MapGeolocationOptions, resolvePlace?: boolean, moveMap?: boolean, zoom?: MapZoom) => Promise<MapGeolocationEvent | undefined>
  /** Reloads the map instance / Перезагружает экземпляр карты */
  readonly reload: () => Promise<void>
}

/**
 * Reactive context provided by master Map to descendant MapControls, MapControl*, MapMarker, and MapOverlay constructors via Vue provide/inject /
 * Реактивный контекст, предоставляемый главным Map дочерним конструкторам MapControls, MapControl*, MapMarker и MapOverlay через Vue provide/inject
 */
export type MapContext = {
  /** Checks whether the map is ready / Проверяет, готова ли карта */
  isReady(): boolean
  /** Checks whether the map is disabled / Проверяет, отключена ли карта */
  isDisabled(): boolean
  /** Checks whether fullscreen mode is active / Проверяет, активен ли полноэкранный режим */
  isFullscreen(): boolean
  /** Checks whether user geolocation is currently resolving / Проверяет, выполняется ли определение геолокации */
  isLocating(): boolean
  /** Checks whether any markers exist on the map / Проверяет, есть ли на карте метки */
  hasMarkers(): boolean
  /** Returns current center coordinates / Возвращает текущие координаты центра */
  getCenter(): MapCoordinates | undefined
  /** Returns current numeric zoom level / Возвращает текущий числовой масштаб */
  getZoom(): number
  /** Returns minimum allowed zoom level / Возвращает минимальный масштаб */
  getMinZoom(): number
  /** Returns maximum allowed zoom level / Возвращает максимальный масштаб */
  getMaxZoom(): number
  /** Returns active base map layer type / Возвращает текущий тип базового слоя карты */
  getMapType(): MapType
  /** Returns active visible bounds / Возвращает текущие видимые границы */
  getBounds(): MapBounds | undefined
  /** Returns configured provider override / Возвращает переопределение провайдера */
  getProvider(): MapProviderName | undefined
  /** Returns configured provider country code / Возвращает код страны для выбора провайдера */
  getProviderCountryCode(): string | undefined
  /** Returns active underlying map view instance / Возвращает активный экземпляр карты */
  getMapView(): MapViewAny | undefined
  /** Increases zoom level / Увеличивает масштаб */
  zoomIn(step?: number): void
  /** Decreases zoom level / Уменьшает масштаб */
  zoomOut(step?: number): void
  /** Sets zoom level / Устанавливает масштаб */
  setZoom(zoom: MapZoom): void
  /** Sets center coordinates / Устанавливает центр карты */
  setCenter(center: MapCoordinates): void
  /** Changes base map layer type / Изменяет тип базового слоя */
  setMapType(mapType: MapType): void
  /** Smoothly flies camera to coordinates / Плавно переносит камеру */
  flyTo(center: MapCoordinates, zoom?: MapZoom): void
  /** Smoothly pans map to coordinates / Плавно смещает карту */
  panTo(center: MapCoordinates): void
  /** Fits viewport to bounds or coordinates / Подстраивает область просмотра под границы или точки */
  fitBounds(target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number): void
  /** Fits viewport to all markers / Подстраивает область просмотра под все метки */
  fitMarkers(padding?: MapPadding | number): void
  /** Toggles fullscreen mode / Переключает полноэкранный режим */
  toggleFullscreen(): Promise<void>
  /** Locates current user position and optionally moves map / Определяет текущее местоположение пользователя */
  locateUser(options?: MapGeolocationOptions, resolvePlace?: boolean, moveMap?: boolean, zoom?: MapZoom): Promise<MapGeolocationEvent | undefined>
  /** Registers or updates a slot-composed marker / Регистрирует или обновляет вложенную метку */
  registerMarker(id: string, marker: MapMarkerItem): void
  /** Unregisters a slot-composed marker / Удаляет регистрацию вложенной метки */
  unregisterMarker(id: string): void
  /** Registers or updates a slot-composed overlay / Регистрирует или обновляет вложенный слой */
  registerOverlay(overlay: MapOverlayItem): void
  /** Unregisters a slot-composed overlay / Удаляет регистрацию вложенного слоя */
  unregisterOverlay(id: string): void
}

/**
 * Vue injection key for shared MapContext /
 * Ключ инъекции Vue для общего контекста MapContext
 */
export const MAP_CONTEXT_KEY: InjectionKey<MapContext> = /* #__PURE__ */ Symbol.for('__ui:map-context__')
