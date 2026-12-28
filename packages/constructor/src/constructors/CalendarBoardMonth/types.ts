import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { CalendarEventComponentInclude } from '../CalendarEvent'
import type { CalendarWeekdaysComponentInclude } from '../CalendarWeekdays'
import type { WindowComponentInclude } from '../Window'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardMonthDayExtraSlot,
  CalendarBoardMonthDayHeaderSlot,
  CalendarBoardMonthEventSlot,
  CalendarBoardMonthMorePopoverSlot,
  CalendarBoardMoreClickPayload
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarBoardMonthComponents = ButtonComponentInclude
  & CalendarEventComponentInclude
  & CalendarWeekdaysComponentInclude
  & WindowComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarBoardMonthEmits = {
  /** Emitted when a user clicks an event item / Генерируется при клике по событию */
  eventClick: [payload: CalendarBoardEventClickPayload]
  /** Emitted when a user clicks a day cell / Генерируется при клике по ячейке дня */
  dayClick: [payload: CalendarBoardDayClickPayload]
  /** Emitted when a user clicks the "+N more" overflow trigger / Генерируется при клике по кнопке «+N ещё» */
  moreClick: [payload: CalendarBoardMoreClickPayload]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CalendarBoardMonthExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarBoardMonthSlots {
  /** Customizes the header inside a day cell / Кастомизирует заголовок ячейки дня */
  dayHeader?(props: CalendarBoardMonthDayHeaderSlot): any
  /** Customizes how an individual event pill/bar is rendered / Кастомизирует рендеринг отдельного события */
  event?(props: CalendarBoardMonthEventSlot): any
  /** Renders extra markers/badges in a day cell header / Рендерит дополнительные метки в заголовке дня */
  dayExtra?(props: CalendarBoardMonthDayExtraSlot): any
  /** Customizes the "+N more" overflow popover contents / Кастомизирует содержимое попапа «+N ещё» */
  morePopover?(props: CalendarBoardMonthMorePopoverSlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarBoardMonthClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  weekdays: string
  grid: string
  week: string
  cells: string
  cell: string
  cellSelected: string
  cellOutside: string
  cellWeekend: string
  cellHeader: string
  cellNumber: string
  cellNumberToday: string
  cellExtra: string
  cellDots: string
  cellDot: string
  lanes: string
  laneItem: string
  moreRow: string
  moreCell: string
  moreButton: string
  popover: string
  popoverHeader: string
  popoverList: string
  popoverEmpty: string
  agenda: string
  agendaHeader: string
  agendaList: string
  agendaEmpty: string
  // :classes [!] System label / Системная метка
}
