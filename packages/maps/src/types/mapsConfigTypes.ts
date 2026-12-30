/// <reference types="google.maps" />

import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import type { MapGeolocation } from '../classes/abstract/MapGeolocation'
import type { PlaceAbstract } from '../classes/abstract/PlaceAbstract'
import type { AmapMapLoader } from '../classes/amap/AmapMapLoader'
import type { AmapMapView } from '../classes/amap/AmapMapView'
import type { AmapPlace } from '../classes/amap/AmapPlace'
import type { AmapPlacesService } from '../classes/amap/AmapPlacesService'
import type { BaiduMapLoader } from '../classes/baidu/BaiduMapLoader'
import type { BaiduMapView } from '../classes/baidu/BaiduMapView'
import type { BaiduPlace } from '../classes/baidu/BaiduPlace'
import type { BaiduPlacesService } from '../classes/baidu/BaiduPlacesService'
import type { GoogleMapLoader } from '../classes/google/GoogleMapLoader'
import type { GoogleMapView } from '../classes/google/GoogleMapView'
import type { GooglePlace } from '../classes/google/GooglePlace'
import type { GooglePlacesService } from '../classes/google/GooglePlacesService'
import type { GoongMapLoader } from '../classes/goong/GoongMapLoader'
import type { GoongMapView } from '../classes/goong/GoongMapView'
import type { GoongPlace } from '../classes/goong/GoongPlace'
import type { GoongPlacesService } from '../classes/goong/GoongPlacesService'
import type { MapboxMapLoader } from '../classes/mapbox/MapboxMapLoader'
import type { MapboxMapView } from '../classes/mapbox/MapboxMapView'
import type { MapboxPlace } from '../classes/mapbox/MapboxPlace'
import type { MapboxPlacesService } from '../classes/mapbox/MapboxPlacesService'
import type { OpenStreetMapLoader } from '../classes/osm/OpenStreetMapLoader'
import type { OpenStreetMapPlace } from '../classes/osm/OpenStreetMapPlace'
import type { OpenStreetMapPlacesService } from '../classes/osm/OpenStreetMapPlacesService'
import type { OpenStreetMapView } from '../classes/osm/OpenStreetMapView'
import type { TwoGisMapLoader } from '../classes/twogis/TwoGisMapLoader'
import type { TwoGisMapView } from '../classes/twogis/TwoGisMapView'
import type { TwoGisPlace } from '../classes/twogis/TwoGisPlace'
import type { TwoGisPlacesService } from '../classes/twogis/TwoGisPlacesService'
import type { VietmapMapLoader } from '../classes/vietmap/VietmapMapLoader'
import type { VietmapMapView } from '../classes/vietmap/VietmapMapView'
import type { VietmapPlace } from '../classes/vietmap/VietmapPlace'
import type { VietmapPlacesService } from '../classes/vietmap/VietmapPlacesService'
import type { YandexMapLoader } from '../classes/yandex/YandexMapLoader'
import type { YandexMapView } from '../classes/yandex/YandexMapView'
import type { YandexPlace } from '../classes/yandex/YandexPlace'
import type { YandexPlacesService } from '../classes/yandex/YandexPlacesService'
import type { AmapLoaderOptions, AmapRawPlace } from './amapTypes'
import type { BaiduMapLoaderOptions, BaiduRawPlace } from './baiduMapsTypes'
import type { GoogleMapLoaderOptions } from './googleMapsTypes'
import type { GoongMapLoaderOptions, GoongRawPlace } from './goongMapsTypes'
import type { MapboxLoaderOptions, MapboxFeature } from './mapboxTypes'
import type {
  MapBounds,
  MapCircleOptions,
  MapClickEvent,
  MapCoordinates,
  MapLoaderOptions,
  MapMarkerOptions,
  MapOverlayHandle,
  MapPadding,
  MapPolygonOptions,
  MapPolylineOptions,
  MapProvider,
  MapType,
  MapViewOptions,
  MapViewportState,
  MapZoom,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceDetailsOptions,
  PlaceNearbySearchOptions,
  PlaceReverseGeocodeOptions,
  PlaceRuleSet,
  PlaceSearchOptions,
  PlaceSuggestion
} from './mapsTypes'
import type {
  OpenStreetMapLoaderOptions,
  OpenStreetMapNominatimResult
} from './openStreetMapTypes'
import type { TwoGisCatalogItem, TwoGisLoaderOptions } from './twoGisTypes'
import type { VietmapLoaderOptions, VietmapRawPlace } from './vietmapTypes'
import type { YandexGeoObject, YandexMapLoaderOptions } from './yandexMapsTypes'

/**
 * Built-in map provider identifier accepted as enum member or string literal.
 *
 * Идентификатор встроенного провайдера карт в виде значения enum или строкового литерала.
 */
export type BuiltInMapProviderName = MapProvider | `${MapProvider}`

/**
 * Supported map provider identifier: any built-in `MapProvider` (with autocomplete) or a registered custom provider name.
 *
 * Идентификатор провайдера карт: любой встроенный `MapProvider` (с автодополнением) или имя зарегистрированного пользовательского провайдера.
 */
