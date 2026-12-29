import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { FormattedNumberComponentInclude } from '../FormattedNumber'
import type { PriceSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type PriceComponents = FormattedNumberComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type PriceEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface PriceExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface PriceSlots {
  /** Content before the price / Содержимое перед ценой */
  prefix?(props: PriceSlotData): any
  /** Replaces the current price / Заменяет текущую цену */
  value?(props: PriceSlotData): any
  /** Replaces the old price / Заменяет старую цену */
  old?(props: PriceSlotData): any
  /** Replaces the discount / Заменяет скидку */
  discount?(props: PriceSlotData): any
  /** Content after the price / Содержимое после цены */
  suffix?(props: PriceSlotData): any
  /** Additional content at the end / Дополнительное содержимое в конце */
  default?(props: PriceSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type PriceClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  prefix: string
  value: string
  old: string
  discount: string
  suffix: string
  // :classes [!] System label / Системная метка
}
