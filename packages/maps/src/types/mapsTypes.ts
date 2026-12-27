/** Geographic coordinates in degrees / Географические координаты в градусах */
export interface MapsCoordinates {
  readonly latitude: number
  readonly longitude: number
}

/** Level of detail of a map view / Уровень детализации карты */
export enum MapZoomLevel {
  world = 'world',
  continent = 'continent',
  country = 'country',
  region = 'region',
  city = 'city',
  street = 'street',
  building = 'building'
}

/** Kind of geographic entity to search for / Тип искомого географического объекта */
export type PlaceKind = 'country' | 'region' | 'city'

/** Map SDK connection options / Параметры подключения SDK карт */
export interface MapsLoaderOptions {
  /** API key / Ключ API */
  readonly apiKey: string
  /** Language code, defaults to the current one / Код языка, по умолчанию текущий */
  readonly language?: string
  /** Country code used as region bias, defaults to the current one / Код страны для приоритета результатов, по умолчанию текущий */
  readonly region?: string
  /** SDK version channel / Канал версии SDK */
  readonly version?: string
}

/** Options of a search by country or region / Параметры поиска стран и областей */
export interface PlaceSearchOptions {
  /** Restricts results to a country (ISO 3166-1 alpha-2) / Ограничивает результаты страной */
  readonly countryCode?: string
  /** Asks the provider only for entities of the searched kind / Запрашивать только объекты искомого типа */
  readonly strict?: boolean
}

/** Options of a search by address / Параметры поиска по адресу */
export interface PlaceAddressSearchOptions {
  /** Restricts results to a country (ISO 3166-1 alpha-2) / Ограничивает результаты страной */
  readonly countryCode?: string
  /** City name that narrows the search / Название города для уточнения поиска */
  readonly city?: string
}

/** Value, list of values or pattern a place field is compared with / Значение, список значений или шаблон для сравнения */
export type PlaceRuleMatch = string | readonly string[] | RegExp

/** Conditions matched against place fields / Условия для полей места */
export interface PlaceRuleConditions {
  readonly country?: PlaceRuleMatch
  readonly countryCode?: PlaceRuleMatch
  readonly region?: PlaceRuleMatch
  readonly city?: PlaceRuleMatch
}

/** New values of place fields / Новые значения полей места */
export interface PlaceRuleOverride {
  country?: string
  countryCode?: string
  region?: string
  city?: string
}

/** Rule that rewrites fields of matching places / Правило замены полей у подходящих мест */
export interface PlaceRule<Place> extends PlaceRuleConditions {
  /** Area the place must be located in / Область, внутри которой должно находиться место */
  readonly polygon?: readonly MapsCoordinates[]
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

/** Options of a marker / Параметры метки */
export interface MapMarkerOptions {
  readonly title?: string
  readonly description?: string
}

/** Options of a map view / Параметры отображения карты */
export interface MapViewOptions {
  /** Initial center / Начальный центр */
  readonly center?: MapsCoordinates
  /** Initial zoom level / Начальный масштаб */
  readonly zoom?: MapZoomLevel
  /** Whether a click moves the main marker / Перемещает ли клик основную метку */
  readonly moveMarkerOnClick?: boolean
}
