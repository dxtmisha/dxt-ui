import { GeoIntl, GeoRef, isString } from '@dxtmisha/functional'

import { ClockPeriodType } from '../ClockPeriod/basicTypes'
import type { TimePickerHourFormat, TimePickerParts } from './basicTypes'

/** Pattern of a time inside HH:mm, HH:mm:ss or an ISO datetime / Шаблон времени в HH:mm, HH:mm:ss или ISO datetime */
const TIME_PATTERN = /(?:^|[T\s])(\d{1,2}):(\d{2})(?::(\d{2}))?/

/** Hours in one half of a day / Часов в половине суток */
const HALF_DAY_HOURS = 12

/**
 * Stateless conversions of time values used by TimePicker and InputTime.
 *
 * Преобразования значений времени без состояния для TimePicker и InputTime.
 */
export class TimePickerValue {
  /**
   * Splits a time string into parts.
   *
   * Разбирает строку времени на части.
   * @param value time string / строка времени
   * @returns time parts, or undefined for an invalid value / части времени или undefined
   */
  static parse(value?: unknown): TimePickerParts | undefined {
    if (!isString(value)) {
      return undefined
    }

    const match = TIME_PATTERN.exec(value.trim())

    if (!match) {
      return undefined
    }

    const hour = Number(match[1])
    const minute = Number(match[2])
    const second = Number(match[3] ?? 0)

    if (hour > 23 || minute > 59 || second > 59) {
      return undefined
    }

    return { hour, minute, second }
  }

  /**
   * Formats parts into the localized text shown to the user.
   * Digits are Latin, the same as in the fields and on the dial.
   *
   * Форматирует части в локализованный текст для пользователя.
   * Цифры латинские, такие же, как в полях и на циферблате.
   * @param parts time parts / части времени
   * @param locale BCP 47 locale / локаль BCP 47
   * @param is24 whether the 24-hour format is used / используется ли 24-часовой формат
   * @param withSeconds whether to include seconds / добавлять ли секунды
   * @returns localized time / локализованное время
   */
  static format(
    parts: TimePickerParts,
    locale: string,
    is24: boolean,
    withSeconds?: boolean
  ): string {
    const date = new Date(2000, 0, 1, parts.hour, parts.minute, parts.second)

    return new GeoIntl(locale).date(date, withSeconds ? 'time' : 'hour-minute', {
      hour: '2-digit',
      minute: '2-digit',
      ...(withSeconds ? { second: '2-digit' } : {}),
      hour12: !is24,
      numberingSystem: 'latn'
    })
  }

  /**
   * Pads a time unit to two digits.
   *
   * Дополняет единицу времени до двух цифр.
   * @param value unit value / значение единицы
   * @returns padded text / текст с ведущим нулём
   */
  static pad(value: number): string {
    return String(value).padStart(2, '0')
  }

  /**
   * Builds the canonical value.
   *
   * Формирует каноническое значение.
   * @param parts time parts / части времени
   * @param withSeconds whether to include seconds / добавлять ли секунды
   * @returns HH:mm or HH:mm:ss / строка HH:mm или HH:mm:ss
   */
  static serialize(parts: TimePickerParts, withSeconds?: boolean): string {
    const value = `${this.pad(parts.hour)}:${this.pad(parts.minute)}`

    return withSeconds ? `${value}:${this.pad(parts.second)}` : value
  }

  /**
   * Converts parts into seconds from midnight.
   *
   * Переводит части в секунды от полуночи.
   * @param parts time parts / части времени
   * @returns seconds from midnight / секунды от полуночи
   */
  static toSeconds(parts: TimePickerParts): number {
    return parts.hour * 3600 + parts.minute * 60 + parts.second
  }

  /**
   * Returns the period of an hour.
   *
   * Возвращает период часа.
   * @param hour hour from 0 to 23 / час от 0 до 23
   * @returns am or pm / am или pm
   */
  static toPeriod(hour: number): ClockPeriodType {
    return hour >= HALF_DAY_HOURS ? ClockPeriodType.pm : ClockPeriodType.am
  }

  /**
   * Converts an hour into the 12-hour scale.
   *
   * Переводит час в 12-часовую шкалу.
   * @param hour hour from 0 to 23 / час от 0 до 23
   * @returns hour from 1 to 12 / час от 1 до 12
   */
  static toHour12(hour: number): number {
    return hour % HALF_DAY_HOURS || HALF_DAY_HOURS
  }

  /**
   * Converts a 12-hour value into the 24-hour scale.
   *
   * Переводит 12-часовое значение в 24-часовую шкалу.
   * @param hour hour from 1 to 12 / час от 1 до 12
   * @param period am or pm / am или pm
   * @returns hour from 0 to 23 / час от 0 до 23
   */
  static toHour24(hour: number, period: ClockPeriodType): number {
    return (hour % HALF_DAY_HOURS) + (period === ClockPeriodType.pm ? HALF_DAY_HOURS : 0)
  }

  /**
   * Resolves whether the 24-hour format is used.
   *
   * Определяет, используется ли 24-часовой формат.
   * @param hourFormat requested format / запрошенный формат
   * @param locale BCP 47 locale / локаль BCP 47
   * @returns true for the 24-hour format / true для 24-часового формата
   */
  static isHour24(hourFormat?: TimePickerHourFormat, locale?: string): boolean {
    if (hourFormat === '12' || hourFormat === '24') {
      return hourFormat === '24'
    }

    return new GeoIntl(locale || GeoRef.getLocation().value).hoursType() === '24'
  }
}
