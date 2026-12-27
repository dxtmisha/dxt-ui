import type { ConstrBind } from '@dxtmisha/functional'

import type { CalendarEventProps } from './props'

/** Supported HTML tag names for CalendarEvent root / Поддерживаемые HTML-теги для корневого элемента CalendarEvent */
export type CalendarEventTag = 'button' | 'div' | 'a'

/** Component map for including CalendarEvent / Карта компонентов для подключения CalendarEvent */
export type CalendarEventComponentInclude = {
  /** CalendarEvent component configuration / Конфигурация компонента CalendarEvent */
  calendarEvent?: object
}

/**
 * Shared parent properties forwarded to embedded CalendarEvent items.
 *
 * Общие свойства родителя, передаваемые во встроенные элементы CalendarEvent.
 * @template CalendarEvent CalendarEvent props contract / контракт свойств CalendarEvent
 */
export type CalendarEventPropsInclude<CalendarEvent extends CalendarEventProps = CalendarEventProps> = {
  /** Additional attributes forwarded to each CalendarEvent / Дополнительные атрибуты, передаваемые в каждый CalendarEvent */
  eventAttrs?: ConstrBind<CalendarEvent>
}
