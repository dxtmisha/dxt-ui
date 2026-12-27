import { type CalendarWeekdaysPropsBasic, defaultsCalendarWeekdays } from '@dxtmisha/constructor/CalendarWeekdays'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CalendarWeekdaysProps = CalendarWeekdaysPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsCalendarWeekdays,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