export type MapProviderName = BuiltInMapProviderName | (string & {})

/**
 * Options object stored for a custom map provider.
 *
 * Объект параметров подключения для пользовательского провайдера карт.
 */
export type CustomMapProviderOptions = MapLoaderOptions & Record<string, unknown>

/**
 * Mapping of ISO 3166-1 alpha-2 country codes (e.g., `'VN'`, `'RU'`, `'CN'`) to map providers
 * with an optional `'default'` fallback provider.
 *
 * Карта соответствия кодов стран ISO 3166-1 alpha-2 (например, `'VN'`, `'RU'`, `'CN'`) и провайдеров карт
 * с необязательным полем `'default'` для значения по умолчанию.
 */
export interface MapProviderByCountry {
  /** Fallback provider when the current country is not matched / Провайдер по умолчанию, если текущая страна не найдена в карте */
  readonly default?: MapProviderName
  /** Provider assigned to a specific ISO 3166-1 alpha-2 country code / Провайдер для конкретного кода страны ISO 3166-1 alpha-2 */
  readonly [countryCode: string]: MapProviderName | undefined
}

/**
 * Map provider selection: a single provider name or a country-to-provider map.
 *
 * Параметр выбора провайдера карт: одно имя провайдера или объект соответствия стран и провайдеров.
 */
export type MapProviderSelection = MapProviderName | MapProviderByCountry

/**
 * Google Maps provider configuration extending loader options with an optional default Map ID for `useMapView`.
 *
 * Конфигурация провайдера Google Maps, расширяющая параметры загрузчика необязательным Map ID по умолчанию для `useMapView`.
 */
export interface GoogleMapProviderOptions extends GoogleMapLoaderOptions {
  /**
   * Default Map ID from Google Cloud Console used by `useMapView` when not overridden per view
   *
   * Map ID по умолчанию из Google Cloud Console, используемый в `useMapView`, если не переопределён для конкретной карты
   */
  readonly mapId?: string
}

/** Registry mapping each built-in provider identifier to its provider configuration options / Реестр опций конфигурации встроенных провайдеров */
export interface MapProviderOptionsMap {
  /** Google Maps configuration options / Параметры конфигурации Google Maps */
  readonly google: GoogleMapProviderOptions
  /** OpenStreetMap configuration options / Параметры конфигурации OpenStreetMap */
  readonly openStreetMap: OpenStreetMapLoaderOptions
  /** Mapbox configuration options / Параметры конфигурации Mapbox */
  readonly mapbox: MapboxLoaderOptions
  /** Yandex Maps configuration options / Параметры конфигурации Яндекс Карт */
  readonly yandex: YandexMapLoaderOptions
  /** 2GIS configuration options / Параметры конфигурации 2GIS */
  readonly twoGis: TwoGisLoaderOptions
  /** AMap configuration options / Параметры конфигурации AMap */
  readonly amap: AmapLoaderOptions
  /** Baidu Maps configuration options / Параметры конфигурации Baidu Maps */
  readonly baidu: BaiduMapLoaderOptions
  /** Goong Maps configuration options / Параметры конфигурации Goong Maps */
  readonly goong: GoongMapLoaderOptions
  /** Vietmap configuration options / Параметры конфигурации Vietmap */
  readonly vietmap: VietmapLoaderOptions
}

/**
 * Per-provider connection and configuration options keyed by built-in `MapProvider` or custom provider name.
 *
 * Параметры подключения и настройки для встроенных (`MapProvider`) и пользовательских провайдеров карт.
 */
export type MapProvidersOptions = Partial<MapProviderOptionsMap> & {
  /** Custom provider connection options keyed by custom provider name / Параметры подключения пользовательских провайдеров по имени */
  readonly [customProvider: string]:
    | CustomMapProviderOptions
    | MapProviderOptionsMap[BuiltInMapProviderName]
    | undefined
}

/**
 * Public contract satisfied by any map SDK loader (built-in `MapLoaderAbstract` subclass or custom implementation).
 *
 * Публичный контракт загрузчика SDK карт (наследника `MapLoaderAbstract` или пользовательской реализации).
 */
export interface MapLoaderContract {
  /** Checks whether the SDK has finished loading / Проверяет, загружен ли SDK */
  isLoaded: () => boolean
  /** Returns the configured language of SDK responses / Возвращает язык ответов SDK */
  getLanguage: () => string
  /** Returns the raw loader options / Возвращает исходные параметры загрузчика */
  getOptions: () => MapLoaderOptions
  /** Returns the provider identifier / Возвращает идентификатор провайдера */
  getProvider: () => MapProviderName
  /** Returns the country used as region bias / Возвращает страну приоритета результатов */
  getRegion: () => string
  /** Clears the cached SDK reference / Сбрасывает кешированную ссылку на SDK */
  reset: () => MapLoaderContract
  /** Loads the SDK / Загружает SDK */
  load: () => Promise<unknown>
}

/**
 * Public contract satisfied by any map marker (built-in `MapMarkerAbstract` subclass or custom implementation).
 *
 * Публичный контракт метки на карте (наследника `MapMarkerAbstract` или пользовательской реализации).
 */
