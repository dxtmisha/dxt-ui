import { type Ref, unref } from 'vue'
import { isDomRuntime, isMetaKey, isRtl } from '@dxtmisha/functional'

import { FrameAbstract } from '../../classes/FrameAbstract'
import type { EnabledInclude } from '../../classes/EnabledInclude'
import { escapeAttributeValue } from '../../functions/escapeAttributeValue'

import { CalendarDate } from './CalendarDate'
import type { CalendarEmit } from './CalendarEmit'
import type { CalendarGrid } from './CalendarGrid'
import type { CalendarHover } from './CalendarHover'
import type { CalendarSelection } from './CalendarSelection'

import type { CalendarDateString } from './basicTypes'
import type { CalendarProps } from './props'

/**
 * Manages roving keyboard focus, arrow/Home/End/PageUp/PageDown navigation, and Escape hover clearing.
 *
 * Управляет перемещаемым фокусом клавиатуры, навигацией стрелками/Home/End/PageUp/PageDown и сбросом наведения по Escape.
 */
export class CalendarControl extends FrameAbstract {
  /**
   * Resolves the focused ISO date if the calendar is enabled and the candidate day is valid and enabled in the grid.
   *
   * Определяет сфокусированную дату ISO, если календарь активен и кандидат допустим и не заблокирован в сетке.
   * @param isDisabled whether the calendar is disabled / флаг блокировки календаря
   * @param candidate candidate ISO date string / кандидат строки даты ISO
   * @param grid calendar grid helper instance / экземпляр помощника сетки календаря
   * @returns valid focused ISO date string or undefined / допустимая строка даты ISO фокуса или undefined
   */
  static resolveFocusedDate(
    isDisabled: boolean,
    candidate: CalendarDateString | undefined,
    grid: CalendarGrid
  ): CalendarDateString | undefined {
    if (isDisabled || !candidate) {
      return undefined
    }

    const day = grid.getDay(candidate)

    if (!day || day.disabled) {
      return undefined
    }

    return candidate
  }

  /**
   * Constructor for CalendarControl.
   *
   * Конструктор для CalendarControl.
   * @param props calendar component properties / свойства компонента календаря
   * @param element root HTML element reference / ссылка на корневой HTML-элемент
   * @param date getter returning CalendarDate helper / функция, возвращающая помощник CalendarDate
   * @param emit getter returning CalendarEmit helper / функция, возвращающая помощник CalendarEmit
   * @param enabled getter returning EnabledInclude helper / функция, возвращающая помощник EnabledInclude
   * @param grid getter returning CalendarGrid helper / функция, возвращающая помощник CalendarGrid
   * @param hover getter returning optional CalendarHover helper / функция, возвращающая опциональный помощник CalendarHover
   * @param selection getter returning CalendarSelection helper / функция, возвращающая помощник CalendarSelection
   * @param focusedDateState reactive ref storing focused ISO date / реактивная ссылка сфокусированной даты ISO
   */
  constructor(
    protected readonly props: Readonly<CalendarProps>,
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly date: () => CalendarDate,
    protected readonly emit: () => CalendarEmit,
    protected readonly enabled: () => EnabledInclude,
    protected readonly grid: () => CalendarGrid,
    protected readonly hover: () => CalendarHover | undefined,
    protected readonly selection: () => CalendarSelection,
    protected readonly focusedDateState: Ref<CalendarDateString | undefined>
  ) {
    super()
  }

  /** Active focused date valid within the current grid / Активная сфокусированная дата, допустимая в текущей сетке */
  get focusedDate(): CalendarDateString | undefined {
    return CalendarControl.resolveFocusedDate(
      this.enabled().isDisabled,
      this.focusedDateState.value,
      this.grid()
    )
  }

  /**
   * Returns the active focused ISO date if valid in the current grid.
   *
   * Возвращает активную сфокусированную дату ISO, если она допустима в текущей сетке.
   * @returns focused ISO date string or undefined / сфокусированная строка даты ISO или undefined
   */
  getFocusedDate(): CalendarDateString | undefined {
    return this.focusedDate
  }

  /**
   * Stores the focused date state without moving DOM focus.
   *
   * Сохраняет состояние сфокусированной даты без перемещения DOM-фокуса.
   * @param date canonical ISO date string / каноническая строка даты ISO
   */
  setFocusedDate(date?: CalendarDateString): void {
    this.focusedDateState.value = CalendarDate.normalize(date)
  }

  /**
   * Updates focused date state and moves DOM focus to its day button on the next animation frame.
   *
   * Обновляет состояние фокуса и переносит DOM-фокус на кнопку дня на следующем кадре анимации.
   * @param date target ISO date string / целевая строка даты ISO
   */
  focusDate(date?: CalendarDateString): void {
    const targetDate = CalendarDate.normalize(date)
      ?? this.getBaseDate()

    if (!targetDate) {
      return
    }

    const day = this.grid().getDay(targetDate)

    if (day && day.disabled) {
      return
    }

    this.focusedDateState.value = targetDate

    if (!isDomRuntime()) {
      return
    }

    this.startFrame(() => {
      const containerElement = unref(this.element)
      const selector = `button[data-value="${escapeAttributeValue(targetDate)}"]`
      const buttonElement = containerElement?.querySelector<HTMLButtonElement>(selector)

      buttonElement?.focus()
    })
  }

