import type { ComputedRef } from 'vue'
import type { ConstrClass } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type {
  InputPlaceComponents,
  InputPlaceEmits,
  InputPlaceExpose,
  InputPlaceSlots
} from '../InputPlace'
import type { MapGeolocationEvent } from '../../types/mapTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type InputAddressComponents
  = InputPlaceComponents
    & ButtonComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type InputAddressEmits
  = InputPlaceEmits
    & {
      /** Emitted when current user address/coordinates are resolved via geolocation / Событие определения текущего адреса/координат через геолокацию */
      locate: [event: MapGeolocationEvent]
    }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface InputAddressExpose extends InputPlaceExpose {
  /** Whether current-location lookup is running / Выполняется ли сейчас определение геолокации */
  locating: ComputedRef<boolean>
  /** Detects current user location and reverse-geocodes it into an address / Определяет текущее местоположение и выполняет обратное геокодирование в адрес */
  locate: () => Promise<MapGeolocationEvent | undefined>
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface InputAddressSlots extends InputPlaceSlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type InputAddressClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  input: string
  menu: string
  geolocation: string
  // :classes [!] System label / Системная метка
}
