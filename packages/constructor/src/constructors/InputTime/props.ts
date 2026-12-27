import type { NumberOrString } from '@dxtmisha/functional'

import type { FieldBasicProps } from '../../types/fieldTypes'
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
import type { FieldPropsInclude } from '../Field'
import type { IconValue } from '../Icon'
import type { TimePickerHourFormat, TimePickerPropsInclude } from '../TimePicker'
import type { WindowPropsInclude } from '../Window'

/** InputTime design token properties / Свойства дизайн-токенов InputTime */
type InputTimePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the InputTime component.
 *
 * Базовые свойства компонента InputTime.
 */
export type InputTimePropsBasic = FieldPropsInclude
  & FieldBasicProps<string>
  & WindowPropsInclude
  & TimePickerPropsInclude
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
    /** Closes the popup window automatically after confirmation / Закрывает всплывающее окно после подтверждения */
    closeOnConfirm?: boolean
    /** Enables switching to keyboard input mode inside TimePicker / Разрешает ввод с клавиатуры внутри TimePicker */
    allowInput?: boolean
    /** Confirms as soon as the last unit is picked on the dial / Подтверждает выбор после выбора последней единицы на циферблате */
    autoConfirm?: boolean
    /** Trailing clock icon displayed inside the field / Иконка часов внутри поля */
    iconClock?: IconValue
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type InputTimeProps = InputTimePropsBasic & InputTimePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsInputTime: InputTimeProps = {
  hourFormat: 'auto',
  minuteStep: 1,
  closeOnConfirm: true,
  allowInput: true,
  autoConfirm: false,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
