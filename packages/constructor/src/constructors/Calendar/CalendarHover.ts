import { computed, ref } from 'vue'

import { CalendarDate } from './CalendarDate'
import type { CalendarSelection } from './CalendarSelection'

import type {
  CalendarDateString,
  CalendarNormalizedRange
} from './basicTypes'
import type { CalendarProps } from './props'

/**
 * Manages controlled and uncontrolled hover preview ranges when selecting a date range.
 *
 * Управляет управляемым и неуправляемым предпросмотром диапазона при наведении в режиме выбора диапазона.
 */
export class CalendarHover {
  /** Uncontrolled hovered date reference / Неуправляемая реактивная дата под курсором */
  protected readonly internalDate = ref<CalendarDateString | undefined>(undefined)

  /**
   * Constructor for CalendarHover.
   *
   * Конструктор для CalendarHover.
   * @param props calendar component properties / свойства компонента календаря
   * @param selection getter returning the CalendarSelection helper / функция, возвращающая помощник CalendarSelection
   */
  constructor(
    protected readonly props: Readonly<CalendarProps>,
    protected readonly selection: () => CalendarSelection
  ) { }

  /** Active hovered date preferring controlled hoveredDate prop / Активная дата наведения с приоритетом управляемого свойства hoveredDate */
  readonly activeDate = computed<CalendarDateString | undefined>(() => {
    if (this.props.hoveredDate !== undefined) {
      return CalendarDate.normalize(this.props.hoveredDate)
    }

    return this.internalDate.value
  })

  /** Sorted inclusive hover preview range when a range start is pending / Отсортированный диапазон предпросмотра при ожидании второй границы */
  readonly hoverRange = computed<CalendarNormalizedRange | undefined>(() => {
    if (!this.props.range) {
      return undefined
    }

    const pendingStart = this.selection().pendingRangeStart.value
    const hovered = this.activeDate.value

    if (!pendingStart || !hovered) {
      return undefined
    }

    return pendingStart <= hovered
      ? [pendingStart, hovered]
      : [hovered, pendingStart]
  })

  /**
   * Checks whether the given date falls inside the active hover preview range.
   *
   * Проверяет, входит ли указанная дата в активный диапазон предпросмотра.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if inside hover range / true, если внутри диапазона предпросмотра
   */
  isInHoverRange(date: CalendarDateString): boolean {
    const range = this.hoverRange.value

    return Boolean(range && date >= range[0] && date <= range[1])
  }

  /**
   * Checks whether the given date is the start of the active hover preview range.
   *
   * Проверяет, является ли указанная дата началом диапазона предпросмотра.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if hover range start / true, если начало диапазона предпросмотра
   */
  isHoverStart(date: CalendarDateString): boolean {
    return this.hoverRange.value?.[0] === date
  }

  /**
   * Checks whether the given date is the end of the active hover preview range.
   *
   * Проверяет, является ли указанная дата концом диапазона предпросмотра.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if hover range end / true, если конец диапазона предпросмотра
   */
  isHoverEnd(date: CalendarDateString): boolean {
    return this.hoverRange.value?.[1] === date
  }

  /**
   * Returns the active hovered date.
   *
   * Возвращает активную дату под курсором.
   * @returns hovered ISO date string or undefined / строка даты ISO под курсором или undefined
   */
  get(): CalendarDateString | undefined {
    return this.activeDate.value
  }

  /**
   * Updates the uncontrolled hovered date.
   *
   * Обновляет неуправляемую дату под курсором.
   * @param date candidate date string / предполагаемая строка даты
   * @returns true if the internal hovered date changed / true, если внутренняя дата наведения изменилась
   */
  set(date?: CalendarDateString): boolean {
    const normalized = CalendarDate.normalize(date)

    if (this.internalDate.value === normalized) {
      return false
    }

    this.internalDate.value = normalized

    return true
  }

  /**
   * Clears the uncontrolled hovered date.
   *
   * Очищает неуправляемую дату под курсором.
   * @returns true if a previously hovered date was cleared / true, если ранее заданная дата была очищена
   */
  clear(): boolean {
    if (this.internalDate.value === undefined) {
      return false
    }

    this.internalDate.value = undefined

    return true
  }
}
