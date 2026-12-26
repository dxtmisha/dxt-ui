import type { ConstrBind } from '@dxtmisha/functional'

import type { CalendarDayEvent, CalendarValue } from '../Calendar'
import type { DatePickerProps } from './props'
import type { DatePickerExpose } from './types'

/** Interaction mode of the DatePicker panel / Режим взаимодействия панели DatePicker */
export type DatePickerMode = 'calendar' | 'input'

/** Single formatted header text segment / Один отформатированный сегмент заголовка */
export type DatePickerDisplaySegment = {
  /** Visible segment text / Отображаемый текст сегмента */
  text: string
  /** Whether the segment shows placeholder text / Отображается ли текст-заглушка */
  isPlaceholder: boolean
}

/** Structured display data rendered inside the DatePicker header / Структурированные данные отображения в заголовке DatePicker */
export type DatePickerDisplayView = {
  /** Header title string / Заголовок панели */
  title: string
  /** Single-date value segment when not in range mode / Сегмент одиночной даты */
  single?: DatePickerDisplaySegment
  /** Start-date segment when in range mode / Сегмент начальной даты диапазона */
  start?: DatePickerDisplaySegment
  /** End-date segment when in range mode / Сегмент конечной даты диапазона */
  end?: DatePickerDisplaySegment
  /** Separator displayed between start and end segments / Разделитель между началом и концом диапазона */
  separator?: string
}

/** Component map for including DatePicker / Карта компонентов для подключения DatePicker */
export type DatePickerComponentInclude = {
  /** DatePicker component configuration / Конфигурация компонента DatePicker */
  datePicker?: object
}

/** Events forwarded by DatePickerInclude / События, пробрасываемые через DatePickerInclude */
export type DatePickerEmitsInclude = {
  /** Emitted when a date is selected / Генерируется при выборе даты */
  select: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when draft or committed value updates / Генерируется при изменении значения */
  input: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when value is committed / Генерируется при подтверждении значения */
  change: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when user confirms selection / Генерируется при подтверждении выбора */
  confirm: [value: CalendarValue]
  /** Emitted when user cancels selection / Генерируется при отмене выбора */
  cancel: []
  /** Emitted when mode switches between calendar and input / Генерируется при переключении режима calendar/input */
  modeChange: [mode: DatePickerMode]
}

/** Exposed API returned by DatePickerInclude / Экспортируемое API, возвращаемое DatePickerInclude */
export interface DatePickerExposeInclude extends DatePickerExpose {
  /** Returns the underlying DatePicker component instance / Возвращает экземпляр компонента DatePicker */
  getDatePickerElement(): ConstrBind<DatePickerExpose> | undefined
}

/**
 * Shared parent properties forwarded to an embedded DatePicker component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент DatePicker.
 * @template DatePicker DatePicker props contract / контракт свойств DatePicker
 */
export type DatePickerPropsInclude<DatePicker extends DatePickerProps = DatePickerProps> = {
  /** Additional attributes forwarded to DatePicker / Дополнительные атрибуты, передаваемые в DatePicker */
  datePickerAttrs?: ConstrBind<DatePicker>
}
