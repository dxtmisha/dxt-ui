import type { NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { FieldBasicProps } from '../../types/fieldTypes'
import type { TextCalendarPropsInclude, TextCancelPropsInclude } from '../../types/textTypes'
import type { CalendarDisabledDates, CalendarValue } from '../Calendar'
import type { DatePickerPropsInclude } from '../DatePicker'
import type { FieldPropsInclude } from '../Field'
import type { IconValue } from '../Icon'
import type { WindowPropsInclude } from '../Window'

/** InputDate design token properties / Свойства дизайн-токенов InputDate */
type InputDatePropsToken = {
  // :type [!] System label / Системная метка
  range?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the InputDate component.
 *
 * Базовые свойства компонента InputDate.
 */
export type InputDatePropsBasic = FieldPropsInclude
  & FieldBasicProps<CalendarValue>
  & WindowPropsInclude
  & DatePickerPropsInclude
  & TextCalendarPropsInclude
  & TextCancelPropsInclude
  & {
    /** Enables date range selection mode / Включает режим выбора диапазона дат */
    range?: boolean
    /** Minimum selectable date / Минимальная доступная дата */
    min?: NumberOrString
    /** Maximum selectable date / Максимальная доступная дата */
    max?: NumberOrString
    /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
    locale?: string
    /** Explicit current date override for deterministic SSR / Явная текущая дата для детерминированного SSR */
    today?: NumberOrStringOrDate
    /** Explicitly disabled dates as list or predicate / Явно отключённые даты списком или предикатом */
    disabledDates?: CalendarDisabledDates
    /** Separator text displayed between start and end dates / Разделитель между начальной и конечной датами */
    rangeSeparator?: string
    /** Closes the popup window automatically after confirmation / Закрывает всплывающее окно после подтверждения */
    closeOnConfirm?: boolean
    /** Enables switching to manual text input inside DatePicker / Разрешает ручной ввод даты внутри DatePicker */
    allowInput?: boolean
    /** Automatically confirms selection when completed / Автоматически подтверждает выбор при завершении */
    autoConfirm?: boolean
    /** Trailing calendar icon displayed inside the field / Иконка календаря внутри поля */
    iconCalendar?: IconValue
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type InputDateProps = InputDatePropsBasic & InputDatePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsInputDate: InputDateProps = {
  rangeSeparator: ' – ',
  closeOnConfirm: true,
  allowInput: true,
  autoConfirm: false,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
