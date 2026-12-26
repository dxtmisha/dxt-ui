import type { ConstrBind, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { EnabledProps } from '../../types/enabledTypes'
import type { ModelProps } from '../../types/modelTypes'
import type {
  TextCalendarPropsInclude,
  TextCancelPropsInclude,
  TextEditPropsInclude,
  TextEndDatePropsInclude,
  TextEnterDatePropsInclude,
  TextOkPropsInclude,
  TextSavePropsInclude,
  TextSelectDatePropsInclude,
  TextSelectRangePropsInclude,
  TextStartDatePropsInclude
} from '../../types/textTypes'
import type { ActionsPropsInclude } from '../Actions'
import type { BarsPropsInclude } from '../Bars'
import type { ButtonPropsBasic } from '../Button'
import type { CalendarDisabledDates, CalendarValue } from '../Calendar'
import type { CalendarMultiplePropsInclude } from '../CalendarMultiple'
import type { CalendarSelectPropsInclude } from '../CalendarSelect'
import type { IconValue } from '../Icon'
import type { InputPropsBasic } from '../Input'
import type { MotionAxisPropsInclude } from '../MotionAxis'
import type { SkeletonPropsInclude } from '../Skeleton'

/** DatePicker design token properties / Свойства дизайн-токенов DatePicker */
type DatePickerPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  range?: boolean
  inputMode?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the DatePicker component.
 *
 * Базовые свойства компонента DatePicker.
 */
export type DatePickerPropsBasic = ModelProps<CalendarValue>
  & EnabledProps
  & ActionsPropsInclude
  & BarsPropsInclude
  & CalendarMultiplePropsInclude
  & CalendarSelectPropsInclude
  & MotionAxisPropsInclude
  & SkeletonPropsInclude
  & TextCalendarPropsInclude
  & TextCancelPropsInclude
  & TextEditPropsInclude
  & TextEndDatePropsInclude
  & TextEnterDatePropsInclude
  & TextOkPropsInclude
  & TextSavePropsInclude
  & TextSelectDatePropsInclude
  & TextSelectRangePropsInclude
  & TextStartDatePropsInclude
  & {
    /** Selected date or date range value / Выбранная дата или диапазон дат */
    value?: CalendarValue
    /** Custom header title label / Пользовательский заголовок панели */
    label?: string
    /** Enables date range selection mode / Включает режим выбора диапазона дат */
    range?: boolean
    /** Minimum selectable date / Минимальная доступная дата */
    min?: NumberOrStringOrDate
    /** Maximum selectable date / Максимальная доступная дата */
    max?: NumberOrStringOrDate
    /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
    locale?: string
    /** Explicit current date override for deterministic SSR / Явная текущая дата для детерминированного SSR */
    today?: NumberOrStringOrDate
    /** Explicitly disabled dates as list or predicate / Явно отключённые даты списком или предикатом */
    disabledDates?: CalendarDisabledDates
    /** Enables switching to manual text input mode / Разрешает переключение в режим ручного ввода */
    allowInput?: boolean
    /** Automatically confirms and commits as soon as selection completes / Автоматически подтверждает выбор при завершении */
    autoConfirm?: boolean
    /** Whether to display the summary header / Отображать ли заголовок со сводкой выбора */
    showHeader?: boolean
    /** Whether to display footer action buttons / Отображать ли нижнюю панель действий */
    showActions?: boolean
    /** Separator text displayed between start and end dates / Разделитель между начальной и конечной датами */
    rangeSeparator?: string
    /** Icon for toggling into manual input mode / Иконка переключения в режим ручного ввода */
    iconEdit?: IconValue
    /** Icon for toggling back into calendar mode / Иконка возврата в режим календаря */
    iconCalendar?: IconValue
    /** Attributes forwarded to the single manual date input / Атрибуты для одиночного поля ввода даты */
    inputAttrs?: ConstrBind<InputPropsBasic>
    /** Attributes forwarded to the start date input in range mode / Атрибуты для поля начальной даты */
    startInputAttrs?: ConstrBind<InputPropsBasic>
    /** Attributes forwarded to the end date input in range mode / Атрибуты для поля конечной даты */
    endInputAttrs?: ConstrBind<InputPropsBasic>
    /** Attributes forwarded to the header mode toggle button / Атрибуты для кнопки переключения режима */
    buttonAttrs?: ConstrBind<ButtonPropsBasic>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type DatePickerProps = DatePickerPropsBasic & DatePickerPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsDatePicker: DatePickerProps = {
  allowInput: true,
  autoConfirm: false,
  showHeader: true,
  showActions: true,
  barsHide: true,
  rangeSeparator: ' – ',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
