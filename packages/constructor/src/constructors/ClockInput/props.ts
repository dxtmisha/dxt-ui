import type { NumberOrString } from '@dxtmisha/functional'

import type { EnabledProps } from '../../types/enabledTypes'
import type { ModelProps } from '../../types/modelTypes'
import type {
  TextEnterTimePropsInclude,
  TextHourPropsInclude,
  TextMinutePropsInclude,
  TextSecondPropsInclude,
  TextSelectTimePropsInclude
} from '../../types/textTypes'
import type { ClockPeriodPropsInclude, ClockPeriodType } from '../ClockPeriod/basicTypes'
import type { TimePickerHourFormat, TimePickerView } from '../TimePicker/basicTypes'
import type { ClockInputValue } from './basicTypes'

/** ClockInput design token properties / Свойства дизайн-токенов ClockInput */
type ClockInputPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  mode?: 'input' | 'button'
  // :type [!] System label / Системная метка
}

/** Basic properties of the ClockInput component / Базовые свойства компонента ClockInput */
export type ClockInputPropsBasic = ModelProps<ClockInputValue>
  & EnabledProps
  & ClockPeriodPropsInclude
  & TextEnterTimePropsInclude
  & TextHourPropsInclude
  & TextMinutePropsInclude
  & TextSecondPropsInclude
  & TextSelectTimePropsInclude
  & {
    /** Time in HH:mm or HH:mm:ss, or separate units / Время в формате HH:mm или HH:mm:ss либо отдельные единицы */
    value?: ClockInputValue
    /** Accessible name of the group / Доступное название группы */
    label?: string
    /** Earliest allowed time. When later than max, the range passes midnight / Самое раннее допустимое время. Если позже max, диапазон проходит через полночь */
    min?: string
    /** Latest allowed time / Самое позднее допустимое время */
    max?: string
    /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
    locale?: string
    /** Hour format, `auto` takes it from the locale / Формат часов, `auto` берёт его из локали */
    hourFormat?: TimePickerHourFormat
    /** Adds the seconds unit / Добавляет секунды */
    showSeconds?: boolean
    /** Step of allowed minutes / Шаг допустимых минут */
    minuteStep?: NumberOrString
    /** AM or PM for the 12-hour format while the hour is empty / AM или PM для 12-часового формата, пока час не задан */
    period?: ClockPeriodType
    /** Shows the AM/PM switch of the 12-hour format / Показывает переключатель AM/PM для 12-часового формата */
    showPeriod?: boolean
    /** Edited time unit / Редактируемая единица времени */
    view?: TimePickerView
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ClockInputProps = ClockInputPropsBasic & ClockInputPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsClockInput: ClockInputProps = {
  hourFormat: 'auto',
  minuteStep: 1,
  showPeriod: true,
  ...{
    // :default [!] System label / Системная метка
    mode: 'input'
    // :default [!] System label / Системная метка
  }
}
