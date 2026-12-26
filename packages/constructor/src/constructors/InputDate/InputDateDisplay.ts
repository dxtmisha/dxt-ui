import { computed } from 'vue'
import { Datetime, GeoRef, isArray } from '@dxtmisha/functional'

import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import { CalendarDate, type CalendarValue } from '../Calendar'
import type { InputDateProps } from './props'

/**
 * Formats the committed CalendarValue into localized display text and canonical ISO form value.
 *
 * Форматирует подтверждённое значение CalendarValue в локализованный текст и каноническое значение формы.
 */
export class InputDateDisplay {
  /**
   * Constructor for InputDateDisplay.
   *
   * Конструктор для InputDateDisplay.
   * @param props component properties / свойства компонента
   * @param value field value helper getter / геттер помощника значения поля
   */
  constructor(
    protected readonly props: Readonly<InputDateProps>,
    protected readonly value: () => FieldValueInclude<CalendarValue>
  ) { }

  /** Active BCP 47 locale / Активная локаль BCP 47 */
  readonly locale = computed<string>(() => {
    return this.props.locale || GeoRef.getLocation().value
  })

  /** Localized human-readable text rendered inside the field input / Локализованный текст для отображения в поле */
  readonly formattedValue = computed<string>(() => {
    const current = this.value().item.value
    const separator = this.props.rangeSeparator ?? ' – '

    if (!current) {
      return ''
    }

    if (isArray(current)) {
      const parts: string[] = []

      for (const entry of current) {
        const normalized = CalendarDate.normalize(entry)

        if (normalized) {
          parts.push(this.formatDate(normalized))
        }
      }

      return parts.join(separator)
    }

    const normalized = CalendarDate.normalize(current)
    return normalized ? this.formatDate(normalized) : ''
  })

  /** Canonical ISO value serialized into the hidden form input / Каноническое ISO-значение для скрытого поля формы */
  readonly serializedValue = computed<string>(() => {
    const current = this.value().item.value

    if (!current) {
      return ''
    }

    if (isArray(current)) {
      const parts: string[] = []

      for (const entry of current) {
        const normalized = CalendarDate.normalize(entry)

        if (normalized) {
          parts.push(normalized)
        }
      }

      return parts.join(',')
    }

    return CalendarDate.normalize(current) ?? ''
  })

  /**
   * Formats a canonical ISO date string according to the active locale.
   *
   * Форматирует каноническую дату ISO в соответствии с активной локалью.
   * @param date canonical ISO date / каноническая дата ISO
   * @returns localized date string / локализованная строка даты
   */
  protected formatDate(date: string): string {
    return new Datetime(date, 'date', this.locale.value)
      .locale('date', 'short')
  }
}
