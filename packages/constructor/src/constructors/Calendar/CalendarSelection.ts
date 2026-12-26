import { computed } from 'vue'
import { isArray } from '@dxtmisha/functional'

import type { ModelValueInclude } from '../../classes/ModelValueInclude'

import { CalendarDate } from './CalendarDate'

import type {
  CalendarDateString,
  CalendarNormalizedRange,
  CalendarValue
} from './basicTypes'
import type { CalendarProps } from './props'

/**
 * Manages single-date and date-range selection state without mutating input arrays.
 *
 * Управляет состоянием выбора одиночной даты и диапазона дат без мутации входных массивов.
 */
export class CalendarSelection {
  /**
   * Constructor for CalendarSelection.
   *
   * Конструктор для CalendarSelection.
   * @param props calendar component properties / свойства компонента календаря
   * @param model getter returning the model value synchronizer / функция, возвращающая синхронизатор значения модели
   */
  constructor(
    protected readonly props: Readonly<CalendarProps>,
    protected readonly model: () => ModelValueInclude<CalendarValue>
  ) { }

  /** Normalized selected dates sorted ascending in range mode / Нормализованные выбранные даты, отсортированные по возрастанию в режиме диапазона */
  readonly normalizedDates = computed<readonly CalendarDateString[]>(() => {
    const rawValue = this.model().get()

    if (isArray(rawValue)) {
      const normalized: CalendarDateString[] = []

      for (const entry of rawValue) {
        const date = CalendarDate.normalize(entry)

        if (date) {
          normalized.push(date)
        }
      }

      if (!this.props.range) {
        return normalized.slice(0, 1)
      }

      const rangeDates = normalized.slice(0, 2)

      if (rangeDates.length === 2 && rangeDates[0] > rangeDates[1]) {
        return [rangeDates[1], rangeDates[0]]
      }

      return rangeDates
    }

    const singleDate = CalendarDate.normalize(rawValue)

    return singleDate ? [singleDate] : []
  })

  /** Fast lookup set of selected ISO dates / Быстрое множество выбранных дат ISO */
  readonly selectedSet = computed<ReadonlySet<CalendarDateString>>(() => {
    return new Set(this.normalizedDates.value)
  })

  /** Completed sorted inclusive range pair when range mode has two dates / Завершённая отсортированная пара диапазона при выборе двух дат */
  readonly selectedRange = computed<CalendarNormalizedRange | undefined>(() => {
    const dates = this.normalizedDates.value

    if (this.props.range && dates.length === 2) {
      return [dates[0], dates[1]]
    }

    return undefined
  })

  /** Start date waiting for the second endpoint in range mode / Начальная дата в ожидании второй границы диапазона */
  readonly pendingRangeStart = computed<CalendarDateString | undefined>(() => {
    const dates = this.normalizedDates.value

    if (this.props.range && dates.length === 1) {
      return dates[0]
    }

    return undefined
  })

  /**
   * Checks whether the given date is directly selected.
   *
   * Проверяет, выбрана ли указанная дата напрямую.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if selected / true, если выбрана
   */
  isSelected(date: CalendarDateString): boolean {
    return this.selectedSet.value.has(date)
  }

  /**
   * Checks whether the given date is the start of the completed range.
   *
   * Проверяет, является ли указанная дата началом завершённого диапазона.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if range start / true, если начало диапазона
   */
  isRangeStart(date: CalendarDateString): boolean {
    return this.selectedRange.value?.[0] === date
  }

  /**
   * Checks whether the given date is the end of the completed range.
   *
   * Проверяет, является ли указанная дата концом завершённого диапазона.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if range end / true, если конец диапазона
   */
  isRangeEnd(date: CalendarDateString): boolean {
    return this.selectedRange.value?.[1] === date
  }

  /**
   * Checks whether the given date falls inside the completed inclusive range.
   *
   * Проверяет, входит ли указанная дата в завершённый включительный диапазон.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns true if inside range / true, если внутри диапазона
   */
  isInRange(date: CalendarDateString): boolean {
    const range = this.selectedRange.value

    return Boolean(range && date >= range[0] && date <= range[1])
  }

  /**
   * Returns the current raw model value.
   *
   * Возвращает текущее значение модели.
   * @returns current calendar value / текущее значение календаря
   */
  get(): CalendarValue {
    return this.model().get()
  }

  /**
   * Sets the model value directly.
   *
   * Устанавливает значение модели напрямую.
   * @param value new calendar value / новое значение календаря
   */
  set(value?: CalendarValue): void {
    this.model().set(value)
  }

  /**
   * Computes the next selection value without mutating current state.
   *
   * Вычисляет следующее значение выбора без мутации текущего состояния.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns next selection value / следующее значение выбора
   */
  computeNextValue(date: CalendarDateString): CalendarValue {
    if (!this.props.range) {
      return date
    }

    const pendingStart = this.pendingRangeStart.value

    if (!pendingStart) {
      return [date]
    }

    return pendingStart <= date
      ? [pendingStart, date]
      : [date, pendingStart]
  }

  /**
   * Selects a date, updates the model value, and returns the updated value.
   *
   * Выбирает дату, обновляет значение модели и возвращает обновлённое значение.
   * @param date canonical ISO date string / каноническая строка даты ISO
   * @returns updated selection value / обновлённое значение выбора
   */
  select(date: CalendarDateString): CalendarValue {
    const nextValue = this.computeNextValue(date)

    this.model().set(nextValue)

    return nextValue
  }

  /**
   * Clears the current selection value.
   *
   * Очищает текущее значение выбора.
   */
  clear(): void {
    this.model().set(undefined)
  }
}
