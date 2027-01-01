import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type FooterComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type FooterEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface FooterExpose extends ConstrExpose<HTMLElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface FooterSlots {
  /** Default slot / Слот по умолчанию */
  default?(props?: Record<string, unknown>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type FooterClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
