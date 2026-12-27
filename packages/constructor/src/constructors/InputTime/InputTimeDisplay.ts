import { computed } from 'vue'
import { GeoRef } from '@dxtmisha/functional'

import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import { TimePickerValue } from '../TimePicker'
import type { InputTimeProps } from './props'

/**
 * Formats the committed time into localized display text and canonical form value.
 *
 * Форматирует подтверждённое время в локализованный текст и каноническое значение формы.
 */
export class InputTimeDisplay {
  /**
   * Constructor for InputTimeDisplay.
   *
   * Конструктор для InputTimeDisplay.
   * @param props component properties / свойства компонента
   * @param value field value helper getter / геттер помощника значения поля
   */
  constructor(
    protected readonly props: Readonly<InputTimeProps>,
    protected readonly value: () => FieldValueInclude<string>
  ) { }

  /** Canonical HH:mm or HH:mm:ss value serialized into the hidden form input / Каноническое значение для скрытого поля формы */
  readonly serializedValue = computed<string>(() => {
    const parts = TimePickerValue.parse(this.value().item.value)

    return parts ? TimePickerValue.serialize(parts, this.props.showSeconds) : ''
  })

  /** Localized human-readable text rendered inside the field input / Локализованный текст для отображения в поле */
  readonly formattedValue = computed<string>(() => {
    const parts = TimePickerValue.parse(this.value().item.value)

    if (!parts) {
      return ''
    }

    return TimePickerValue.format(
      parts,
      this.locale,
      TimePickerValue.isHour24(this.props.hourFormat, this.locale),
      this.props.showSeconds
    )
  })

  /** Active BCP 47 locale / Активная локаль BCP 47 */
  get locale(): string {
    return this.props.locale || GeoRef.getLocation().value
  }
}
