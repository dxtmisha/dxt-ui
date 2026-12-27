import { type CalendarMultiplePropsBasic, defaultsCalendarMultiple } from '@dxtmisha/constructor/CalendarMultiple'

export const propsValues = {
  // :values [!] System label / Системная метка
  adaptive: ['desktop', 'mobileAlways', 'mobileSm', 'mobileMd', 'mobileLg', 'mobileXl', 'mobile2xl'],
  container: ['mobileSm', 'mobileMd', 'mobileLg', 'mobileXl', 'mobile2xl'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  range?: boolean
  adaptive?: 'desktop' | 'mobileAlways' | 'mobileSm' | 'mobileMd' | 'mobileLg' | 'mobileXl' | 'mobile2xl'
  container?: 'mobileSm' | 'mobileMd' | 'mobileLg' | 'mobileXl' | 'mobile2xl'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CalendarMultipleProps = CalendarMultiplePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsCalendarMultiple,
  iconPrevious: 'chevron_left',
  iconNext: 'chevron_right',
  ...{
    // :default [!] System label / Системная метка
    range: true,
    adaptive: 'mobileSm'
    // :default [!] System label / Системная метка
  }
}
