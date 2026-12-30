/** Supported map providers / Поддерживаемые провайдеры карт */
export enum MapProvider {
  google = 'google',
  openStreetMap = 'openStreetMap',
  mapbox = 'mapbox',
  yandex = 'yandex',
  twoGis = 'twoGis',
  amap = 'amap',
  baidu = 'baidu',
  goong = 'goong',
  vietmap = 'vietmap'
}

/** Geographic coordinate reference system / Система географических координат */
export type MapCoordinateSystem = 'wgs84' | 'gcj02' | 'bd09'

/** Geographic coordinates in degrees / Географические координаты в градусах */
export interface MapCoordinates {
  readonly latitude: number
  readonly longitude: number
}

/** Rectangular geographic bounding box / Прямоугольная географическая область */
export interface MapBounds {
  readonly northeast: MapCoordinates
  readonly southwest: MapCoordinates
}

/** Viewport padding in pixels / Отступы области просмотра в пикселях */
export interface MapPadding {
  readonly top?: number
  readonly right?: number
  readonly bottom?: number
  readonly left?: number
}

/** Semantic level of detail of a map view / Семантический уровень детализации карты */
export enum MapZoomLevel {
  world = 'world',
  continent = 'continent',
  country = 'country',
  region = 'region',
  city = 'city',
  district = 'district',
  street = 'street',
  building = 'building'
}

/** Zoom level as semantic preset or numeric value / Уровень масштаба в виде пресета или числа */
export type MapZoom = MapZoomLevel | number

/** Base layer type of a map / Тип базового слоя карты */
export type MapType = 'roadmap' | 'satellite' | 'hybrid' | 'terrain'

/** Visual color theme of a map / Визуальная тема карты */
export type MapTheme = 'light' | 'dark'

/** Kind of geographic entity to search for / Тип искомого географического объекта */
export type PlaceType =
  | 'country'
  | 'region'
  | 'city'
  | 'district'
  | 'street'
  | 'address'
  | 'pointOfInterest'

/** Map SDK connection options / Параметры подключения SDK карт */
export interface MapLoaderOptions {
  /** API key / Ключ API */
  readonly apiKey?: string
  /** Language code, defaults to the current one / Код языка, по умолчанию текущий */
  readonly language?: string
  /** Country code used as region bias, defaults to the current one / Код страны для приоритета результатов, по умолчанию текущий */
  readonly region?: string
  /** SDK version channel / Канал версии SDK */
  readonly version?: string
  /** Custom SDK script URL / Пользовательский URL скрипта SDK */
  readonly scriptUrl?: string
  /** Custom SDK stylesheet URL / Пользовательский URL стилей SDK */
  readonly styleUrl?: string
  /** Loading timeout in milliseconds / Таймаут загрузки в миллисекундах */
  readonly timeout?: number
  /** CSP nonce attribute for dynamically inserted tags / Атрибут nonce для CSP при загрузке тегов */
  readonly nonce?: string
}

/** Options for loading an external script or stylesheet / Параметры загрузки внешнего скрипта или стиля */
export interface MapScriptLoadOptions {
  /** Loading timeout in milliseconds / Таймаут загрузки в миллисекундах */
  readonly timeout?: number
  /** CSP nonce attribute / Атрибут nonce для CSP */
  readonly nonce?: string
  /** Load script asynchronously / Загружать скрипт асинхронно */
  readonly async?: boolean
}

/** Map UI controls visibility options / Параметры отображения элементов управления картой */
export interface MapControlsOptions {
  /** Zoom buttons control / Кнопки масштабирования */
  readonly zoom?: boolean
  /** Fullscreen toggle control / Кнопка полноэкранного режима */
  readonly fullscreen?: boolean
  /** Scale bar control / Шкала масштаба */
  readonly scale?: boolean
  /** Map type switcher control / Переключатель типа карты */
  readonly mapType?: boolean
}

