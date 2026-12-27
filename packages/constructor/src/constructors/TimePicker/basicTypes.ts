import type { ConstrBind, GeoHours } from '@dxtmisha/functional'

import type { TimePickerProps } from './props'
import type { TimePickerExpose } from './types'

/** Interaction mode of the TimePicker panel / Режим взаимодействия панели TimePicker */
export type TimePickerMode = 'dial' | 'input'

/** Time unit being edited / Редактируемая единица времени */
export type TimePickerView = 'hour' | 'minute' | 'second'

/** Hour format: locale-dependent, 12-hour or 24-hour / Формат часов: по локали, 12-часовой или 24-часовой */
export type TimePickerHourFormat = 'auto' | GeoHours

/** Time split into parts, hours in the 24-hour scale / Время по частям, часы в 24-часовой шкале */
export type TimePickerParts = {
  /** Hour from 0 to 23 / Час от 0 до 23 */
  hour: number
  /** Minute from 0 to 59 / Минута от 0 до 59 */
  minute: number
  /** Second from 0 to 59 / Секунда от 0 до 59 */
  second: number
}

/** Payload of the input and change events / Данные событий input и change */
export type TimePickerEvent = Partial<TimePickerParts> & {
  /** Canonical value in HH:mm or HH:mm:ss / Каноническое значение HH:mm или HH:mm:ss */
  value?: string
}

/** One time unit box of the selector / Одна ячейка единицы времени */
export type TimePickerSegment = {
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

/** Component map for including TimePicker / Карта компонентов для подключения TimePicker */
export type TimePickerComponentInclude = {
  /** TimePicker component configuration / Конфигурация компонента TimePicker */
  timePicker?: object
}

/** Events forwarded by TimePickerInclude / События, пробрасываемые через TimePickerInclude */
export type TimePickerEmitsInclude = {
  /** Emitted when the draft time changes / Генерируется при изменении черновика */
  input: [event: TimePickerEvent, value: string | undefined]
  /** Emitted when the time is committed / Генерируется при подтверждении времени */
  change: [event: TimePickerEvent, value: string | undefined]
  /** Emitted when the selection is confirmed / Генерируется при подтверждении выбора */
  confirm: [value: string | undefined]
  /** Emitted when the selection is cancelled / Генерируется при отмене выбора */
  cancel: []
  /** Emitted when mode switches between dial and input / Генерируется при переключении режима */
  modeChange: [mode: TimePickerMode]
  /** Emitted when the edited unit changes / Генерируется при смене редактируемой единицы */
  viewChange: [view: TimePickerView]
}

/** Exposed API returned by TimePickerInclude / Экспортируемое API, возвращаемое TimePickerInclude */
export interface TimePickerExposeInclude extends TimePickerExpose {
  /** Returns the underlying TimePicker component instance / Возвращает экземпляр компонента TimePicker */
  getTimePickerElement(): ConstrBind<TimePickerExpose> | undefined
}

/**
 * Shared parent properties forwarded to an embedded TimePicker component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент TimePicker.
 * @template TimePicker TimePicker props contract / контракт свойств TimePicker
 */
export type TimePickerPropsInclude<TimePicker extends TimePickerProps = TimePickerProps> = {
  /** Additional attributes forwarded to TimePicker / Дополнительные атрибуты, передаваемые в TimePicker */
  timePickerAttrs?: ConstrBind<TimePicker>
}
