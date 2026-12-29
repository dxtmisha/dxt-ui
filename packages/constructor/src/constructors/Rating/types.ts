import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { IconComponentInclude } from '../Icon'
import type { RatingSlotData, RatingStar } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type RatingComponents = IconComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type RatingEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface RatingExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface RatingSlots {
  /** Content before the stars / Содержимое перед звёздами */
  prefix?(props: RatingSlotData): any
  /** Replaces one star / Заменяет одну звезду */
  item?(props: RatingStar): any
  /** Replaces the numeric value / Заменяет числовое значение */
  value?(props: RatingSlotData): any
  /** Replaces the number of reviews / Заменяет количество отзывов */
  count?(props: RatingSlotData): any
  /** Additional content at the end / Дополнительное содержимое в конце */
  default?(props: RatingSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type RatingClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  prefix: string
  list: string
  item: string
  value: string
  count: string
  // :classes [!] System label / Системная метка
}