export interface MapMarkerContract {
  /** Checks whether the native marker is created / Проверяет, создана ли нативная метка */
  isCreated: () => boolean
  /** Returns the marker identifier / Возвращает идентификатор метки */
  getId: () => string
  /** Returns the native provider marker instance / Возвращает нативный экземпляр метки провайдера */
  getNativeMarker: () => unknown
  /** Returns a snapshot of marker options / Возвращает снимок параметров метки */
  getOptions: () => MapMarkerOptions
  /** Returns the current marker position / Возвращает текущую позицию метки */
  getPosition: () => MapCoordinates
  /** Enables or disables dragging for the marker / Включает или отключает перетаскивание метки */
  setDraggable: (draggable: boolean) => MapMarkerContract
  /** Moves the marker to a new position / Перемещает метку в новую позицию */
  setPosition: (position: MapCoordinates) => MapMarkerContract
  /** Removes the marker from the map / Удаляет метку с карты */
  remove: () => MapMarkerContract
  /** Closes the marker popup / Закрывает всплывающее окно метки */
  closePopup: () => MapMarkerContract
  /** Creates the native marker once / Однократно создаёт нативную метку */
  create: () => Promise<unknown>
  /** Subscribes to marker clicks / Подписывается на клик по метке */
  onClick: (listener: () => void) => () => void
  /** Subscribes to marker drag end events / Подписывается на завершение перетаскивания метки */
  onDragEnd: (listener: (coordinates: MapCoordinates) => void) => () => void
  /** Opens the marker popup / Открывает всплывающее окно метки */
  openPopup: () => MapMarkerContract
}

/**
 * Public contract satisfied by any interactive map view (built-in `MapViewAbstract` subclass or custom implementation).
 *
 * Публичный контракт интерактивной карты (наследника `MapViewAbstract` или пользовательской реализации).
 */
export interface MapViewContract {
  /** Checks whether the map is rendered and ready / Проверяет, готова ли карта к работе */
  isReady: () => boolean
  /** Returns the visible bounding box / Возвращает видимые границы */
  getBounds: () => MapBounds | undefined
  /** Returns the current center coordinates / Возвращает текущие координаты центра */
  getCenter: () => MapCoordinates | undefined
  /** Returns the container DOM element / Возвращает DOM-контейнер карты */
  getElement: () => HTMLElement | undefined
  /** Returns the main center marker if created / Возвращает основную метку в центре */
  getMainMarker: () => MapMarkerContract | undefined
  /** Returns the native provider map instance / Возвращает нативный экземпляр карты провайдера */
  getMap: () => unknown
  /** Returns the current base map layer type / Возвращает текущий тип базового слоя карты */
  getMapType: () => MapType
  /** Returns a marker by identifier / Возвращает метку по идентификатору */
  getMarker: (id: string) => MapMarkerContract | undefined
  /** Returns all markers attached to the map / Возвращает все метки на карте */
  getMarkers: () => MapMarkerContract[]
  /** Returns the current zoom level / Возвращает текущий уровень масштаба */
  getZoom: () => MapZoom
  /** Returns the current numeric zoom level / Возвращает текущий числовой масштаб */
  getZoomNumber: () => number
  /** Sets the map center / Устанавливает центр карты */
  setCenter: (center: MapCoordinates) => MapViewContract
  /** Moves the map into a different container element / Переносит карту в другой DOM-контейнер */
  setElement: (element?: HTMLElement) => Promise<void>
  /** Changes the base map layer type / Изменяет тип базового слоя карты */
  setMapType: (mapType: MapType) => MapViewContract
  /** Changes the zoom level / Изменяет уровень масштаба */
  setZoom: (zoom: MapZoom) => MapViewContract
  /** Draws a circle overlay / Рисует круг на карте */
  addCircle: (center: MapCoordinates, radiusMeters: number, options?: MapCircleOptions) => MapOverlayHandle | undefined
  /** Adds a marker to the map / Добавляет метку на карту */
  addMarker: (position: MapCoordinates, options?: MapMarkerOptions) => Promise<string | undefined>
  /** Draws a polygon overlay / Рисует многоугольник на карте */
  addPolygon: (points: readonly MapCoordinates[], options?: MapPolygonOptions) => MapOverlayHandle | undefined
  /** Draws a polyline overlay / Рисует линию на карте */
  addPolyline: (points: readonly MapCoordinates[], options?: MapPolylineOptions) => MapOverlayHandle | undefined
  /** Removes a circle overlay by ID / Удаляет круг по ID */
  removeCircle: (id: string) => MapViewContract
  /** Removes a marker by ID / Удаляет метку по ID */
  removeMarker: (id: string) => MapViewContract
  /** Removes a polygon overlay by ID / Удаляет многоугольник по ID */
  removePolygon: (id: string) => MapViewContract
  /** Removes a polyline overlay by ID / Удаляет линию по ID */
  removePolyline: (id: string) => MapViewContract
  /** Updates position or draggable state of a marker / Обновляет позицию или перетаскиваемость метки */
  updateMarker: (
    id: string,
    changes: {
      readonly position?: MapCoordinates
      readonly draggable?: boolean
    }
  ) => MapViewContract
  /** Removes all circles / Удаляет все круги */
  clearCircles: () => MapViewContract
  /** Removes all markers (optionally including main marker) / Удаляет все метки */
  clearMarkers: (includeMain?: boolean) => MapViewContract
  /** Removes all polygons / Удаляет все многоугольники */
  clearPolygons: () => MapViewContract
  /** Removes all polylines / Удаляет все линии */
  clearPolylines: () => MapViewContract
  /** Destroys the map instance and cleans up resources / Удаляет карту и освобождает ресурсы */
  destroy: () => MapViewContract
  /** Adjusts the viewport to enclose bounds or coordinates / Подстраивает область просмотра под границы или точки */
  fitBounds: (target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number) => MapViewContract
  /** Adjusts the viewport to show all markers / Подстраивает область просмотра под все метки */
  fitMarkers: (padding?: MapPadding | number) => MapViewContract
  /** Smoothly flies the camera to a center and optional zoom / Плавно переносит камеру */
  flyTo: (center: MapCoordinates, zoom?: MapZoom) => MapViewContract
  /** Subscribes to clicks on the map / Подписывается на клики по карте */
  onClick: (listener: (event: MapClickEvent) => void) => () => void
  /** Subscribes to viewport movement completion / Подписывается на завершение перемещения области просмотра */
  onMoveEnd: (listener: (state: MapViewportState) => void) => () => void
  /** Subscribes to zoom level changes / Подписывается на изменение масштаба */
  onZoomChange: (listener: (zoom: number) => void) => () => void
  /** Smoothly pans the map to coordinates / Плавно смещает карту к координатам */
  panTo: (center: MapCoordinates) => MapViewContract
  /** Renders the map inside the container element / Отрисовывает карту в контейнере */
  render: () => Promise<void>
  /** Notifies the map that container dimensions changed / Уведомляет карту об изменении размеров контейнера */
  resize: () => MapViewContract
  /** Increases the zoom level / Увеличивает масштаб */
  zoomIn: (step?: number) => MapViewContract
  /** Decreases the zoom level / Уменьшает масштаб */
  zoomOut: (step?: number) => MapViewContract
}

