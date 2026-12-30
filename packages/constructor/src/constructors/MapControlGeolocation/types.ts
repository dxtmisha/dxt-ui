import type { Ref } from 'vue'
import type { ConstrClass } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { MapErrorEvent, MapGeolocationEvent } from '../../types/mapTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MapControlGeolocationComponents = ButtonComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MapControlGeolocationEmits = {
  /** Emitted when user position is located / Событие определения местоположения пользователя */
  locate: [event: MapGeolocationEvent]
  /** Emitted when geolocation fails / Событие ошибки определения геолокации */
  error: [event: MapErrorEvent]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MapControlGeolocationExpose {
  /** Whether geolocation lookup is currently running / Выполняется ли сейчас определение геолокации */
  loading: Ref<boolean>
  /** Triggers current user location lookup / Запускает определение текущего местоположения пользователя */
  locate: () => Promise<MapGeolocationEvent | undefined>
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MapControlGeolocationSlots {
  /** Custom button content / Пользовательское содержимое кнопки */
  default?(props: { loading: boolean, disabled: boolean }): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MapControlGeolocationClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  button: string
  // :classes [!] System label / Системная метка
}
