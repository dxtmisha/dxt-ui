import type { ConstrBind } from '@dxtmisha/functional'

import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarBoardMoreClickPayload,
  CalendarBoardSlotClickPayload,
  CalendarBoardView,
  CalendarDateString
} from '../../types/calendarTypes'
import type { CalendarBoardProps } from './props'

/** Period heading parts for styled two-tone title display (e.g. 'December' + '2026') / Части заголовка периода */
export type CalendarBoardTitleParts = {
  /** Primary bold part (e.g. month name, date, or year) / Основная выделенная часть заголовка */
  primary: string
  /** Optional secondary part (e.g. year suffix) / Необязательная вторичная часть */
  secondary?: string
}

/** Payload emitted on toolbar navigation or view switches / Полезная нагрузка события навигации */
export type CalendarBoardNavigatePayload = {
  /** Active view mode / Активный режим отображения */
  view: CalendarBoardView
  /** Active canonical anchor date / Активная опорная дата ISO */
  viewDate: CalendarDateString
}

/** Slot payload provided to #toolbarStart and #toolbarEnd slots / Данные слотов панели инструментов */
export type CalendarBoardToolbarSlot = {
  /** Current active view mode / Текущий режим отображения */
  view: CalendarBoardView
  /** Current active canonical anchor date / Текущая опорная дата ISO */
  viewDate: CalendarDateString
  /** Switches active view mode / Переключает режим отображения */
  setView: (view: CalendarBoardView) => void
  /** Navigates to previous period / Переходит к предыдущему периоду */
  previous: () => void
  /** Navigates to next period / Переходит к следующему периоду */
  next: () => void
  /** Jumps to today's date / Переходит на сегодняшнюю дату */
  goToday: () => void
}

/** Component map for including CalendarBoard / Карта компонентов для подключения CalendarBoard */
export type CalendarBoardComponentInclude = {
  /** CalendarBoard component configuration / Конфигурация компонента CalendarBoard */
  calendarBoard?: object
}

/**
 * Shared parent properties forwarded to an embedded CalendarBoard component.
 *
 * Общие свойства родителя, передаваемые во встроенный CalendarBoard.
 * @template CalendarBoard CalendarBoard props contract / контракт свойств CalendarBoard
 */
export type CalendarBoardPropsInclude<
  CalendarBoard extends CalendarBoardProps = CalendarBoardProps
> = {
  /** Additional attributes forwarded to CalendarBoard / Дополнительные атрибуты для CalendarBoard */
  calendarBoardAttrs?: ConstrBind<CalendarBoard>
}

export type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardEventNormalized,
  CalendarBoardMoreClickPayload,
  CalendarBoardSlotClickPayload,
  CalendarBoardView,
  CalendarDateString
}