/**
 * Public contract satisfied by any places/geocoding service (built-in `PlacesServiceAbstract` subclass or custom implementation).
 *
 * Публичный контракт сервиса поиска мест и геокодирования (наследника `PlacesServiceAbstract` или пользовательской реализации).
 */
export interface PlacesServiceContract<Place extends PlaceAbstract<unknown> = PlaceAbstract<unknown>> {
  /** Loads full place details by provider identifier / Загружает полные данные о месте по ID */
  getPlaceById: (placeId: string, options?: PlaceDetailsOptions) => Promise<Place>
  /** Returns lightweight autocomplete suggestions / Возвращает подсказки автодополнения */
  autocomplete: (query: string, options?: PlaceAutocompleteOptions) => Promise<PlaceSuggestion[]>
  /** Converts an address string into coordinates / Преобразует адрес в координаты */
  geocode: (address: string, options?: PlaceAddressSearchOptions) => Promise<MapCoordinates | undefined>
  /** Finds the place located at the provided coordinates / Возвращает место по координатам */
  reverseGeocode: (coordinates: MapCoordinates, options?: PlaceReverseGeocodeOptions) => Promise<Place>
  /** Returns unique formatted addresses / Возвращает уникальные полные адреса */
  searchAddresses: (query: string, options?: PlaceAddressSearchOptions) => Promise<string[]>
  /** Returns unique city names / Возвращает уникальные названия городов */
  searchCities: (query: string, options?: PlaceSearchOptions) => Promise<string[]>
  /** Returns unique country names / Возвращает уникальные названия стран */
  searchCountries: (query: string, options?: PlaceSearchOptions) => Promise<string[]>
  /** Searches for places near coordinates / Ищет места поблизости от координат */
  searchNearby: (coordinates: MapCoordinates, options?: PlaceNearbySearchOptions) => Promise<Place[]>
  /** Searches for full places matching text input / Ищет места с полными данными по тексту */
  searchPlaces: (query: string, options?: PlaceAddressSearchOptions) => Promise<Place[]>
  /** Returns unique region names / Возвращает уникальные названия областей */
  searchRegions: (query: string, options?: PlaceSearchOptions) => Promise<string[]>
}

/**
 * Context passed to a custom provider's `createLoader` factory.
 *
 * Контекст, передаваемый в фабрику `createLoader` пользовательского провайдера.
 */
export interface MapCustomLoaderContext {
  /** Registered provider identifier / Зарегистрированный идентификатор провайдера */
  readonly provider: string
  /** Merged loader options (`loaderOptions` + custom definition `options` + `providers[provider]`) / Объединённые параметры загрузчика */
  readonly options: CustomMapProviderOptions
  /** Error reporting instance / Экземпляр центра ошибок */
  readonly errorCenter: ErrorCenterInstance
}

/**
 * Context passed to a custom provider's `createView` factory.
 *
 * Контекст, передаваемый в фабрику `createView` пользовательского провайдера.
 */
