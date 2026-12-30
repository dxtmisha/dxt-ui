import type { ConstrBind } from '@dxtmisha/functional'
import type {
  MapCoordinates,
  MapPlaceData,
  PlaceAbstract,
  PlaceSuggestion,
  PlaceType
} from '@dxtmisha/maps'

import type { InputPlacePropsBasic } from './props'

/**
 * Value mode for InputPlace primary v-model ('string' emits extracted text; 'object' emits MapPlaceData) /
 * Режим значения основного v-model InputPlace ('string' — извлечённая строка; 'object' — объект MapPlaceData)
 */
export type InputPlaceValueMode = 'string' | 'object'

/**
 * Primary v-model value accepted and emitted by InputPlace /
 * Основное значение v-model, принимаемое и эмитируемое InputPlace
 */
export type InputPlaceValue = string | MapPlaceData | undefined

/**
 * Enriched detail payload attached to Field input/change events /
 * Расширенные данные, прикрепляемые к событиям input/change поля
 */
export type InputPlaceDetail = {
  /** Live place instance providing typed getters / Экземпляр места с типизированными геттерами */
  readonly place?: PlaceAbstract<unknown>
  /** Serializable place snapshot / Сериализуемый снимок данных о месте */
  readonly data?: MapPlaceData
  /** Selected autocomplete suggestion / Выбранная подсказка автодополнения */
  readonly suggestion?: PlaceSuggestion
  /** Selected place coordinates / Координаты выбранного места */
  readonly coordinates?: MapCoordinates
  /** Active target place type / Активный тип искомого места */
  readonly placeType: PlaceType
  /** Composed server query including hidden prefix / Сформированный запрос на сервер со скрытым префиксом */
  readonly serverQuery: string
}

/**
 * Event payload emitted when a place suggestion or resolved place is selected /
 * Данные события выбора места из списка подсказок или геолокации
 */
export type InputPlaceSelectEvent = {
  /** Specific string value extracted for the configured placeType / Конкретное строковое значение для заданного placeType */
  readonly value: string
  /** Plain serializable snapshot of all place fields / Плоский сериализуемый снимок всех полей места */
  readonly data: MapPlaceData
  /** Live place model instance for invoking typed accessors / Живой объект модели места для вызова типизированных геттеров */
  readonly place?: PlaceAbstract<unknown>
  /** Autocomplete suggestion selected by the user / Подсказка автодополнения, выбранная пользователем */
  readonly suggestion?: PlaceSuggestion
  /** Geographic coordinates of the selected place / Географические координаты выбранного места */
  readonly coordinates?: MapCoordinates
  /** Active placeType for which the value was extracted / Активный тип места, для которого извлечено значение */
  readonly placeType: PlaceType
}

/**
 * Error event payload emitted when autocomplete or details lookup fails /
 * Данные события ошибки при запросе автодополнения или деталей места
 */
export type InputPlaceErrorEvent = {
  /** Visible user query text / Видимый текст запроса пользователя */
  readonly query: string
  /** Full server query including hidden context / Полный серверный запрос со скрытым контекстом */
  readonly serverQuery: string
  /** Original error instance / Исходный объект ошибки */
  readonly error: unknown
}

/** Component registry inclusion contract for InputPlace / Контракт подключения компонента InputPlace */
export type InputPlaceComponentInclude = {
  /** InputPlace component / Компонент выбора места InputPlace */
  inputPlace?: object
}

/** Properties inclusion contract for InputPlace / Контракт свойств для включения InputPlace */
export type InputPlacePropsInclude<
  InputPlace extends InputPlacePropsBasic = InputPlacePropsBasic
> = {
  /** Additional attributes passed to InputPlace / Дополнительные атрибуты для InputPlace */
  inputPlaceAttrs?: ConstrBind<InputPlace>
}
