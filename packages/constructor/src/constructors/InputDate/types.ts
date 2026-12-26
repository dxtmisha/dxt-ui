import type { ConstrClass } from '@dxtmisha/functional'

import type { FieldBasicEmits, FieldBasicExpose } from '../../types/fieldTypes'
import type { CalendarValue } from '../Calendar'
import type { DatePickerComponentInclude, DatePickerSlots } from '../DatePicker'
import type { FieldComponentInclude, FieldSlotsInclude } from '../Field'
import type { WindowComponentInclude, WindowEmitsInclude, WindowExposeInclude } from '../Window'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type InputDateComponents = DatePickerComponentInclude
  & FieldComponentInclude
  & WindowComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type InputDateEmits = FieldBasicEmits<CalendarValue>
  & WindowEmitsInclude
  & {
    /** Emitted when date selection is confirmed / Генерируется при подтверждении выбора даты */
    confirm: [value: CalendarValue]
    /** Emitted when date selection is cancelled / Генерируется при отмене выбора даты */
    cancel: []
  }

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface InputDateExpose extends FieldBasicExpose<CalendarValue>, WindowExposeInclude {
  /** Moves keyboard focus to the date display input / Переводит фокус на поле отображения даты */
  toFocus(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export type InputDateSlots = FieldSlotsInclude
  & Pick<DatePickerSlots, 'header' | 'footer' | 'weekday' | 'day' | 'dayExtra'>

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type InputDateClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  input: string
  picker: string
  // :classes [!] System label / Системная метка
}