export interface MapCustomViewContext {
  /** Registered provider identifier / Зарегистрированный идентификатор провайдера */
  readonly provider: string
  /** Cached loader instance from `useMapLoader`, if a loader factory is available / Кешированный загрузчик из `useMapLoader`, если фабрика загрузчика задана */
  readonly loader?: MapLoaderAny
  /** Container DOM element / DOM-контейнер для карты */
  readonly element?: HTMLElement
  /** Merged map view options (`viewOptions` + call-site options) / Объединённые параметры отображения карты */
  readonly options: MapViewOptions
  /** Stored provider-specific options / Сохранённые параметры конкретного провайдера */
  readonly providerOptions?: CustomMapProviderOptions
  /** Original call-site hook options / Исходные параметры вызова хука */
  readonly hookOptions?: UseMapViewOptions
  /** Error reporting instance / Экземпляр центра ошибок */
  readonly errorCenter: ErrorCenterInstance
}

/**
 * Public contract satisfied by any place normalization rules controller (built-in `PlaceRules` or custom implementation).
 *
 * Публичный контракт контроллера правил нормализации мест (встроенного `PlaceRules` или пользовательской реализации).
 */
export interface PlaceRulesContract<Place extends PlaceAbstract<unknown> = PlaceAbstract<unknown>> {
  /** Returns a shallow copy of the configured rule sets / Возвращает поверхностную копию настроенных наборов правил */
  getRuleSets: () => readonly PlaceRuleSet<Place>[]
  /** Returns the requested country code plus configured secondary country codes / Возвращает запрошенный код страны и дополнительные страны */
  getSecondaryCountryCodes: (countryCode: string) => string[]
  /** Applies the first matching rule to a single place / Применяет первое подходящее правило к одному месту */
  apply: (place: Place, resolveNeutralPlace?: (place: Place) => Promise<Place>) => Promise<Place>
  /** Applies rules to a list of places and drops empty entries / Применяет правила к списку мест и отбрасывает пустые элементы */
  applyList: (places: readonly Place[], resolveNeutralPlace?: (place: Place) => Promise<Place>) => Promise<Place[]>
}

/**
 * Accepted place normalization rules input: a `PlaceRules` / `PlaceRulesContract` instance (including custom subclasses),
 * a single `PlaceRuleSet`, or an array of `PlaceRuleSet` items.
 *
 * Допустимый формат правил нормализации мест: экземпляр `PlaceRules` / `PlaceRulesContract` (включая пользовательские подклассы),
 * один набор `PlaceRuleSet` или массив наборов `PlaceRuleSet`.
 */
export type MapPlaceRulesInput
  = PlaceRulesContract<PlaceAbstract<unknown>>
    | PlaceRuleSet<PlaceAbstract<unknown>>
    | readonly PlaceRuleSet<PlaceAbstract<unknown>>[]

/**
 * Context passed to a custom provider's `createPlacesService` factory.
 *
 * Контекст, передаваемый в фабрику `createPlacesService` пользовательского провайдера.
 */
export interface MapCustomPlacesServiceContext {
  /** Registered provider identifier / Зарегистрированный идентификатор провайдера */
  readonly provider: string
  /** Cached loader instance from `useMapLoader`, if a loader factory is available / Кешированный загрузчик из `useMapLoader`, если фабрика загрузчика задана */
  readonly loader?: MapLoaderAny
  /** Active `PlaceRulesContract` instance ready to pass into a `PlacesServiceAbstract` subclass, when configured / Активный экземпляр `PlaceRulesContract` для передачи в `PlacesServiceAbstract`, если правила настроены */
  readonly rules?: PlaceRulesContract<PlaceAbstract<unknown>>
  /** Active declarative place normalization rule sets / Активные наборы правил нормализации мест */
  readonly ruleSets: readonly PlaceRuleSet<PlaceAbstract<unknown>>[]
  /** Error reporting instance / Экземпляр центра ошибок */
  readonly errorCenter: ErrorCenterInstance
}

/**
 * Custom map provider definition registered via `initMaps({ customProviders })` or `MapConfig.addCustomProvider()`.
 * Can register a brand-new provider name (e.g. `'naver'`, `'here'`) or selectively override factories of a built-in provider.
 *
 * Описание пользовательского провайдера карт, регистрируемого через `initMaps({ customProviders })` или `MapConfig.addCustomProvider()`.
 * Позволяет добавить новый провайдер (например, `'naver'`, `'here'`) или выборочно переопределить фабрики встроенного провайдера.
 */
export interface MapCustomProviderDefinition {
  /** Default connection options for this custom provider (overridden by `providers[name]`) / Параметры подключения по умолчанию для этого провайдера (перекрываются через `providers[name]`) */
  readonly options?: CustomMapProviderOptions
  /** Factory creating the provider's SDK loader instance / Фабрика создания загрузчика SDK провайдера */
  readonly createLoader?: (context: MapCustomLoaderContext) => MapLoaderContract
  /** Factory creating a provider map view instance / Фабрика создания представления карты провайдера */
  readonly createView?: (context: MapCustomViewContext) => MapViewContract
  /** Factory creating the provider's places/geocoding service instance / Фабрика создания сервиса мест и геокодирования провайдера */
  readonly createPlacesService?: (context: MapCustomPlacesServiceContext) => PlacesServiceContract
}

