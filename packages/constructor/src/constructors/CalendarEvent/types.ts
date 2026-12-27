import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { IconComponentInclude } from '../Icon'
import type { RippleComponentInclude } from '../Ripple'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarEventComponents = IconComponentInclude & RippleComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarEventEmits = {
  /** Emitted when the event item is clicked while interactive / Генерируется при клике по активному элементу события */
  click: [event: MouseEvent]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CalendarEventExpose extends ConstrExpose<HTMLElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarEventSlots {
  /** Custom content inside the event item / Пользовательское содержимое внутри элемента события */
  default?(props: Record<string, never>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarEventClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  icon: string
  dot: string
  time: string
  label: string
  // :classes [!] System label / Системная метка
}