/** Options of a map view / Параметры отображения карты */
export interface MapViewOptions {
  /** Initial center / Начальный центр */
  readonly center?: MapCoordinates
  /** Initial zoom level / Начальный масштаб */
  readonly zoom?: MapZoom
  /** Minimum allowed zoom level / Минимально допустимый масштаб */
  readonly minZoom?: number
  /** Maximum allowed zoom level / Максимально допустимый масштаб */
  readonly maxZoom?: number
  /** Base map layer type / Тип базового слоя карты */
  readonly mapType?: MapType
  /** Visual color theme / Визуальная тема */
  readonly theme?: MapTheme
  /** Custom provider style URL or identifier / Пользовательский URL или идентификатор стиля провайдера */
  readonly style?: string
  /** Whether user pan and zoom interactions are enabled / Разрешено ли перемещение и масштабирование пользователем */
  readonly interactive?: boolean
  /** Visibility of built-in map controls / Видимость встроенных элементов управления */
  readonly controls?: MapControlsOptions
  /** Whether to create the main marker at the center / Создавать ли основную метку в центре */
  readonly showMainMarker?: boolean
  /** Whether a click moves the main marker / Перемещает ли клик основную метку */
  readonly moveMarkerOnClick?: boolean
}

/** Snapshot of the current map viewport state / Снимок текущего состояния области просмотра карты */
export interface MapViewportState {
  /** Center coordinates / Координаты центра */
  readonly center: MapCoordinates
  /** Numeric zoom level / Числовой уровень масштаба */
  readonly zoom: number
  /** Visible bounding box, if available / Видимая область, если доступна */
  readonly bounds?: MapBounds
}

/** Payload of a map click event / Данные события клика по карте */
export interface MapClickEvent {
  /** Clicked coordinates / Координаты клика */
  readonly coordinates: MapCoordinates
}

/** Custom icon configuration for a marker / Параметры пользовательской иконки метки */
export interface MapMarkerIcon {
  /** Icon image URL / URL изображения иконки */
  readonly url: string
  /** Width in pixels / Ширина в пикселях */
  readonly width?: number
  /** Height in pixels / Высота в пикселях */
  readonly height?: number
  /** Horizontal anchor offset in pixels / Горизонтальное смещение якоря в пикселях */
  readonly anchorX?: number
  /** Vertical anchor offset in pixels / Вертикальное смещение якоря в пикселях */
  readonly anchorY?: number
}

/** Options of a marker / Параметры метки */
export interface MapMarkerOptions {
  /** Stable identifier of the marker / Постоянный идентификатор метки */
  readonly id?: string
  /** Tooltip or accessible title / Подсказка или доступный заголовок */
  readonly title?: string
  /** Plain text popup description / Текстовое описание во всплывающем окне */
  readonly description?: string
  /** Short text label rendered on the marker / Короткая текстовая подпись на метке */
  readonly label?: string
  /** Custom icon / Пользовательская иконка */
  readonly icon?: MapMarkerIcon
  /** Accent color of the default marker / Основной цвет метки по умолчанию */
  readonly color?: string
  /** Whether the marker can be dragged / Можно ли перетаскивать метку */
  readonly draggable?: boolean
  /** Stacking order / Порядок наложения */
  readonly zIndex?: number
  /** Click callback / Обработчик клика */
  readonly onClick?: () => void
  /** Drag end callback / Обработчик завершения перетаскивания */
  readonly onDragEnd?: (coordinates: MapCoordinates) => void
}

/** Options of a polyline overlay / Параметры линии на карте */
export interface MapPolylineOptions {
  /** Optional identifier / Необязательный идентификатор */
  readonly id?: string
  /** Stroke color / Цвет линии */
  readonly color?: string
  /** Stroke width in pixels / Толщина линии в пикселях */
  readonly weight?: number
  /** Stroke opacity from 0 to 1 / Прозрачность линии от 0 до 1 */
  readonly opacity?: number
  /** Draw as dashed line / Рисовать пунктирной линией */
  readonly dashed?: boolean
}

/** Options of a polygon overlay / Параметры многоугольника на карте */
export interface MapPolygonOptions {
  /** Optional identifier / Необязательный идентификатор */
  readonly id?: string
  /** Stroke color / Цвет границы */
  readonly strokeColor?: string
  /** Stroke width in pixels / Толщина границы в пикселях */
  readonly strokeWeight?: number
  /** Stroke opacity from 0 to 1 / Прозрачность границы от 0 до 1 */
  readonly strokeOpacity?: number
  /** Fill color / Цвет заливки */
  readonly fillColor?: string
  /** Fill opacity from 0 to 1 / Прозрачность заливки от 0 до 1 */
  readonly fillOpacity?: number
}

