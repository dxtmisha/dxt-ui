import type { ConstrBind, NumberOrString } from '@dxtmisha/functional'

import type { EnabledProps } from '../../types/enabledTypes'
import type { ModelProps } from '../../types/modelTypes'
import type {
  TextAmPropsInclude,
  TextCancelPropsInclude,
  TextClockPropsInclude,
  TextEnterTimePropsInclude,
  TextHourPropsInclude,
  TextMinutePropsInclude,
  TextOkPropsInclude,
  TextPmPropsInclude,
  TextSecondPropsInclude,
  TextSelectTimePropsInclude
} from '../../types/textTypes'
import type { ActionsPropsInclude } from '../Actions'
import type { BarsPropsInclude } from '../Bars'
import type { ButtonPropsBasic } from '../Button'
import type { ClockDialPropsInclude } from '../ClockDial'
import type { ClockInputPropsInclude } from '../ClockInput/basicTypes'
import type { ClockPeriodPropsInclude } from '../ClockPeriod'
import type { IconValue } from '../Icon'
import type { TimePickerHourFormat } from './basicTypes'

/** TimePicker design token properties / Свойства дизайн-токенов TimePicker */
type TimePickerPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  inputMode?: boolean
  orientation?: 'vertical' | 'horizontal'
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the TimePicker component.
 *
 * Базовые свойства компонента TimePicker.
 */
export type TimePickerPropsBasic = ModelProps<string>
  & EnabledProps
  & ActionsPropsInclude
  & BarsPropsInclude
  & ClockDialPropsInclude
  & ClockInputPropsInclude
  & ClockPeriodPropsInclude
  & TextAmPropsInclude
  & TextCancelPropsInclude
  & TextClockPropsInclude
  & TextEnterTimePropsInclude
  & TextHourPropsInclude
  & TextMinutePropsInclude
  & TextOkPropsInclude
  & TextPmPropsInclude
  & TextSecondPropsInclude
  & TextSelectTimePropsInclude
  & {
    /** Selected time in HH:mm or HH:mm:ss / Выбранное время в формате HH:mm или HH:mm:ss */
    value?: string
    /** Custom header title / Пользовательский заголовок панели */
    label?: string
    /** Earliest selectable time. When later than max, the range passes midnight / Самое раннее доступное время. Если позже max, диапазон проходит через полночь */
    min?: string
    /** Latest selectable time / Самое позднее доступное время */
    max?: string
    /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
    locale?: string
    /** Hour format, `auto` takes it from the locale / Формат часов, `auto` берёт его из локали */
    hourFormat?: TimePickerHourFormat
    /** Adds the seconds unit / Добавляет секунды */
    showSeconds?: boolean
    /** Step of selectable minutes / Шаг доступных минут */
    minuteStep?: NumberOrString
    /** Enables switching to keyboard input mode / Разрешает переключение в режим ввода с клавиатуры */
    allowInput?: boolean
    /** Confirms as soon as the last unit is picked on the dial / Подтверждает выбор после выбора последней единицы на циферблате */
    autoConfirm?: boolean
    /** Whether to display the header / Отображать ли заголовок */
    showHeader?: boolean
    /** Whether to display footer action buttons / Отображать ли нижнюю панель действий */
    showActions?: boolean
    /** Icon for switching to input mode / Иконка переключения в режим ввода */
    iconEdit?: IconValue
    /** Icon for switching back to the dial / Иконка возврата к циферблату */
    iconClock?: IconValue
    /** Attributes forwarded to the header mode toggle button / Атрибуты для кнопки переключения режима */
    buttonAttrs?: ConstrBind<ButtonPropsBasic>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type TimePickerProps = TimePickerPropsBasic & TimePickerPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsTimePicker: TimePickerProps = {
  hourFormat: 'auto',
  minuteStep: 1,
  allowInput: true,
  autoConfirm: false,
  showHeader: true,
  showActions: true,
  barsHide: true,
  ...{
    // :default [!] System label / Системная метка
    orientation: 'vertical'
    // :default [!] System label / Системная метка
  }
}
