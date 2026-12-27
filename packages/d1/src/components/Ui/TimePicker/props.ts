import { type TimePickerPropsBasic, defaultsTimePicker } from '@dxtmisha/constructor/TimePicker'

export const propsValues = {
  // :values [!] System label / Системная метка
  orientation: ['vertical', 'horizontal'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  inputMode?: boolean
  orientation?: 'vertical' | 'horizontal'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type TimePickerProps = TimePickerPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsTimePicker,
  iconEdit: 'keyboard',
  iconClock: 'schedule',
  ...{
    // :default [!] System label / Системная метка
    orientation: 'vertical'
    // :default [!] System label / Системная метка
  }
}
