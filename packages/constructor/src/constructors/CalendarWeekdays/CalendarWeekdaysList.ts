import { computed } from 'vue'
import {
  Datetime,
  type GeoFirstDay,
  GeoIntl,
  GeoRef
} from '@dxtmisha/functional'

import type { CalendarWeekdayItem } from './basicTypes'
import type { CalendarWeekdaysProps } from './props'

/**
 * Computes localized weekday headers rotated to match the active first day of week.
 *
 * Вычисляет локализованные заголовки дней недели со смещением к первому дню недели.
 */
export class CalendarWeekdaysList {
  /**
   * Constructor for CalendarWeekdaysList.
   *
   * Конструктор для CalendarWeekdaysList.
   * @param props weekday row properties / свойства строки дней недели
   */
  constructor(
    protected readonly props: Readonly<CalendarWeekdaysProps>
  ) { }

  /** Active BCP 47 locale identifier / Активный идентификатор локали BCP 47 */
  readonly locale = computed<string>(() => {
    return this.props.locale || GeoRef.getLocation().value
  })

  /** Resolved first day of week code (0 = Sunday, 1 = Monday, 5 = Friday, 6 = Saturday) / Определённый код первого дня недели */
  readonly firstDayOfWeek = computed<GeoFirstDay>(() => {
    if (this.props.firstDayOfWeek !== undefined) {
      return this.props.firstDayOfWeek
    }

    return new Datetime('2026-01-01', 'date', this.locale.value).getFirstDayCode()
  })

  /** Ordered weekday items list / Упорядоченный список элементов дней недели */
  readonly items = computed<readonly CalendarWeekdayItem[]>(() => {
    if (this.props.weekdays) {
      return this.props.weekdays
    }

    const intl = GeoIntl.getInstance(this.locale.value)
    const format = this.props.weekdayFormat ?? 'narrow'
    const firstDayOfWeek = this.firstDayOfWeek.value

    const shortItems = intl.weekdays(format).filter(item => item.value !== undefined)
    const longItems = intl.weekdays('long').filter(item => item.value !== undefined)
    const longByWeekday = new Map<number, string>()

    for (const item of longItems) {
      if (item.value !== undefined) {
        longByWeekday.set(item.value, item.label)
      }
    }

    const list: CalendarWeekdayItem[] = []

    for (const item of shortItems) {
      if (item.value !== undefined) {
        list.push({
          label: item.label,
          fullLabel: longByWeekday.get(item.value) ?? item.label,
          weekday: item.value
        })
      }
    }

    const startIndex = list.findIndex(item => item.weekday === firstDayOfWeek)

    if (startIndex <= 0) {
      return list
    }

    return [
      ...list.slice(startIndex),
      ...list.slice(0, startIndex)
    ]
  })
}
