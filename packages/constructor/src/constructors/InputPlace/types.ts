import type { Ref, ShallowRef } from 'vue'
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'
import type {
  MapCoordinates,
  MapPlaceData,
  PlaceAbstract,
  PlaceSuggestion
} from '@dxtmisha/maps'

import type { FieldComponentInclude, FieldSlotsInclude } from '../Field'
import type { MenuComponentInclude } from '../Menu'

import type { FieldBasicEmits, FieldBasicExpose } from '../../types/fieldTypes'
import type {
  ModelEmitsCoordinates,
  ModelEmitsPlace
} from '../../types/modelTypes'
import type {
  InputPlaceErrorEvent,
  InputPlaceSelectEvent,
  InputPlaceValue
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type InputPlaceComponents
  = FieldComponentInclude
    & MenuComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type InputPlaceEmits
  = FieldBasicEmits<InputPlaceValue>
    & ModelEmitsPlace
    & ModelEmitsCoordinates
    & {
      /** Emitted when a place is selected, providing both specific value and place objects / Событие выбора места с конкретным значением и объектами данных */
      select: [event: InputPlaceSelectEvent]
      /** Emitted when autocomplete suggestions are loaded / Событие получения списка подсказок автодополнения */
      suggestions: [items: PlaceSuggestion[], serverQuery: string]
      /** Emitted when places service lookup fails / Событие ошибки запроса к сервису мест */
      error: [event: InputPlaceErrorEvent]
    }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface InputPlaceExpose
  extends FieldBasicExpose<InputPlaceValue>, ConstrExpose<HTMLElement, object> {
  /** Live selected place model reference / Ссылка на выбранную модель места */
  placeModel: ShallowRef<PlaceAbstract<unknown> | undefined>
  /** Serializable selected place data snapshot / Сериализуемый снимок данных выбранного места */
  placeData: Ref<MapPlaceData | undefined>
  /** Selected place coordinates / Координаты выбранного места */
  coordinates: Ref<MapCoordinates | undefined>
  /** Current autocomplete suggestions list / Текущий список подсказок автодополнения */
  suggestions: ShallowRef<PlaceSuggestion[]>
  /** Whether a places service request is in flight / Выполняется ли запрос к сервису мест */
  loading: Ref<boolean>
  /** Returns the current live place model / Возвращает текущую модель места */
  getPlace: () => PlaceAbstract<unknown> | undefined
  /** Returns the current serializable place data snapshot / Возвращает текущий снимок данных места */
  getPlaceData: () => MapPlaceData | undefined
  /** Builds the server query combining hidden context with visible text / Формирует серверный запрос со скрытым контекстом */
  getServerQuery: (query?: string) => string
  /** Executes an immediate autocomplete search / Немедленно запускает поиск подсказок */
  search: (query?: string) => Promise<PlaceSuggestion[]>
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface InputPlaceSlots extends FieldSlotsInclude {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type InputPlaceClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  input: string
  menu: string
  // :classes [!] System label / Системная метка
}
