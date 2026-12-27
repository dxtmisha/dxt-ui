import type { ConstrClass } from '@dxtmisha/functional'

import type { FieldBasicEmits, FieldBasicExpose } from '../../types/fieldTypes'
import type { FieldComponentInclude, FieldSlotsInclude } from '../Field'
import type { TimePickerComponentInclude, TimePickerSlots } from '../TimePicker'
import type { WindowComponentInclude, WindowEmitsInclude, WindowExposeInclude } from '../Window'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type InputTimeComponents = FieldComponentInclude
  & TimePickerComponentInclude
  & WindowComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type InputTimeEmits = FieldBasicEmits<string>
  & WindowEmitsInclude
  & {
    /** Emitted when time selection is confirmed / Генерируется при подтверждении выбора времени */
    confirm: [value: string | undefined]
    /** Emitted when time selection is cancelled / Генерируется при отмене выбора времени */
    cancel: []
  }

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface InputTimeExpose extends FieldBasicExpose<string>, WindowExposeInclude {
  /** Moves keyboard focus to the time display input / Переводит фокус на поле отображения времени */
  toFocus(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export type InputTimeSlots = FieldSlotsInclude
  & Pick<TimePickerSlots, 'header' | 'footer'>

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type InputTimeClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  input: string
  picker: string
  // :classes [!] System label / Системная метка
}
