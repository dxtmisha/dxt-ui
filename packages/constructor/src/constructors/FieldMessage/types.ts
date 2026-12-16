import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'
import type { FieldCounterComponentInclude } from '../FieldCounter'
import type { FieldMessageSlot } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type FieldMessageComponents = FieldCounterComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type FieldMessageEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface FieldMessageExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface FieldMessageSlots {
  /** Slot for helper message / Слот для вспомогательного сообщения */
  helper?(props: FieldMessageSlot): any

  /** Slot for warning message / Слот для предупреждающего сообщения */
  warning?(props: FieldMessageSlot): any

  /** Slot for validation message / Слот для сообщения об ошибке */
  validation?(props: FieldMessageSlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type FieldMessageClasses = {
  main: ConstrClass
  // :classes [!] System label / Системная метка
  info: string
  error: string
  fieldCounter: string
  warning: string
  // :classes [!] System label / Системная метка
}
