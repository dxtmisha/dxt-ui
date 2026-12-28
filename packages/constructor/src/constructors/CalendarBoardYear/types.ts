import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { CalendarComponentInclude } from '../Calendar'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardYearMonthClickPayload
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarBoardYearComponents = CalendarComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarBoardYearEmits = {
  /** Emitted when a user clicks a month header to drill into that month / Генерируется при клике по заголовку месяца */
  monthClick: [payload: CalendarBoardYearMonthClickPayload]
  /** Emitted when a user clicks a day inside a mini-month / Генерируется при клике по дню внутри мини-месяца */
  dayClick: [payload: CalendarBoardDayClickPayload]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CalendarBoardYearExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarBoardYearSlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarBoardYearClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  grid: string
  month: string
  monthHeader: string
  monthTitle: string
  calendar: string
  dots: string
  dot: string
  dotSelected: string
  // :classes [!] System label / Системная метка
}
