import { toNumber } from '@dxtmisha/functional'

import type { TimePickerLimitsProps, TimePickerParts } from './basicTypes'
import { TimePickerValue } from './TimePickerValue'

/** Last second of a day / Последняя секунда суток */
const LAST_SECOND = 86399

/**
 * Applies min, max and minuteStep restrictions.
 *
 * Применяет ограничения min, max и minuteStep.
 */
export class TimePickerLimits {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   */
  constructor(protected readonly props: Readonly<TimePickerLimitsProps>) {}

  /** Step of selectable minutes / Шаг доступных минут */
  get step(): number {
    return Math.max(1, Math.trunc(toNumber(this.props.minuteStep ?? 1)) || 1)
  }

  /**
   * Checks whether a full time cannot be selected.
   *
   * Проверяет, недоступно ли время целиком.
   * @param parts time parts / части времени
   * @returns true if disabled / true, если недоступно
   */
  isDisabled(parts: TimePickerParts): boolean {
    const second = TimePickerValue.toSeconds({
      ...parts,
      second: this.props.showSeconds ? parts.second : 0
    })

    return parts.minute % this.step !== 0 || !this.intersects(second, second)
  }

  /**
   * Checks whether an hour has no selectable time.
   *
   * Проверяет, что в часе нет доступного времени.
   * @param hour hour from 0 to 23 / час от 0 до 23
   * @returns true if disabled / true, если недоступен
   */
  isDisabledHour(hour: number): boolean {
    for (let minute = 0; minute < 60; minute += this.step) {
      if (!this.isDisabledMinute(hour, minute)) {
        return false
      }
    }

    return true
  }

  /**
   * Checks whether a minute of an hour cannot be selected.
   *
   * Проверяет, недоступна ли минута в часе.
   * @param hour hour from 0 to 23 / час от 0 до 23
   * @param minute minute / минута
   * @returns true if disabled / true, если недоступна
   */
  isDisabledMinute(hour: number, minute: number): boolean {
    const start = TimePickerValue.toSeconds({ hour, minute, second: 0 })

    return minute % this.step !== 0 || !this.intersects(start, start + 59)
  }

  /**
   * Checks whether a second cannot be selected.
   *
   * Проверяет, недоступна ли секунда.
   * @param parts time parts / части времени
   * @returns true if disabled / true, если недоступна
   */
  isDisabledSecond(parts: TimePickerParts): boolean {
    const second = TimePickerValue.toSeconds(parts)

    return !this.intersects(second, second)
  }

  /**
   * Returns the selectable time closest to the given one.
   *
   * Возвращает ближайшее к заданному доступное время.
   * @param parts time parts / части времени
   * @returns selectable time / доступное время
   */
  clamp(parts: TimePickerParts): TimePickerParts {
    if (!this.isDisabled(parts)) {
      return parts
    }

    const target = TimePickerValue.toSeconds(parts)
    const intervals = this.getIntervals()
    let result = parts
    let difference = Infinity

    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += this.step) {
        const start = TimePickerValue.toSeconds({ hour, minute, second: 0 })

        for (const [from, to] of intervals) {
          const first = Math.max(start, from)
          const last = Math.min(start + 59, to)

          if (first > last) {
            continue
          }

          const second = Math.min(Math.max(start + parts.second, first), last)
          const current = Math.abs(second - target)

          if (current < difference) {
            difference = current
            result = { hour, minute, second: second - start }
          }
        }
      }
    }

    return result
  }

  /**
   * Returns selectable intervals in seconds from midnight.
   *
   * Возвращает доступные интервалы в секундах от полуночи.
   * @returns list of [from, to] / список пар [от, до]
   */
  protected getIntervals(): [number, number][] {
    const min = TimePickerValue.parse(this.props.min)
    const max = TimePickerValue.parse(this.props.max)
    const from = min ? this.toBound(min, 0) : 0
    const to = max ? this.toBound(max, this.props.showSeconds ? 0 : 59) : LAST_SECOND

    if (from <= to) {
      return [[from, to]]
    }

    return [[0, to], [from, LAST_SECOND]]
  }

  /**
   * Converts a bound to seconds with the precision of the picker.
   *
   * Переводит границу в секунды с точностью пикера.
   * @param parts bound parts / части границы
   * @param second seconds used without showSeconds, or added to the parsed ones / секунды без showSeconds
   * @returns seconds from midnight / секунды от полуночи
   */
  protected toBound(parts: TimePickerParts, second: number): number {
    return TimePickerValue.toSeconds({
      ...parts,
      second: this.props.showSeconds ? parts.second : second
    })
  }

  /**
   * Checks whether the range [from, to] has a selectable second.
   *
   * Проверяет, есть ли в отрезке [from, to] доступная секунда.
   * @param from first second / первая секунда
   * @param to last second / последняя секунда
   * @returns true if it intersects / true, если пересекается
   */
  protected intersects(from: number, to: number): boolean {
    return this.getIntervals().some(([start, end]) => from <= end && to >= start)
  }
}