/** Map of custom provider names to their factory definitions / Карта имён пользовательских провайдеров и их описаний */
export type MapCustomProvidersRegistry = Readonly<Record<string, MapCustomProviderDefinition>>

/**
 * Master initialization options passed to `initMaps` and `MapConfig.set`.
 *
 * Параметры инициализации карт, передаваемые в `initMaps` и `MapConfig.set`.
 */
export interface MapsInitOptions {
  /** Active map provider (single name or country-to-provider map with optional `default`) / Активный провайдер карт (строка или карта по странам с необязательным `default`) */
  readonly provider?: MapProviderSelection
  /** Per-provider connection options (API keys, URLs, Map ID, etc.) for built-in and custom providers / Параметры подключения по провайдерам (встроенным и пользовательским) */
  readonly providers?: MapProvidersOptions
  /** Custom map provider factory definitions (new providers or overrides for built-in providers) / Пользовательские определения провайдеров карт (новые провайдеры или переопределения встроенных) */
  readonly customProviders?: MapCustomProvidersRegistry
  /** Shared base loader options applied to every provider before provider-specific overrides / Общие параметры загрузчика, применяемые ко всем провайдерам до переопределений конкретного провайдера */
  readonly loaderOptions?: MapLoaderOptions
  /** Shared default map view options merged into `useMapView` calls / Общие параметры отображения карты по умолчанию для `useMapView` */
  readonly viewOptions?: MapViewOptions
  /** Place normalization rules (`PlaceRules` instance, single `PlaceRuleSet`, or array of rule sets) applied by `useMapPlacesService` and `useMapPlaceRules` / Правила нормализации мест (экземпляр `PlaceRules`, один `PlaceRuleSet` или массив наборов) для `useMapPlacesService` и `useMapPlaceRules` */
  readonly rules?: MapPlaceRulesInput
  /** Optional custom `ErrorCenterInstance` override / Необязательный пользовательский экземпляр `ErrorCenterInstance` */
  readonly errorCenter?: ErrorCenterInstance
}

/**
 * Shared options accepted by map service hooks (`useMapLoader`, `useMapPlacesService`, `useMapGeolocation`).
 *
 * Общие параметры, принимаемые хуками сервисов карт (`useMapLoader`, `useMapPlacesService`, `useMapGeolocation`).
 */
export interface UseMapServiceOptions<Provider extends MapProviderName = MapProviderName> {
  /** Explicit provider override bypassing `MapConfig` selection / Явное переопределение провайдера в обход выбора `MapConfig` */
  readonly provider?: Provider
  /** Explicit ISO 3166-1 alpha-2 country code for provider resolution (defaults to `Geo.getCountry()`) / Явный код страны для выбора провайдера (по умолчанию `Geo.getCountry()`) */
  readonly countryCode?: string
  /** Optional custom error reporting instance / Необязательный пользовательский экземпляр центра ошибок */
  readonly errorCenter?: ErrorCenterInstance
}

/**
 * Options accepted by `useMapView`.
 *
 * Параметры, принимаемые хуком `useMapView`.
 */
export interface UseMapViewOptions<Provider extends MapProviderName = MapProviderName>
  extends MapViewOptions, UseMapServiceOptions<Provider> {
  /** Optional Google Maps Map ID override (overrides `providers.google.mapId`) / Необязательное переопределение Google Maps Map ID (перекрывает `providers.google.mapId`) */
  readonly mapId?: string
}

/**
 * Options accepted by `useMapPlacesService`.
 *
 * Параметры, принимаемые хуком `useMapPlacesService`.
 */
export interface UseMapPlacesServiceOptions<Provider extends MapProviderName = MapProviderName>
  extends UseMapServiceOptions<Provider> {
  /** Optional custom place rules (`PlaceRules` instance, single `PlaceRuleSet`, or array) overriding `MapConfig` rules / Необязательные правила мест (экземпляр `PlaceRules`, один `PlaceRuleSet` или массив), переопределяющие `MapConfig` */
  readonly rules?: MapPlaceRulesInput
}

/**
 * Options accepted by `useMapGeolocation`.
 *
 * Параметры, принимаемые хуком `useMapGeolocation`.
 */
export interface UseMapGeolocationOptions<Provider extends MapProviderName = MapProviderName>
  extends UseMapPlacesServiceOptions<Provider> {
  /**
   * Whether to attach the resolved provider's places service for `getPlace()` reverse geocoding (defaults to `true`)
   *
   * Подключать ли сервис мест выбранного провайдера для обратного геокодирования в `getPlace()` (по умолчанию `true`)
   */
  readonly withPlacesService?: boolean
}

/** Provider options type mapped by provider identifier / Тип параметров провайдера по идентификатору провайдера */
export type MapProviderOptionsByProvider<Provider extends MapProviderName>
  = Provider extends BuiltInMapProviderName ? MapProviderOptionsMap[Provider] : CustomMapProviderOptions

