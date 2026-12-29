import type { ConstrClass } from '@dxtmisha/functional'

import type {
  InputCountryComponents,
  InputCountryEmits,
  InputCountryExpose,
  InputCountrySlots
} from '../InputCountry'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type InputLanguageComponents = InputCountryComponents

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type InputLanguageEmits = InputCountryEmits

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface InputLanguageExpose extends InputCountryExpose {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface InputLanguageSlots extends InputCountrySlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type InputLanguageClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