  /**
   * Handles keyboard navigation inside the calendar grid.
   *
   * Обрабатывает навигацию с клавиатуры внутри сетки календаря.
   * @param event native keyboard event / нативное событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      event.isComposing
      || isMetaKey(event)
      || this.enabled().isDisabled
    ) {
      return
    }

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault()
        this.moveByDays(this.isRtl() ? -1 : 1)
        break
      case 'ArrowLeft':
        event.preventDefault()
        this.moveByDays(this.isRtl() ? 1 : -1)
        break
      case 'ArrowDown':
        event.preventDefault()
        this.moveByDays(7)
        break
      case 'ArrowUp':
        event.preventDefault()
        this.moveByDays(-7)
        break
      case 'Home':
        event.preventDefault()
        this.moveToWeekEdge('start')
        break
      case 'End':
        event.preventDefault()
        this.moveToWeekEdge('end')
        break
      case 'PageUp':
        event.preventDefault()
        this.moveByMonths(event.shiftKey ? -12 : -1)
        break
      case 'PageDown':
        event.preventDefault()
        this.moveByMonths(event.shiftKey ? 12 : 1)
        break
      case 'Escape':
        if (this.hover()?.clear()) {
          event.preventDefault()
          this.emit().hover(undefined)
        }
        break
    }
  }

  /**
   * Checks whether the calendar container uses RTL directionality.
   *
   * Проверяет, использует ли контейнер календаря направление RTL.
   * @returns true if RTL is active / true, если активно направление RTL
   */
  protected isRtl(): boolean {
    return isRtl(unref(this.element))
  }

  /**
   * Resolves the reference date used as the origin for keyboard navigation.
   *
   * Определяет базовую дату, используемую как отправная точка для навигации с клавиатуры.
   * @returns canonical ISO date string / каноническая строка даты ISO
   */
  protected getBaseDate(): CalendarDateString {
    if (this.focusedDate) {
      return this.focusedDate
    }

    const gridHelper = this.grid()
    const selectionHelper = this.selection()

    for (const date of selectionHelper.normalizedDates.value) {
      const day = gridHelper.getDay(date)

      if (day && !day.disabled) {
        return date
      }
    }

    const today = this.date().todayDate.value

    if (today) {
      const todayDay = gridHelper.getDay(today)

      if (todayDay && !todayDay.disabled) {
        return today
      }
    }

    const firstSelectable = gridHelper.getFirstSelectableDay()

    if (firstSelectable) {
      return firstSelectable.value
    }

    return CalendarDate.formatIsoDate(
      this.date().viewYear,
      this.date().viewMonth,
      1
    )
  }

  /**
   * Computes a new canonical ISO date offset by a number of calendar days.
   *
   * Вычисляет новую каноническую дату ISO, сдвинутую на заданное количество дней.
   * @param date base ISO date string / базовая строка даты ISO
   * @param deltaDays signed day offset / знаковое смещение в днях
   * @returns shifted ISO date string / сдвинутая строка даты ISO
   */
  protected addDays(date: CalendarDateString, deltaDays: number): CalendarDateString {
    const [year, month, day] = CalendarDate.parseYearMonthDay(date)
    const targetDate = new Date(year, month - 1, day + deltaDays)

    return CalendarDate.formatIsoDate(
      targetDate.getFullYear(),
      targetDate.getMonth() + 1,
      targetDate.getDate()
    )
  }

  /**
   * Moves focus by the specified number of days, skipping disabled days or requesting month navigation.
   *
   * Перемещает фокус на указанное количество дней, пропуская отключённые дни или запрашивая смену месяца.
   * @param deltaDays signed day offset / знаковое смещение в днях
   */
  protected moveByDays(deltaDays: number): void {
    const baseDate = this.getBaseDate()
    const candidateDate = this.addDays(baseDate, deltaDays)
    const gridHelper = this.grid()
    const candidateDay = gridHelper.getDay(candidateDate)

    if (candidateDay && !candidateDay.disabled) {
      this.focusDate(candidateDate)
      return
    }

    if (candidateDay && !candidateDay.outside) {
      const direction = Math.sign(deltaDays) || 1

      for (let step = 1; step <= 7; step++) {
        const nextDate = this.addDays(candidateDate, direction * step)
        const nextDay = gridHelper.getDay(nextDate)

        if (!nextDay) {
          this.emit().navigate(nextDate)
          return
        }

        if (!nextDay.disabled) {
          this.focusDate(nextDate)
          return
        }

        if (nextDay.outside) {
          this.emit().navigate(nextDate)
          return
        }
      }

      return
    }

    this.emit().navigate(candidateDate)
  }

  /**
   * Requests navigation shifted by the specified number of months using overflow-safe arithmetic.
   *
   * Запрашивает навигацию со сдвигом на указанное количество месяцев с защитой от переполнения дней.
   * @param deltaMonths signed month offset / знаковое смещение в месяцах
   */
  protected moveByMonths(deltaMonths: number): void {
    const baseDate = this.getBaseDate()
    const targetDate = this.date()
      .getDatetime(baseDate)
      .moveByMonth(deltaMonths)
      .standard()

    this.emit().navigate(targetDate)
  }

  /**
   * Moves focus to the first or last selectable day within the current week row.
   *
   * Перемещает фокус на первый или последний доступный для выбора день в текущей строке недели.
   * @param edge target edge of the week row / целевой край строки недели
   */
  protected moveToWeekEdge(edge: 'start' | 'end'): void {
    const baseDate = this.getBaseDate()
    const week = this.grid().weeks.value.find(
      row => row.days.some(day => day.value === baseDate)
    )

    if (!week) {
      return
    }

    const candidates = edge === 'start'
      ? week.days
      : [...week.days].reverse()
    const targetDay = candidates.find(day => !day.disabled)

    if (targetDay) {
      this.focusDate(targetDay.value)
    }
  }
}
