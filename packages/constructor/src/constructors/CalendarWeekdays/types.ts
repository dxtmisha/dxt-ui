import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { CalendarWeekdayItem, CalendarWeekdaySlot } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarWeekdaysComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarWeekdaysEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные экспортируемые свойства и методы.
 */
export interface CalendarWeekdaysExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the localized ordered weekday items / Возвращает локализованный упорядоченный список дней недели */
  getList(): readonly CalendarWeekdayItem[]
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarWeekdaysSlots {
  /** Custom weekday header cell slot / Пользовательский слот ячейки заголовка дня недели */
  default?(props: CalendarWeekdaySlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarWeekdaysClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  item: string
  // :classes [!] System label / Системная метка
}