/** Options of a circle overlay / Параметры круга на карте */
export interface MapCircleOptions {
  /** Optional identifier / Необязательный идентификатор */
  readonly id?: string
  /** Stroke color / Цвет границы */
  readonly strokeColor?: string
  /** Stroke width in pixels / Толщина границы в пикселях */
  readonly strokeWeight?: number
  /** Stroke opacity from 0 to 1 / Прозрачность границы от 0 до 1 */
  readonly strokeOpacity?: number
  /** Fill color / Цвет заливки */
  readonly fillColor?: string
  /** Fill opacity from 0 to 1 / Прозрачность заливки от 0 до 1 */
  readonly fillOpacity?: number
}

/** Handle representing a rendered map overlay / Дескриптор добавленного слоя на карте */
export interface MapOverlayHandle {
  /** Overlay identifier / Идентификатор слоя */
  readonly id: string
  /** Removes the overlay from the map / Удаляет слой с карты */
  remove: () => void
}

/** Plain serializable snapshot of place data / Плоский сериализуемый снимок данных о месте */
export interface MapPlaceData {
  readonly id: string
  readonly name: string
  readonly formattedAddress: string
  readonly country: string
  readonly countryCode: string
  readonly region: string
  readonly city: string
  readonly district: string
  readonly street: string
  readonly houseNumber: string
  readonly postalCode: string
  readonly coordinates?: MapCoordinates
  readonly bounds?: MapBounds
  readonly types: readonly string[]
}

/** Lightweight autocomplete suggestion / Лёгкая подсказка автодополнения */
export interface PlaceSuggestion {
  /** Provider place identifier / Идентификатор места у провайдера */
  readonly id: string
  /** Primary display text / Основной текст */
  readonly title: string
  /** Secondary display text / Вторичный текст */
  readonly subtitle: string
  /** Combined display text / Полный текст подсказки */
  readonly fullText: string
  /** Entity types reported by the provider / Типы объекта от провайдера */
  readonly types?: readonly string[]
  /** Coordinates when provided in suggestions / Координаты, если провайдер их возвращает */
  readonly coordinates?: MapCoordinates
}

/** Options of a search by country, region or city / Параметры поиска стран, областей и городов */
export interface PlaceSearchOptions {
  /** Restricts results to a country (ISO 3166-1 alpha-2) / Ограничивает результаты страной */
  readonly countryCode?: string
  /** Asks the provider only for entities of the searched kind / Запрашивать только объекты искомого типа */
  readonly strict?: boolean
  /** Maximum number of results / Максимальное число результатов */
  readonly limit?: number
  /** Response language override / Переопределение языка ответа */
  readonly language?: string
  /** Reference point for biasing results / Точка для приоритета результатов */
  readonly near?: MapCoordinates
  /** Search radius in meters around near / Радиус поиска в метрах вокруг точки near */
  readonly radius?: number
  /** Bounding box filter / Фильтр по прямоугольной области */
  readonly bounds?: MapBounds
}

/** Options of a search by address / Параметры поиска по адресу */
export interface PlaceAddressSearchOptions {
  /** Restricts results to a country (ISO 3166-1 alpha-2) / Ограничивает результаты страной */
  readonly countryCode?: string
  /** City name that narrows the search / Название города для уточнения поиска */
  readonly city?: string
  /** Maximum number of results / Максимальное число результатов */
  readonly limit?: number
  /** Response language override / Переопределение языка ответа */
  readonly language?: string
  /** Reference point for biasing results / Точка для приоритета результатов */
  readonly near?: MapCoordinates
  /** Search radius in meters around near / Радиус поиска в метрах вокруг точки near */
  readonly radius?: number
  /** Bounding box filter / Фильтр по прямоугольной области */
  readonly bounds?: MapBounds
}

