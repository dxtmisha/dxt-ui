import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { CalendarBoardDayComponentInclude } from '../CalendarBoardDay'
import type {
  CalendarBoardMonthComponentInclude,
  CalendarBoardMonthDayExtraSlot,
  CalendarBoardMonthDayHeaderSlot,
  CalendarBoardMonthEventSlot,
  CalendarBoardMonthMorePopoverSlot
} from '../CalendarBoardMonth'
import type {
  CalendarBoardTimelineEventSlot,
  CalendarBoardTimelineTimeLabelSlot
} from '../CalendarBoardTimeline'
import type { CalendarBoardViewsComponentInclude } from '../CalendarBoardViews'
import type { CalendarBoardWeekComponentInclude } from '../CalendarBoardWeek'
import type { CalendarBoardYearComponentInclude } from '../CalendarBoardYear'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardMoreClickPayload,
  CalendarBoardNavigatePayload,
  CalendarBoardSlotClickPayload,
  CalendarBoardToolbarSlot,
  CalendarBoardView,
  CalendarDateString
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarBoardComponents = ButtonComponentInclude
  & CalendarBoardDayComponentInclude
  & CalendarBoardMonthComponentInclude
  & CalendarBoardViewsComponentInclude
  & CalendarBoardWeekComponentInclude
  & CalendarBoardYearComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarBoardEmits = {
  /** Two-way binding update for view / Обновление активного режима просмотра */
  'update:view': [view: CalendarBoardView]
  /** Two-way binding update for viewDate / Обновление активной опорной даты */
  'update:viewDate': [date: CalendarDateString]
  /** Emitted when view or anchor date changes via toolbar or drill-down / Генерируется при навигации */
  'navigate': [payload: CalendarBoardNavigatePayload]
  /** Emitted when a user clicks an event / Генерируется при клике по событию */
  'eventClick': [payload: CalendarBoardEventClickPayload]
  /** Emitted when a user clicks a day cell or day header / Генерируется при клике по дню */
  'dayClick': [payload: CalendarBoardDayClickPayload]
  /** Emitted when a user clicks an hour slot in Day/Week view / Генерируется при клике по часовому слоту */
  'slotClick': [payload: CalendarBoardSlotClickPayload]
  /** Emitted when a user clicks "+N more" in Month view / Генерируется при клике по «+N ещё» */
  'moreClick': [payload: CalendarBoardMoreClickPayload]
}

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface CalendarBoardExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns current active view mode / Возвращает текущий режим просмотра */
  getView(): CalendarBoardView
  /** Switches active view mode / Переключает режим просмотра */
  setView(view: CalendarBoardView): void
  /** Returns current canonical anchor date / Возвращает текущую опорную дату */
  getViewDate(): CalendarDateString
  /** Jumps to the specified canonical ISO date / Переходит к указанной дате */
  setViewDate(date: CalendarDateString): void
  /** Navigates backward by one day/week/month/year / Переходит на один период назад */
  previous(): void
  /** Navigates forward by one day/week/month/year / Переходит на один период вперёд */
  next(): void
  /** Jumps to today's date / Переходит на сегодняшнюю дату */
  goToday(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarBoardSlots {
  /** Extra content at the start of the toolbar (e.g. add button) / Доп. контент в начале тулбара */
  toolbarStart?(props: CalendarBoardToolbarSlot): any
  /** Custom center toolbar slot overriding the default CalendarBoardViews switcher / Слот центра тулбара, заменяющий CalendarBoardViews */
  toolbarCenter?(props: CalendarBoardToolbarSlot): any
  /** Extra content at the end of the toolbar (e.g. search or filter) / Доп. контент в конце тулбара */
  toolbarEnd?(props: CalendarBoardToolbarSlot): any
  /** Customizes Month day cell header / Кастомизирует заголовок ячейки дня в виде месяца */
  dayHeader?(props: CalendarBoardMonthDayHeaderSlot): any
  /** Customizes event pill/card rendering across Month, Week, and Day views / Кастомизирует рендеринг события */
  event?(props: CalendarBoardMonthEventSlot | CalendarBoardTimelineEventSlot): any
  /** Extra markers in Month day cell header / Дополнительные метки в заголовке ячейки дня */
  dayExtra?(props: CalendarBoardMonthDayExtraSlot): any
  /** Customizes Month overflow popover / Кастомизирует попап «+N ещё» */
  morePopover?(props: CalendarBoardMonthMorePopoverSlot): any
  /** Customizes timeline hour labels / Кастомизирует подписи часов в расписании */
  timeLabel?(props: CalendarBoardTimelineTimeLabelSlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarBoardClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  toolbar: string
  toolbarStart: string
  toolbarCenter: string
  toolbarEnd: string
  title: string
  titleMonth: string
  titleYear: string
  views: string
  navigation: string
  body: string
  // :classes [!] System label / Системная метка
}