/** Registry mapping each built-in provider identifier to its loader options / Реестр опций загрузчика встроенных провайдеров */
export interface MapLoaderOptionsMap {
  /** Google Maps loader options / Параметры загрузчика Google Maps */
  readonly google: GoogleMapLoaderOptions
  /** OpenStreetMap loader options / Параметры загрузчика OpenStreetMap */
  readonly openStreetMap: OpenStreetMapLoaderOptions
  /** Mapbox loader options / Параметры загрузчика Mapbox */
  readonly mapbox: MapboxLoaderOptions
  /** Yandex Maps loader options / Параметры загрузчика Яндекс Карт */
  readonly yandex: YandexMapLoaderOptions
  /** 2GIS loader options / Параметры загрузчика 2GIS */
  readonly twoGis: TwoGisLoaderOptions
  /** AMap loader options / Параметры загрузчика AMap */
  readonly amap: AmapLoaderOptions
  /** Baidu Maps loader options / Параметры загрузчика Baidu Maps */
  readonly baidu: BaiduMapLoaderOptions
  /** Goong Maps loader options / Параметры загрузчика Goong Maps */
  readonly goong: GoongMapLoaderOptions
  /** Vietmap loader options / Параметры загрузчика Vietmap */
  readonly vietmap: VietmapLoaderOptions
}

/** Loader options type mapped by provider identifier / Тип параметров загрузчика по идентификатору провайдера */
export type MapLoaderOptionsByProvider<Provider extends MapProviderName>
  = Provider extends BuiltInMapProviderName ? MapLoaderOptionsMap[Provider] : CustomMapProviderOptions

/** Registry mapping each built-in provider identifier to its concrete loader class / Реестр классов загрузчиков встроенных провайдеров */
export interface MapLoaderMap {
  /** Google Maps loader class / Класс загрузчика Google Maps */
  readonly google: GoogleMapLoader
  /** OpenStreetMap loader class / Класс загрузчика OpenStreetMap */
  readonly openStreetMap: OpenStreetMapLoader
  /** Mapbox loader class / Класс загрузчика Mapbox */
  readonly mapbox: MapboxMapLoader
  /** Yandex Maps loader class / Класс загрузчика Яндекс Карт */
  readonly yandex: YandexMapLoader
  /** 2GIS loader class / Класс загрузчика 2GIS */
  readonly twoGis: TwoGisMapLoader
  /** AMap loader class / Класс загрузчика AMap */
  readonly amap: AmapMapLoader
  /** Baidu Maps loader class / Класс загрузчика Baidu Maps */
  readonly baidu: BaiduMapLoader
  /** Goong Maps loader class / Класс загрузчика Goong Maps */
  readonly goong: GoongMapLoader
  /** Vietmap loader class / Класс загрузчика Vietmap */
  readonly vietmap: VietmapMapLoader
}

/** Concrete loader class mapped by provider identifier / Конкретный класс загрузчика по идентификатору провайдера */
export type MapLoaderByProvider<Provider extends MapProviderName>
  = Provider extends BuiltInMapProviderName ? MapLoaderMap[Provider] : MapLoaderContract

/** Union of all built-in and custom map loader instances / Объединение всех встроенных и пользовательских загрузчиков карт */
export type MapLoaderAny = MapLoaderMap[MapProvider] | MapLoaderContract

/** Registry mapping each built-in provider identifier to its concrete map view class / Реестр классов карт встроенных провайдеров */
export interface MapViewMap {
  /** Google Maps view class / Класс карты Google Maps */
  readonly google: GoogleMapView
  /** OpenStreetMap view class / Класс карты OpenStreetMap */
  readonly openStreetMap: OpenStreetMapView
  /** Mapbox view class / Класс карты Mapbox */
  readonly mapbox: MapboxMapView
  /** Yandex Maps view class / Класс карты Яндекс Карт */
  readonly yandex: YandexMapView
  /** 2GIS view class / Класс карты 2GIS */
  readonly twoGis: TwoGisMapView
  /** AMap view class / Класс карты AMap */
  readonly amap: AmapMapView
  /** Baidu Maps view class / Класс карты Baidu Maps */
  readonly baidu: BaiduMapView
  /** Goong Maps view class / Класс карты Goong Maps */
  readonly goong: GoongMapView
  /** Vietmap view class / Класс карты Vietmap */
  readonly vietmap: VietmapMapView
}

/** Concrete map view class mapped by provider identifier / Конкретный класс представления карты по идентификатору провайдера */
export type MapViewByProvider<Provider extends MapProviderName>
  = Provider extends BuiltInMapProviderName ? MapViewMap[Provider] : MapViewContract

/** Union of all built-in and custom map view instances / Объединение всех встроенных и пользовательских представлений карт */
export type MapViewAny = MapViewMap[MapProvider] | MapViewContract

