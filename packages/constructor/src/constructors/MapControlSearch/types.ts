import type { ConstrClass } from '@dxtmisha/functional'
import type {
  MapCoordinates,
  MapPlaceData,
  PlaceSuggestion
} from '@dxtmisha/maps'

import type {
  ModelEmits,
  ModelEmitsCoordinates,
  ModelEmitsPlace
} from '../../types/modelTypes'
import type {
  InputPlaceComponentInclude,
  InputPlaceErrorEvent,
  InputPlaceSelectEvent,
  InputPlaceValue
} from '../InputPlace'
import type { MapControlSearchSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MapControlSearchComponents = InputPlaceComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MapControlSearchEmits
  = ModelEmits<InputPlaceValue>
    & ModelEmitsPlace
    & ModelEmitsCoordinates
    & {
      /** Emitted when a place suggestion is selected / Событие выбора найденного места */
      select: [event: InputPlaceSelectEvent]
      /** Emitted when search input is cleared / Событие очистки поля поиска */
      clear: []
      /** Emitted when places service lookup fails / Событие ошибки сервиса поиска мест */
      error: [event: InputPlaceErrorEvent]
    }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MapControlSearchExpose {
  /** Clears search input and removes the search result marker / Очищает поле поиска и удаляет маркер результата */
  clear: () => void
  /** Focuses the search input element / Устанавливает фокус на поле поиска */
  focus: () => void
  /** Removes focus from the search input element / Снимает фокус с поля поиска */
  blur: () => void
  /** Triggers an immediate places autocomplete search / Немедленно запускает поиск подсказок */
  search: (query?: string) => Promise<PlaceSuggestion[]>
  /** Returns last selected coordinates / Возвращает последние найденные координаты */
  getCoordinates: () => MapCoordinates | undefined
  /** Returns last selected place data snapshot / Возвращает последний снимок данных о месте */
  getPlace: () => MapPlaceData | undefined
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MapControlSearchSlots {
  /** Custom search control presentation / Пользовательское отображение контрола поиска */
  default?(props: MapControlSearchSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MapControlSearchClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  input: string
  // :classes [!] System label / Системная метка
}
