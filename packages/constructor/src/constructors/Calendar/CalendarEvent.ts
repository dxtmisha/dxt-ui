import type { EnabledInclude } from '../../classes/EnabledInclude'

import type { CalendarControl } from './CalendarControl'
import { CalendarDate } from './CalendarDate'
import type { CalendarEmit } from './CalendarEmit'
import type { CalendarGrid } from './CalendarGrid'
import type { CalendarHover } from './CalendarHover'
import type { CalendarSelection } from './CalendarSelection'

import type {
  CalendarDateString,
  CalendarDayItem,
  CalendarDayView
} from './basicTypes'

/**
 * Coordinates pointer, focus, and programmatic date selection interactions.
 *
 * Координирует взаимодействия указателя, фокуса и программного выбора даты.
 */
export class CalendarEvent {
  /**
   * Constructor for CalendarEvent.
   *
   * Конструктор для CalendarEvent.
   * @param control getter returning CalendarControl helper / функция, возвращающая помощник CalendarControl
   * @param date getter returning CalendarDate helper / функция, возвращающая помощник CalendarDate
   * @param emit getter returning CalendarEmit helper / функция, возвращающая помощник CalendarEmit
   * @param enabled getter returning EnabledInclude helper / функция, возвращающая помощник EnabledInclude
   * @param grid getter returning CalendarGrid helper / функция, возвращающая помощник CalendarGrid
   * @param hover getter returning optional CalendarHover helper / функция, возвращающая опциональный помощник CalendarHover
   * @param selection getter returning CalendarSelection helper / функция, возвращающая помощник CalendarSelection
   * @param getDayView callback building full day view state / функция формирования полного представления дня
   */
  constructor(
    protected readonly control: () => CalendarControl,
    protected readonly date: () => CalendarDate,
    protected readonly emit: () => CalendarEmit,
    protected readonly enabled: () => EnabledInclude,
    protected readonly grid: () => CalendarGrid,
    protected readonly hover: () => CalendarHover | undefined,
    protected readonly selection: () => CalendarSelection,
    protected readonly getDayView: (item: CalendarDayItem) => CalendarDayView
  ) { }

  /**
   * Selects a date by ISO string if enabled and valid.
   *
   * Выбирает дату по строке ISO, если выбор разрешён и дата корректна.
   * @param date candidate date string / предполагаемая строка даты
   */
  selectDate(date: CalendarDateString): void {
    if (!this.enabled().isEnabled) {
      return
    }

    const normalized = CalendarDate.normalize(date)

    if (!normalized) {
      return
    }

    const gridDay = this.grid().getDay(normalized)

    if (gridDay) {
      if (gridDay.disabled) {
        return
      }
    } else if (this.date().isDateDisabled(normalized)) {
      return
    }

    const nextValue = this.selection().select(normalized)
    this.hover()?.clear()
    this.control().setFocusedDate(normalized)

    const dayView = gridDay
      ? this.getDayView(gridDay)
      : this.createSyntheticDayView(normalized)

    this.emit().select(dayView, nextValue)
  }

  /**
   * Handles day button click interactions.
   *
   * Обрабатывает клик по кнопке дня.
   * @param item clicked day metadata / метаданные нажатого дня
   */
  readonly onDayClick = (item: CalendarDayItem): void => {
    if (!item.disabled) {
      this.selectDate(item.value)
    }
  }

  /**
   * Handles pointer enter on a day cell to update range hover preview.
   *
   * Обрабатывает наведение указателя на ячейку дня для обновления предпросмотра диапазона.
   * @param item hovered day metadata / метаданные дня под курсором
   */
  readonly onDayMouseenter = (item: CalendarDayItem): void => {
    if (
      !this.enabled().isEnabled
      || !this.selection().pendingRangeStart.value
    ) {
      return
    }

    const hoverHelper = this.hover()

    if (!hoverHelper) {
      return
    }

    if (item.disabled) {
      if (hoverHelper.clear()) {
        this.emit().hover(undefined)
      }
      return
    }

    if (hoverHelper.set(item.value)) {
      this.emit().hover(this.getDayView(item))
    }
  }

  /**
   * Handles pointer leaving the calendar body to clear range hover preview.
   *
   * Обрабатывает выход указателя за пределы тела календаря для сброса предпросмотра диапазона.
   */
  readonly onBodyMouseleave = (): void => {
    const hoverHelper = this.hover()

    if (hoverHelper?.clear()) {
      this.emit().hover(undefined)
    }
  }

  /**
   * Handles focus entering a day button to synchronize roving focus and range preview.
   *
   * Обрабатывает получение фокуса кнопкой дня для синхронизации перемещаемого фокуса и предпросмотра.
   * @param item focused day metadata / метаданные сфокусированного дня
   */
  readonly onDayFocus = (item: CalendarDayItem): void => {
    this.control().setFocusedDate(item.value)
    this.onDayMouseenter(item)
  }

  /**
   * Delegates keydown events to CalendarControl.
   *
   * Делегирует события keydown в CalendarControl.
   * @param event native keyboard event / нативное событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    this.control().onKeydown(event)
  }

  /**
   * Creates a minimal day view snapshot for programmatic selection of dates outside the active month grid.
   *
   * Создаёт минимальный снимок представления дня для программного выбора дат вне активной сетки месяца.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns synthetic day view object / синтетический объект представления дня
   */
  protected createSyntheticDayView(date: CalendarDateString): CalendarDayView {
    const [year, month, day] = CalendarDate.parseYearMonthDay(date)
    const datetime = this.date().getDatetime(date)

    return this.getDayView({
      value: date,
      day,
      month,
      year,
      weekday: datetime.getWeekday(),
      label: String(day),
      ariaLabel: datetime.locale('date', 'long'),
      outside: true,
      disabled: false,
      today: this.date().isToday(date),
      weekStart: false,
      weekEnd: false,
      monthStart: day === 1,
      monthEnd: day === datetime.getMaxDay()
    })
  }
}