/** Registry mapping each built-in provider identifier to its concrete places service class / Реестр сервисов мест встроенных провайдеров */
export interface MapPlacesServiceMap {
  /** Google Maps places service class / Класс сервиса мест Google Maps */
  readonly google: GooglePlacesService
  /** OpenStreetMap places service class / Класс сервиса мест OpenStreetMap */
  readonly openStreetMap: OpenStreetMapPlacesService
  /** Mapbox places service class / Класс сервиса мест Mapbox */
  readonly mapbox: MapboxPlacesService
  /** Yandex Maps places service class / Класс сервиса мест Яндекс Карт */
  readonly yandex: YandexPlacesService
  /** 2GIS places service class / Класс сервиса мест 2GIS */
  readonly twoGis: TwoGisPlacesService
  /** AMap places service class / Класс сервиса мест AMap */
  readonly amap: AmapPlacesService
  /** Baidu Maps places service class / Класс сервиса мест Baidu Maps */
  readonly baidu: BaiduPlacesService
  /** Goong Maps places service class / Класс сервиса мест Goong Maps */
  readonly goong: GoongPlacesService
  /** Vietmap places service class / Класс сервиса мест Vietmap */
  readonly vietmap: VietmapPlacesService
}

/** Concrete places service class mapped by provider identifier / Конкретный класс сервиса мест по идентификатору провайдера */
export type MapPlacesServiceByProvider<Provider extends MapProviderName>
  = Provider extends BuiltInMapProviderName ? MapPlacesServiceMap[Provider] : PlacesServiceContract

/** Union of all built-in and custom places service instances / Объединение всех встроенных и пользовательских сервисов мест */
export type MapPlacesServiceAny = MapPlacesServiceMap[MapProvider] | PlacesServiceContract

/** Registry mapping each built-in provider identifier to its concrete place class / Реестр моделей мест встроенных провайдеров */
export interface MapPlaceMap {
  /** Google Maps place class / Класс места Google Maps */
  readonly google: GooglePlace
  /** OpenStreetMap place class / Класс места OpenStreetMap */
  readonly openStreetMap: OpenStreetMapPlace
  /** Mapbox place class / Класс места Mapbox */
  readonly mapbox: MapboxPlace
  /** Yandex Maps place class / Класс места Яндекс Карт */
  readonly yandex: YandexPlace
  /** 2GIS place class / Класс места 2GIS */
  readonly twoGis: TwoGisPlace
  /** AMap place class / Класс места AMap */
  readonly amap: AmapPlace
  /** Baidu Maps place class / Класс места Baidu Maps */
  readonly baidu: BaiduPlace
  /** Goong Maps place class / Класс места Goong Maps */
  readonly goong: GoongPlace
  /** Vietmap place class / Класс места Vietmap */
  readonly vietmap: VietmapPlace
}

/** Concrete place class mapped by provider identifier / Конкретный класс модели места по идентификатору провайдера */
export type MapPlaceByProvider<Provider extends MapProviderName>
  = Provider extends BuiltInMapProviderName ? MapPlaceMap[Provider] : PlaceAbstract<unknown>

/** Union of all built-in and custom place instances / Объединение всех встроенных и пользовательских моделей мест */
export type MapPlaceAny = MapPlaceMap[MapProvider] | PlaceAbstract<unknown>

/** Registry mapping each built-in provider identifier to its concrete geolocation class / Реестр классов геолокации встроенных провайдеров */
export interface MapGeolocationMap {
  /** Google Maps geolocation class / Класс геолокации Google Maps */
  readonly google: MapGeolocation<google.maps.places.Place, GooglePlace>
  /** OpenStreetMap geolocation class / Класс геолокации OpenStreetMap */
  readonly openStreetMap: MapGeolocation<OpenStreetMapNominatimResult, OpenStreetMapPlace>
  /** Mapbox geolocation class / Класс геолокации Mapbox */
  readonly mapbox: MapGeolocation<MapboxFeature, MapboxPlace>
  /** Yandex Maps geolocation class / Класс геолокации Яндекс Карт */
  readonly yandex: MapGeolocation<YandexGeoObject, YandexPlace>
  /** 2GIS geolocation class / Класс геолокации 2GIS */
  readonly twoGis: MapGeolocation<TwoGisCatalogItem, TwoGisPlace>
  /** AMap geolocation class / Класс геолокации AMap */
  readonly amap: MapGeolocation<AmapRawPlace, AmapPlace>
  /** Baidu Maps geolocation class / Класс геолокации Baidu Maps */
  readonly baidu: MapGeolocation<BaiduRawPlace, BaiduPlace>
  /** Goong Maps geolocation class / Класс геолокации Goong Maps */
  readonly goong: MapGeolocation<GoongRawPlace, GoongPlace>
  /** Vietmap geolocation class / Класс геолокации Vietmap */
  readonly vietmap: MapGeolocation<VietmapRawPlace, VietmapPlace>
}

/** Concrete geolocation class mapped by provider identifier / Конкретный класс геолокации по идентификатору провайдера */
export type MapGeolocationByProvider<Provider extends MapProviderName>
  = Provider extends BuiltInMapProviderName ? MapGeolocationMap[Provider] : MapGeolocation<unknown, PlaceAbstract<unknown>>

/** Union of all built-in and custom geolocation instances / Объединение всех встроенных и пользовательских экземпляров геолокации */
export type MapGeolocationAny = MapGeolocationMap[MapProvider] | MapGeolocation<unknown, PlaceAbstract<unknown>>
