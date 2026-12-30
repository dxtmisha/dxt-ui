import type {
  MapBounds,
  MapCoordinates,
  MapPlaceRulesInput,
  MapProviderName,
  PlacesServiceContract,
  PlaceType
} from '@dxtmisha/maps'

import type { FieldPropsBasic, FieldPropsInclude } from '../Field'
import type { FieldCounterPropsBasic } from '../FieldCounter'
import type { FieldLabelPropsBasic } from '../FieldLabel'
import type { FieldMessagePropsBasic } from '../FieldMessage'
import type { IconPropsBasic } from '../Icon'
import type { MenuPropsBasic, MenuPropsInclude } from '../Menu'
import type { ProgressPropsBasic } from '../Progress'

import type {
  FieldBasicProps,
  FieldLengthProps,
  FieldUxProps
} from '../../types/fieldTypes'
import type {
  ModelPropsCoordinates,
  ModelPropsPlace
} from '../../types/modelTypes'
import type {
  TextNotFoundPropsInclude,
  TextSelectPlacePropsInclude
} from '../../types/textTypes'
import type {
  InputPlaceValue,
  InputPlaceValueMode
} from './basicTypes'

/** InputPlace design token properties / Свойства дизайн-токенов InputPlace */
type InputPlacePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the InputPlace component.
 *
 * Базовые свойства компонента InputPlace.
 */
export type InputPlacePropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Field extends FieldPropsBasic = FieldPropsBasic,
  FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic,
  FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic,
  FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic,
  Menu extends MenuPropsBasic = MenuPropsBasic
> = FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress>
  & MenuPropsInclude<Menu>
  & ModelPropsPlace
  & ModelPropsCoordinates
  & TextNotFoundPropsInclude
  & TextSelectPlacePropsInclude
  & Omit<FieldBasicProps<InputPlaceValue>, 'type'>
  & FieldLengthProps
  & FieldUxProps
  & {
    // Value & Mode
    /** HTML input type / HTML-тип поля ввода */
    type?: 'text' | 'search'
    /** Target geographic entity kind (country, region, city, district, street, address, pointOfInterest) / Тип выбираемого географического объекта */
    placeType?: PlaceType
    /** Primary v-model mode ('string' emits specific string; 'object' emits MapPlaceData) / Режим основного v-model ('string' — строка; 'object' — объект MapPlaceData) */
    valueMode?: InputPlaceValueMode

    // Hidden Server Query Context (prepended to outgoing requests without appearing in visible input)
    /** Hidden country name prepended to server query / Скрытое название страны, добавляемое к запросу на сервер */
    country?: string
    /** ISO 3166-1 alpha-2 country code filter passed to places service / Код страны ISO 3166-1 alpha-2 для фильтрации в сервисе мест */
    countryCode?: string
    /** Hidden region or province name prepended to server query / Скрытое название области/региона, добавляемое к запросу на сервер */
    region?: string
    /** Hidden city name prepended to server query and passed as city option / Скрытое название города, добавляемое к запросу на сервер */
    city?: string
    /** Hidden district name prepended to server query / Скрытое название района, добавляемое к запросу на сервер */
    district?: string
    /** Hidden street name prepended to server query / Скрытое название улицы, добавляемое к запросу на сервер */
    street?: string
    /** Additional custom hidden prefix string or list prepended before other context / Дополнительный скрытый префикс (строка или массив), добавляемый перед остальным контекстом */
    queryPrefix?: string | readonly string[]
    /** Separator joining hidden prefix segments with user query / Разделитель скрытых префиксов и ввода пользователя */
    querySeparator?: string

    // Map Places Service Connection
    /** Explicit map places service instance / Явный экземпляр сервиса поиска мест */
    placesService?: PlacesServiceContract
    /** Map provider name override when resolving service via useMapPlacesService / Переопределение имени провайдера для useMapPlacesService */
    provider?: MapProviderName
    /** ISO country code override used for MapConfig provider resolution / Переопределение кода страны для выбора провайдера в MapConfig */
    providerCountryCode?: string
    /** Optional place normalization rules (`PlaceRules` instance, single `PlaceRuleSet`, or array) / Необязательные правила нормализации мест (экземпляр `PlaceRules`, один `PlaceRuleSet` или массив) */
    rules?: MapPlaceRulesInput
    /** Response language override / Переопределение языка ответа */
    language?: string
    /** Reference point for biasing suggestions / Опорная точка для приоритета подсказок */
    near?: MapCoordinates
    /** Bias radius in meters around `near` / Радиус приоритета в метрах вокруг точки `near` */
    radius?: number
    /** Rectangular bounds filter / Фильтр по прямоугольной области */
    bounds?: MapBounds
    /** Maximum number of autocomplete suggestions / Максимальное количество подсказок автодополнения */
    limit?: number
    /** Restrict provider query strictly to `placeType` when supported / Строго ограничивать выдачу провайдера типом `placeType` */
    strict?: boolean
    /** Whether to load full place details via `getPlaceById` upon selection / Загружать ли полные данные места через `getPlaceById` при выборе */
    fetchDetails?: boolean

    // Behavior
    /** Minimum character count to trigger autocomplete query / Минимальное число символов для запроса подсказок */
    minQuery?: number
    /** Debounce delay in milliseconds before querying places service / Задержка debounce в миллисекундах перед запросом */
    delay?: number
    /** Whether to re-open existing suggestions on input focus / Открывать ли список существующих подсказок при фокусе */
    openOnFocus?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type InputPlaceProps = InputPlacePropsBasic & InputPlacePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsInputPlace = {
  type: 'text',
  placeType: 'city',
  valueMode: 'string',
  querySeparator: ', ',
  fetchDetails: true,
  minQuery: 2,
  delay: 300,
  openOnFocus: false,
  autocomplete: 'off',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
