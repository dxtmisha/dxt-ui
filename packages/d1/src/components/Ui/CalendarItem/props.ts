import { type CalendarItemPropsBasic, defaultsCalendarItem } from '@dxtmisha/constructor/CalendarItem'

export const propsValues = {
  // :values [!] System label / Системная метка
  size: ['xs', 'sm', 'md', 'lg', 'xl'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  selected?: boolean
  today?: boolean
  rangeStart?: boolean
  rangeEnd?: boolean
  inRange?: boolean
  inHoverRange?: boolean
  hoverStart?: boolean
  hoverEnd?: boolean
  outside?: boolean
  hidden?: boolean
  edgeStart?: boolean
  edgeEnd?: boolean
  focused?: boolean
  disabled?: boolean
  readonly?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CalendarItemProps = CalendarItemPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsCalendarItem,
  ...{
    // :default [!] System label / Системная метка
    size: 'md'
    // :default [!] System label / Системная метка
  }
}
