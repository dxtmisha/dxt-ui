import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { RippleComponentInclude } from '../Ripple'
import type { CalendarDateString, CalendarItemSlotProps } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarItemComponents = RippleComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarItemEmits = {
  /** Emitted when the day button is clicked / Генерируется при клике по кнопке дня */
  select: [event: MouseEvent, value?: CalendarDateString]
  /** Emitted when the pointer enters the day cell / Генерируется при наведении указателя на ячейку дня */
  hover: [event: MouseEvent, value?: CalendarDateString]
  /** Emitted when the day button receives focus / Генерируется при получении фокуса кнопкой дня */
  focus: [event: FocusEvent, value?: CalendarDateString]
}

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные экспортируемые свойства и методы.
 */
export interface CalendarItemExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Moves DOM focus to the inner day button / Перемещает DOM-фокус на внутреннюю кнопку дня */
  focus(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarItemSlots {
  /** Custom day button content slot / Пользовательский слот содержимого кнопки дня */
  default?(props: CalendarItemSlotProps): any
  /** Extra content slot rendered outside the button inside the gridcell / Дополнительный слот содержимого внутри ячейки gridcell */
  extra?(props: CalendarItemSlotProps): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarItemClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  day: string
  dayLabel: string
  extra: string
  // :classes [!] System label / Системная метка
}
