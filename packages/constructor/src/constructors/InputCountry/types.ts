import type { ConstrClass } from '@dxtmisha/functional'

import type {
  SelectComponents,
  SelectEmits,
  SelectExpose,
  SelectSlots
} from '../Select'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type InputCountryComponents = SelectComponents

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type InputCountryEmits = SelectEmits

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface InputCountryExpose extends SelectExpose {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface InputCountrySlots extends SelectSlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type InputCountryClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