/** Options of an autocomplete query / Параметры запроса автодополнения */
export interface PlaceAutocompleteOptions {
  /** Restricts results to a country (ISO 3166-1 alpha-2) / Ограничивает результаты страной */
  readonly countryCode?: string
  /** Semantic place type filter / Фильтр по типу объекта */
  readonly type?: PlaceType
  /** City name that narrows the search / Название города для уточнения поиска */
  readonly city?: string
  /** Maximum number of suggestions / Максимальное число подсказок */
  readonly limit?: number
  /** Response language override / Переопределение языка ответа */
  readonly language?: string
  /** Reference point for biasing suggestions / Точка для приоритета подсказок */
  readonly near?: MapCoordinates
  /** Search radius in meters around near / Радиус поиска в метрах вокруг точки near */
  readonly radius?: number
  /** Bounding box filter / Фильтр по прямоугольной области */
  readonly bounds?: MapBounds
}

/** Options for loading full place details / Параметры загрузки подробной информации о месте */
export interface PlaceDetailsOptions {
  /** Response language override / Переопределение языка ответа */
  readonly language?: string
}

/** Options for reverse geocoding / Параметры обратного геокодирования */
export interface PlaceReverseGeocodeOptions {
  /** Response language override / Переопределение языка ответа */
  readonly language?: string
}

/** Options for nearby place search / Параметры поиска ближайших мест */
export interface PlaceNearbySearchOptions {
  /** Search radius in meters / Радиус поиска в метрах */
  readonly radius?: number
  /** Optional text query or keyword / Необязательный текстовый запрос */
  readonly query?: string
  /** Maximum number of results / Максимальное число результатов */
  readonly limit?: number
  /** Response language override / Переопределение языка ответа */
  readonly language?: string
}

/** Value, list of values or pattern a place field is compared with / Значение, список значений или шаблон для сравнения */
export type PlaceRuleMatch = string | readonly string[] | RegExp

/** Conditions matched against place fields / Условия для полей места */
export interface PlaceRuleConditions {
  readonly country?: PlaceRuleMatch
  readonly countryCode?: PlaceRuleMatch
  readonly region?: PlaceRuleMatch
  readonly city?: PlaceRuleMatch
  readonly district?: PlaceRuleMatch
  readonly postalCode?: PlaceRuleMatch
}

/** New values of place fields / Новые значения полей места */
export interface PlaceRuleOverride {
  country?: string
  countryCode?: string
  region?: string
  city?: string
  district?: string
  street?: string
  houseNumber?: string
  postalCode?: string
  formattedAddress?: string
}

/** Rule that rewrites fields of matching places / Правило замены полей у подходящих мест */
export interface PlaceRule<Place> extends PlaceRuleConditions {
  /** Area the place must be located in / Область, внутри которой должно находиться место */
  readonly polygon?: readonly MapCoordinates[]
  /** Custom condition / Произвольное условие */
  readonly verify?: (place: Place) => boolean
  /** New field values or a function that changes the place / Новые значения полей или функция изменения места */
  readonly override?: PlaceRuleOverride | ((place: Place) => void)
}

/** Additional countries searched together with the requested one / Дополнительные страны, в которых ведётся поиск вместе с указанной */
export interface PlaceSecondaryCountries {
  readonly countryCode: PlaceRuleMatch
  readonly secondaryCountryCodes: readonly string[]
}

/** Rules applied while the user is in a given country / Правила, действующие для пользователя из указанной страны */
export interface PlaceRuleSet<Place> {
  /** Country of the user / Страна пользователя */
  readonly userCountryCode: string
  readonly rules?: readonly PlaceRule<Place>[]
  readonly secondaryCountries?: readonly PlaceSecondaryCountries[]
}

/** Options for browser geolocation lookup / Параметры получения геопозиции браузера */
export interface MapGeolocationOptions {
  /** Request high accuracy position / Запрашивать высокую точность */
  readonly enableHighAccuracy?: boolean
  /** Timeout in milliseconds / Таймаут в миллисекундах */
  readonly timeout?: number
  /** Maximum cached age in milliseconds / Максимальный возраст кеша браузера в миллисекундах */
  readonly maximumAge?: number
  /** Bypass in-memory cache and request a fresh position / Игнорировать кеш в памяти и запросить заново */
  readonly force?: boolean
}
