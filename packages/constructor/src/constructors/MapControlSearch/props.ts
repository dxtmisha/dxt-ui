import type {
  MapBounds,
  MapCoordinates,
  MapPlaceRulesInput,
  MapProviderName,
  MapZoom,
  PlacesServiceContract,
  PlaceType
} from '@dxtmisha/maps'

import type {
  ModelProps,
  ModelPropsCoordinates,
  ModelPropsPlace
} from '../../types/modelTypes'
import type { TextMapSearchPropsInclude } from '../../types/textTypes'
import type { IconPropsBasic, IconValue } from '../Icon'
import type {
  InputPlacePropsBasic,
  InputPlacePropsInclude,
  InputPlaceValue
} from '../InputPlace'

/** MapControlSearch design token properties / Свойства дизайн-токенов MapControlSearch */
type MapControlSearchPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the MapControlSearch component.
 *
 * Базовые свойства компонента MapControlSearch.
 */
export type MapControlSearchPropsBasic<
  InputPlace extends InputPlacePropsBasic = InputPlacePropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic
> = InputPlacePropsInclude<InputPlace>
  & ModelProps<InputPlaceValue>
  & ModelPropsPlace
  & ModelPropsCoordinates
  & TextMapSearchPropsInclude
  & {
    /** Controlled search text or place value / Управляемое текстовое значение или объект места */
    value?: InputPlaceValue
    /** Input placeholder override (falls back to localized textMapSearch) / Плейсхолдер поля поиска */
    placeholder?: string
    /** Leading search icon / Иконка поиска в поле ввода */
    iconSearch?: IconValue<Icon>
    /** Target geographic entity kind for value extraction / Тип географического объекта */
    placeType?: PlaceType
    /** Restrict provider query strictly to `placeType` when supported (defaults to false for free map search) / Строго ограничивать выдачу типом `placeType` */
    strict?: boolean
    /** Hidden country name prepended to server query / Скрытое название страны для запроса */
    country?: string
    /** ISO 3166-1 alpha-2 country code filter / Код страны ISO 3166-1 alpha-2 */
    countryCode?: string
    /** Hidden region or province name prepended to server query / Скрытое название области/региона */
    region?: string
    /** Hidden city name prepended to server query / Скрытое название города */
    city?: string
    /** Additional custom hidden prefix string or list / Дополнительный скрытый префикс */
    queryPrefix?: string | readonly string[]
    /** Explicit map places service instance / Явный экземпляр сервиса поиска мест */
    placesService?: PlacesServiceContract
    /** Map provider name override (defaults to parent Map provider) / Переопределение имени провайдера карт */
    provider?: MapProviderName
    /** ISO country code override used for MapConfig provider resolution / Код страны для выбора провайдера в MapConfig */
    providerCountryCode?: string
    /** Optional place normalization rules / Необязательные правила нормализации мест */
    rules?: MapPlaceRulesInput
    /** Response language override / Переопределение языка ответа */
    language?: string
    /** Reference point for biasing suggestions (defaults to parent Map center) / Опорная точка для приоритета подсказок */
    near?: MapCoordinates
    /** Bias radius in meters around `near` / Радиус приоритета в метрах вокруг `near` */
    radius?: number
    /** Rectangular bounds filter / Фильтр по прямоугольной области */
    bounds?: MapBounds
    /** Maximum number of autocomplete suggestions / Максимальное количество подсказок */
    limit?: number
    /** Minimum character count to trigger autocomplete / Минимальное число символов для запроса */
    minQuery?: number
    /** Debounce delay in milliseconds / Задержка debounce в миллисекундах */
    delay?: number
    /** Whether selecting a place moves the parent map viewport / Перемещать ли карту к выбранному месту */
    moveMap?: boolean
    /** Target zoom level applied when moving the map (defaults to smart zoom by placeType) / Целевой масштаб при перелёте карты */
    zoom?: MapZoom
    /** Whether to display a temporary marker at the found location / Показывать ли временный маркер найденного места */
    showMarker?: boolean
    /** Marker identifier used when `showMarker` is enabled / Идентификатор маркера результата поиска */
    markerId?: string
    /** Whether to display clear button inside search input / Показывать ли кнопку очистки поля поиска */
    clearable?: boolean
    /** Disabled state / Отключённое состояние */
    disabled?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MapControlSearchProps = MapControlSearchPropsBasic & MapControlSearchPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMapControlSearch = {
  iconSearch: 'search',
  placeType: 'address',
  strict: false,
  minQuery: 2,
  delay: 300,
  moveMap: true,
  showMarker: true,
  markerId: '__map-control-search-result__',
  clearable: true,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
