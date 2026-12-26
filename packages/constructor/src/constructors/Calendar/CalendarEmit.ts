import type { ConstrEmit } from '@dxtmisha/functional'

import type {
  CalendarDateString,
  CalendarDayEvent,
  CalendarDayView,
  CalendarValue
} from './basicTypes'
import type { CalendarEmits } from './types'

/**
 * Emits typed calendar selection, hover, and navigation events.
 *
 * Отправляет типизированные события выбора, наведения и навигации календаря.
 */
export class CalendarEmit {
  /**
   * Constructor for CalendarEmit.
   *
   * Конструктор для CalendarEmit.
   * @param emits Vue emit dispatcher / диспетчер событий Vue
   */
  constructor(
    protected readonly emits?: ConstrEmit<CalendarEmits>
  ) { }

  /**
   * Emits select, input, and change events after a date is selected.
   *
   * Отправляет события select, input и change после выбора даты.
   * @param item selected day view metadata / метаданные отображения выбранного дня
   * @param value updated calendar value / обновлённое значение календаря
   */
  select(item: CalendarDayView, value: CalendarValue): void {
    const payload: CalendarDayEvent = {
      item,
      date: item.value,
      value
    }

    this.emits?.('select', payload, value)
    this.emits?.('input', payload, value)
    this.emits?.('change', payload, value)
  }

  /**
   * Emits hover event when the range preview target date changes.
   *
   * Отправляет событие hover при изменении целевой даты предпросмотра диапазона.
   * @param item hovered day view metadata or undefined when cleared / метаданные дня под курсором или undefined при очистке
   */
  hover(item?: CalendarDayView): void {
    const payload: CalendarDayEvent = {
      item,
      date: item?.value
    }

    this.emits?.('hover', payload, item?.value)
  }

  /**
   * Emits navigate event when keyboard navigation requests displaying another month.
   *
   * Отправляет событие navigate при запросе отображения другого месяца с клавиатуры.
   * @param date target canonical ISO date string / целевая каноническая строка даты ISO
   */
  navigate(date: CalendarDateString): void {
    this.emits?.('navigate', {
      date,
      month: date.slice(0, 7)
    })
  }
}
