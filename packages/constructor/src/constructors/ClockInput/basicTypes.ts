import type { ConstrBind } from '@dxtmisha/functional'

import type { TimePickerParts, TimePickerView } from '../TimePicker/basicTypes'
import type { ClockInputProps } from './props'

/** Value of ClockInput: a time string or separate time units / Значение ClockInput: строка времени или отдельные единицы */
export type ClockInputValue = string | Partial<TimePickerParts>

/** Payload of the input event / Данные события input */
export type ClockInputEventData = Partial<TimePickerParts> & {
  /** Value in HH:mm or HH:mm:ss, when the hour is chosen / Значение HH:mm или HH:mm:ss, если выбран час */
  value?: string
}

/** One time unit of ClockInput / Одна единица времени ClockInput */
export type ClockInputSegment = {
  /** Time unit / Единица времени */
  view: TimePickerView
  /** Accessible unit name / Доступное название единицы */
  label: string
  /** Visible text / Отображаемый текст */
  text: string
  /** Numeric value in the visible scale / Числовое значение в отображаемой шкале */
  value?: number
  /** Minimum value of the unit / Минимальное значение единицы */
  min: number
  /** Maximum value of the unit / Максимальное значение единицы */
  max: number
  /** Whether the unit is being edited / Редактируется ли единица */
  isSelected: boolean
}

/** Component map for including ClockInput / Карта компонентов для подключения ClockInput */
export type ClockInputComponentInclude = {
  /** ClockInput component configuration / Конфигурация компонента ClockInput */
  clockInput?: object
}

/** Own events of ClockInput / Собственные события ClockInput */
export type ClockInputEmitsInclude = {
  /** Emitted when the user changes a unit / Генерируется при изменении единицы пользователем */
  'input': [event: ClockInputEventData, value: string | undefined]
  /** Emitted when the edited unit changes / Генерируется при смене редактируемой единицы */
  'update:view': [view: TimePickerView]
  /** Emitted when the typed text becomes correct or incorrect / Генерируется, когда набранный текст становится корректным или некорректным */
  'validity': [isValid: boolean]
  /** Emitted when Enter is pressed in a field / Генерируется при нажатии Enter в поле */
  'enter': []
}

/**
 * Shared parent properties forwarded to an embedded ClockInput component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент ClockInput.
 * @template ClockInput ClockInput props contract / контракт свойств ClockInput
 */
export type ClockInputPropsInclude<ClockInput extends ClockInputProps = ClockInputProps> = {
  /** Additional attributes forwarded to ClockInput / Дополнительные атрибуты, передаваемые в ClockInput */
  clockInputAttrs?: ConstrBind<ClockInput>
}
